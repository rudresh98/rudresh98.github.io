import os, subprocess, sys
from typing_extensions import TypedDict
from langgraph.checkpoint.sqlite import SqliteSaver
from langgraph.graph import StateGraph, START, END
from langgraph.types import Command, RetryPolicy, interrupt

import ledger, provider


class State(TypedDict, total=False):
    ticket_id: str
    order_id: str
    amount: int
    refund_id: str


fail_once = {"left": 0}


def send_refund(state, safe):
    request = {"order_id": state["order_id"], "amount": state["amount"]}
    if safe:
        result = ledger.run_once(ledger.connect(), f"refund:{state['ticket_id']}",
                                 request, provider.refund, resend_safe=True)
    else:
        result = provider.refund(**request)
    if os.environ.get("CRASH") == "1":
        os._exit(1)                      # die before LangGraph can checkpoint
    if fail_once["left"]:
        fail_once["left"] -= 1
        raise ConnectionError("response lost after the provider committed")
    return result


def build(scenario, safe, saver):
    g = StateGraph(State)
    if scenario == "approval" and not safe:
        def approve_and_refund(state):
            result = send_refund(state, safe=False)     # effect BEFORE the pause
            interrupt({"refund_sent": result["id"], "ok?": True})
            return {"refund_id": result["id"]}
        g.add_node("act", approve_and_refund)
        g.add_edge(START, "act")
    else:
        def act(state):
            return {"refund_id": send_refund(state, safe)["id"]}
        g.add_node("act", act, retry_policy=RetryPolicy(max_attempts=3, initial_interval=0.01))
        if scenario == "approval":
            def approve(state):
                interrupt({"approve_refund": state["amount"]})
                return {}
            g.add_node("approve", approve)
            g.add_edge(START, "approve")
            g.add_edge("approve", "act")
        else:
            g.add_edge(START, "act")
    g.add_edge("act", END)
    return g.compile(checkpointer=saver)


INPUT = {"ticket_id": "T-1042", "order_id": "O-77", "amount": 4999}
CONFIG = {"configurable": {"thread_id": "t1"}}


def reset():
    # Remove only the three databases this demo creates.
    for name in ("ledger.db", "provider.db", "checkpoints.db"):
        for path in (name, f"{name}-wal", f"{name}-shm", f"{name}-journal"):
            if os.path.exists(path):
                os.remove(path)


def run(scenario, safe):
    reset()
    if scenario == "crash":
        env = {**os.environ, "CRASH": "1"}
        subprocess.run([sys.executable, __file__, "child", str(int(safe))], env=env)
    with SqliteSaver.from_conn_string("checkpoints.db") as saver:
        graph = build(scenario, safe, saver)
        if scenario == "crash":
            graph.invoke(None, CONFIG, durability="sync")      # resume the thread
        elif scenario == "lost_response":
            fail_once["left"] = 1
            graph.invoke(INPUT, CONFIG, durability="sync")
        else:
            graph.invoke(INPUT, CONFIG, durability="sync")
            graph.invoke(Command(resume=True), CONFIG, durability="sync")
    return provider.count()


if __name__ == "__main__":
    if sys.argv[1:2] == ["child"]:
        with SqliteSaver.from_conn_string("checkpoints.db") as saver:
            build("crash", bool(int(sys.argv[2])), saver).invoke(INPUT, CONFIG, durability="sync")
    else:
        print(f"{'scenario':<16}{'naive':>6}{'ledger':>8}")
        for s in ("approval", "lost_response", "crash"):
            print(f"{s:<16}{run(s, False):>6}{run(s, True):>8}")
