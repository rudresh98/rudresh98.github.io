"""Reproduce the lock queue: a long read, a tiny ALTER TABLE, and ordinary reads stuck behind it.

WARNING: drops and recreates a table called demo_orders. Point DATABASE_URL at a scratch database.
"""

import os
import threading
import time

import psycopg

from safe_ddl import run_ddl

DSN = os.environ.get("DATABASE_URL", "postgresql://postgres@localhost:5432/postgres")
HOLD = 3.0  # how long the "report" transaction stays open, in seconds

BLOCKED = """
SELECT left(query, 48) AS waiting, pg_blocking_pids(pid) AS blocked_by
FROM pg_stat_activity
WHERE wait_event_type = 'Lock'
ORDER BY query_start
"""


def connect():
    return psycopg.connect(DSN, autocommit=True)


def reset():
    with connect() as conn:
        conn.execute("DROP TABLE IF EXISTS demo_orders")
        conn.execute("CREATE TABLE demo_orders (id bigint PRIMARY KEY, total numeric NOT NULL)")
        conn.execute("INSERT INTO demo_orders SELECT g, g % 500 FROM generate_series(1, 100000) g")


def long_report(started):
    with connect() as conn, conn.transaction():
        conn.execute("SELECT count(*) FROM demo_orders")  # takes ACCESS SHARE
        started.set()
        time.sleep(HOLD)  # the transaction, and so the lock, stays open


def reader(stop, waits):
    with connect() as conn:
        while not stop.is_set():
            start = time.perf_counter()
            conn.execute("SELECT total FROM demo_orders WHERE id = 1").fetchone()
            waits.append(time.perf_counter() - start)
            time.sleep(0.02)


def scenario(safe: bool, snapshot: bool = False) -> dict:
    reset()
    started, stop, waits, result = threading.Event(), threading.Event(), [], {}
    statement = "ALTER TABLE demo_orders ADD COLUMN note text"

    def migrate():
        start = time.perf_counter()
        with connect() as conn:
            if safe:
                result["attempts"] = run_ddl(conn, statement)
            else:
                conn.execute(statement)
                result["attempts"] = 1
        result["migration_s"] = time.perf_counter() - start

    report = threading.Thread(target=long_report, args=(started,))
    report.start()
    started.wait()
    reads = threading.Thread(target=reader, args=(stop, waits))
    reads.start()
    time.sleep(0.3)
    migration = threading.Thread(target=migrate)
    migration.start()
    if snapshot:
        time.sleep(0.5)
        with connect() as conn:
            result["blocked"] = conn.execute(BLOCKED).fetchall()
    migration.join()
    report.join()
    time.sleep(0.2)
    stop.set()
    reads.join()
    result["slowest_read_s"] = max(waits)
    result["reads"] = len(waits)
    return result


if __name__ == "__main__":
    for safe in (False, True):
        r = scenario(safe, snapshot=not safe)
        label = "lock_timeout + retry" if safe else "plain ALTER TABLE"
        print(f"{label:22} slowest read {r['slowest_read_s']:.2f}s   "
              f"migration {r['migration_s']:.2f}s   attempts {r['attempts']}")
        for waiting, blocked_by in r.get("blocked", []):
            print(f"   waiting: {waiting!r}  blocked by pid {blocked_by}")
