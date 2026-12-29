---
title: "Your AI Agent Ran That Tool Twice"
seoTitle: "LangGraph Idempotency: Stop Tools Running Twice"
description: "Why LangGraph can run a tool twice after an interrupt, retry or crash, and how a small idempotency ledger stops duplicate refunds. Tested Python."
author: "Rudresh Oza"
published: "2026-12-29"
updated: "2026-12-29"
category: "Artificial intelligence"
tags: [LangGraph, AI agents, Idempotency, Python, Reliability]
primaryKeyword: "LangGraph idempotency"
secondaryKeywords:
  - LangGraph interrupt runs twice
  - AI agent duplicate tool calls
  - idempotency key for AI agents
  - LangGraph retry policy side effects
  - durable execution
cover: /blog/langgraph-idempotent-tool-calls/cover.png
coverAlt: "One refund request leaving a blue terminal as two identical receipts, one stamped duplicate"
draft: false
references:
  - title: "LangGraph: interrupts"
    url: https://docs.langchain.com/oss/python/langgraph/interrupts
  - title: "LangGraph: fault tolerance"
    url: https://docs.langchain.com/oss/python/langgraph/fault-tolerance
  - title: "Stripe: advanced error handling"
    url: https://docs.stripe.com/error-low-level
  - title: "IETF draft: the Idempotency-Key HTTP header"
    url: https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
---

A support agent decides to refund an order. The tool call succeeds. Then the worker restarts, the run resumes, and the customer gets a second refund.

No exception explains it. The model did not hallucinate. Your graph did exactly what it was designed to do: run the node again.

This article reproduces that failure three ways in LangGraph 1.3.6, then fixes it with about 40 lines of Python.

## Checkpoints save state, not side effects

LangGraph writes checkpoints at super-step boundaries, not in the middle of your function. If a node stops partway, the checkpoint has no record of which lines already ran. When it runs again, it starts from the top.

Three ordinary events trigger that:

- **An interrupt.** On resume, the node restarts from the beginning, so code before `interrupt()` runs again ([interrupt rules](https://docs.langchain.com/oss/python/langgraph/interrupts)).
- **A retry.** A `RetryPolicy` re-runs the whole node function. The docs describe this as [at-least-once execution](https://docs.langchain.com/oss/python/langgraph/fault-tolerance).
- **A crash.** The process dies after the API call but before the next checkpoint.

A checkpointer can restore your agent's memory. It cannot un-send an email.

## Reproduce it

Here is a node that looks reasonable:

```python
def act(state):
    result = provider.refund(order_id=state["order_id"], amount=state["amount"])
    return {"refund_id": result["id"]}

g.add_node("act", act, retry_policy=RetryPolicy(max_attempts=3))
```

Now suppose the provider commits the refund, but the response never reaches you. The default retry policy retries a `ConnectionError`, so LangGraph sends the refund again.

The [demo code](https://github.com/rudresh98/rudresh98.github.io/tree/master/examples/langgraph-idempotent-tool-calls) runs three scenarios against a fake payment API that stores refunds in its own SQLite database. The fixed version uses the ledger below, and for approvals it also splits the node:

| Scenario | Refunds, naive node | Refunds, fixed version |
|---|---:|---:|
| Side effect before `interrupt()`, then resume | 2 | 1 |
| Response lost, `RetryPolicy` retries | 2 | 1 |
| Process killed before the checkpoint, then resume | 2 | 1 |

These are counts from a local test, not a benchmark. The point is that each path is easy to trigger.

## Why the obvious fixes fall short

**"Tell the model not to repeat itself."** The model is not involved in a retry or a resume. Your runtime re-runs the code.

**"Check a flag in graph state."** State updates are applied when the node finishes. If it crashed, the flag was never saved.

**"Set durability to sync."** This helps checkpoints survive crashes, but it still saves between steps. The gap between "provider committed" and "node returned" remains.

**"Disable retries."** You lose resilience, and a resume can still repeat the call.

## Fix 1: pause first, act later

For approval flows, put `interrupt()` and the side effect in separate nodes:

```python
def approve(state):
    interrupt({"approve_refund": state["amount"]})
    return {}

g.add_edge(START, "approve")
g.add_edge("approve", "act")
```

Resuming now replays the approval node, which has nothing to duplicate. Do this even if you also add the fix below.

It does not help with retries or crashes inside `act`.

## Fix 2: give every effect a stable identity

An idempotency key tells the receiver, "this is the same operation, not a new one." The difficulty in agent systems is choosing the key.

| Key source | Survives retry and resume? | Survives the model asking again? |
|---|---|---|
| `uuid4()` inside the node | No | No |
| Tool call ID from saved agent state | Yes | No, a new model turn can create a new ID |
| Business operation, e.g. `refund:T-1042` | Yes | Yes |

Derive the key from something that was durable before the agent started acting: a support ticket ID, an order line, an approval record. Here one ticket authorises one refund, so the key is `refund:{ticket_id}`. If your domain allows several refunds per ticket, add a refund request ID that your application creates, not the model.

## The ledger

The ledger records intent before the call and stores a receipt after it.

![Flow of the ledger: commit intent, replay a saved receipt, escalate if resending is unsafe, otherwise call the provider with the same key and store the receipt](/blog/langgraph-idempotent-tool-calls/diagram.webp "1080x1350")

In code:

```python
import hashlib, json, sqlite3, time

# Must be shorter than the provider's idempotency-key retention window.
SAFE_RESEND_SECONDS = 23 * 60 * 60


class UnknownOutcome(RuntimeError):
    """We can't tell whether the effect happened. A person or a job must check."""


def connect(path="ledger.db"):
    db = sqlite3.connect(path, isolation_level=None, check_same_thread=False)
    db.execute("""CREATE TABLE IF NOT EXISTS effects (
        key TEXT PRIMARY KEY, request_hash TEXT NOT NULL,
        response TEXT, created_at REAL NOT NULL)""")
    return db


def run_once(db, key, request, call, *, resend_safe):
    digest = hashlib.sha256(
        json.dumps(request, sort_keys=True).encode()).hexdigest()

    # 1. Record the intent BEFORE touching the outside world.
    claimed = db.execute(
        "INSERT INTO effects (key, request_hash, created_at) VALUES (?, ?, ?) "
        "ON CONFLICT (key) DO NOTHING", (key, digest, time.time())).rowcount == 1

    saved_hash, response, created_at = db.execute(
        "SELECT request_hash, response, created_at FROM effects WHERE key = ?",
        (key,)).fetchone()

    if saved_hash != digest:
        raise ValueError(f"{key} was reused with different arguments")
    if response is not None:
        return json.loads(response)          # 2. Done before: replay the receipt.
    stale = time.time() - created_at > SAFE_RESEND_SECONDS
    if not claimed and (stale or not resend_safe):
        raise UnknownOutcome(key)            # 3. Resending isn't safe.

    # 4. First attempt, or a recent one with no receipt. Send the SAME key.
    result = call(idempotency_key=key, **request)
    db.execute("UPDATE effects SET response = ? WHERE key = ?",
               (json.dumps(result), key))
    return result
```

The node calls it like this:

```python
def act(state):
    request = {"order_id": state["order_id"], "amount": state["amount"]}
    result = ledger.run_once(
        ledger.connect(), f"refund:{state['ticket_id']}", request,
        provider.refund, resend_safe=True)
    return {"refund_id": result["id"]}
```

## The decisions that matter

**Intent is committed first.** A row without a receipt means "we may have done this." Without it, a restart looks identical to a first attempt.

**Arguments are hashed.** If a second request reuses the key with a different amount, the ledger refuses. Silently returning the old receipt would hide a real disagreement.

**Resending is opt-in.** Set `resend_safe=True` only when the receiving API honours idempotency keys. A local ledger alone cannot know whether a remote call landed.

**Old unknowns are escalated.** Providers forget keys. [Stripe's API v1](https://docs.stripe.com/error-low-level), for example, can remove them once they are at least 24 hours old, so a later resend may be treated as a new request.

## What this does not solve

This is not exactly-once execution. It is at-least-once attempts combined with a receiver that deduplicates.

If the downstream system has no idempotency support, set `resend_safe=False`. Then look the operation up by your own reference, or send it to a person. Never guess.

Some actions need compensation instead: cancel the booking, issue a correcting entry, close the duplicate ticket.

A failed call also leaves a pending row. In real code, separate a definite rejection, such as a declined payment, from a timeout whose outcome is unknown.

## Performance, reliability and security

The ledger adds database reads and writes around each side-effecting tool. Read-only tools do not need it.

SQLite keeps the demo self-contained. With several workers, use a shared database such as PostgreSQL, and commit the intent row before making the network call. Do not hold one long transaction around both. Only the SQLite version has been tested.

Two workers can reach the pending row together. The demo relies on the provider to reject or deduplicate the concurrent request. Add a lease column if yours does not.

Do not put emails or other personal data in idempotency keys. Scope keys by tenant, and treat stored responses as sensitive data.

## Production checklist

- List every tool that writes, sends, charges or deletes.
- Give each a business-level operation key created outside the model.
- Keep side effects out of the code before `interrupt()`.
- Confirm how long each provider retains keys.
- Alert on `UnknownOutcome` and give someone ownership of it.
- Kill the worker between the call and the checkpoint in a test.
- Count effects at the receiver, not tool calls in your traces.

## FAQ

### Why does my LangGraph node run twice after `interrupt()`?

Resume restarts the node from its first line. The `interrupt()` call returns your resume value, but everything above it executes again.

### Does `durability="sync"` prevent duplicate tool calls?

No. It makes checkpoints safer, but it cannot make an external call and a checkpoint a single atomic operation.

### Can I use the tool call ID as the idempotency key?

It covers replays of the same saved tool call. It does not cover the model issuing a second call for the same job.

### Do read-only tools need idempotency?

Usually not. Repeating a lookup costs time and money but does not change anything.

## Start with one test

Pick your riskiest tool. Let the call succeed, kill the process, resume the thread, and count what the receiver saw. If the answer is two, you have found the bug before a customer did.

## References

- [LangGraph: interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts)
- [LangGraph: fault tolerance](https://docs.langchain.com/oss/python/langgraph/fault-tolerance)
- [Stripe: advanced error handling](https://docs.stripe.com/error-low-level)
- [IETF draft: the Idempotency-Key HTTP header](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/) (work in progress, not yet an RFC)

## Keep reading

- [AI Agent Platform case study](/projects/music-ai/): LangGraph agents with checkpointing, retries and tracing.
- [What is a Forward Deployed Engineer?](/guides/forward-deployed-engineer-guide/)
- Working on agent reliability? [Get in touch](/contact/).
