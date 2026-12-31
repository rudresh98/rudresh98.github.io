---
title: "One ALTER TABLE Can Freeze Every Query"
seoTitle: "Postgres ALTER TABLE Locks: Why Every Query Waits"
description: "A quick Postgres ALTER TABLE can stall every query behind it. Reproduce the lock queue, then fix it with lock_timeout, retries and safer DDL."
author: "Rudresh Oza"
published: "2026-12-29"
updated: "2026-12-29"
category: "Backend engineering"
tags: [PostgreSQL, Database migrations, Python, Reliability, Backend]
primaryKeyword: "Postgres ALTER TABLE lock"
secondaryKeywords:
  - Postgres lock_timeout migration
  - ALTER TABLE blocking SELECT queries
  - zero downtime PostgreSQL migrations
  - CREATE INDEX CONCURRENTLY invalid index
  - NOT VALID constraint
cover: /blog/postgres-alter-table-lock-queue/cover.png
coverAlt: "A queue of database queries stuck behind a waiting ALTER TABLE, which is itself stuck behind one long read"
draft: false
references:
  - title: "PostgreSQL: explicit locking"
    url: https://www.postgresql.org/docs/current/explicit-locking.html
  - title: "PostgreSQL: pg_blocking_pids and session functions"
    url: https://www.postgresql.org/docs/current/functions-info.html
  - title: "PostgreSQL 18: ALTER TABLE"
    url: https://www.postgresql.org/docs/18/sql-altertable.html
  - title: "PostgreSQL 18: CREATE INDEX"
    url: https://www.postgresql.org/docs/18/sql-createindex.html
  - title: "PostgreSQL 18: lock_timeout and other client settings"
    url: https://www.postgresql.org/docs/18/runtime-config-client.html
---

You add one nullable column. No backfill, no default, no table rewrite. The change itself takes milliseconds.

Then API latency climbs, the connection pool fills up, and simple `SELECT` statements on that table stop returning.

The migration was not slow. It was waiting, and everything else was waiting behind it. This article reproduces that on a real PostgreSQL server, then fixes it with a small Python helper.

## The queue is the problem

`ALTER TABLE` takes an `ACCESS EXCLUSIVE` lock [unless its documentation says otherwise](https://www.postgresql.org/docs/18/sql-altertable.html). That mode conflicts with every other table lock, including the `ACCESS SHARE` lock a plain `SELECT` takes.

The less obvious part: a lock request does not have to be granted to block others. PostgreSQL also makes a session wait when [a conflicting request is ahead of it in the wait queue](https://www.postgresql.org/docs/current/functions-info.html). The documentation calls this a soft block.

So three ordinary things line up:

1. A long transaction reads the table. A report, an export, or a session left idle in a transaction is enough. Its lock stays until the transaction ends.
2. Your `ALTER TABLE` asks for `ACCESS EXCLUSIVE` and waits for that transaction.
3. Every new query on the table now waits behind your `ALTER TABLE`, even plain reads that would have run happily alongside the report.

![Three stages of the lock queue: a long report holds a shared lock, ALTER TABLE waits for it, and new SELECT queries wait behind the ALTER TABLE](/blog/postgres-alter-table-lock-queue/diagram.webp "1080x1350")

By default, nothing gives up. `lock_timeout` is off unless you set it, and a lock waiter will otherwise wait as long as it takes.

## Reproduce it

The [demo code](https://github.com/rudresh98/rudresh98.github.io/tree/master/examples/postgres-alter-table-lock-queue) creates a 100,000-row table, then runs three things at once:

- a "report" that reads the table and holds its transaction open for 3 seconds
- a reader doing a primary key lookup every 20 ms
- a migration that runs `ALTER TABLE demo_orders ADD COLUMN note text`

While the migration waits, `pg_stat_activity` shows the chain:

```text
waiting: 'ALTER TABLE demo_orders ADD COLUMN note text'  blocked by the report
waiting: 'SELECT total FROM demo_orders WHERE id = 1'    blocked by the ALTER TABLE
```

The demo prints process IDs; they are replaced with names here. Results from a local PostgreSQL 16 server:

| Migration style | Slowest read | Migration finished after | Attempts |
|---|---:|---:|---:|
| Plain `ALTER TABLE` | 2.70 s | 2.70 s | 1 |
| `lock_timeout` 200 ms with retry | 0.20 s | 3.1 to 4.1 s | 5 or 6 |

These are a handful of runs of a small test, not a benchmark. The shape is what matters. In the plain version, a primary key lookup inherited the remaining life of the report. With a 10 minute report, it would inherit 10 minutes.

## Fix: give up quickly, then try again

The goal is not to make the migration fast. It is to make sure a waiting migration never holds the queue for long.

Set `lock_timeout`, run the change in its own short transaction, and retry when it times out:

```python
def run_ddl(conn, statement, *, lock_timeout="200ms", statement_timeout="5s",
            attempts=30, sleep=time.sleep):
    if not conn.autocommit:
        raise ValueError("use an autocommit connection, so each attempt really commits")
    for attempt in range(1, attempts + 1):
        try:
            with conn.transaction():
                conn.execute(
                    "SELECT set_config('lock_timeout', %s, true),"
                    " set_config('statement_timeout', %s, true)",
                    (lock_timeout, statement_timeout),
                )
                conn.execute(statement)
            return attempt
        except errors.LockNotAvailable:
            if attempt == attempts:
                raise
            sleep(backoff(attempt))
```

The third argument `true` makes each setting local to the transaction, so it cannot leak into the next user of a pooled connection. [The documentation advises against](https://www.postgresql.org/docs/18/runtime-config-client.html) setting `lock_timeout` for the whole server.

`statement_timeout` is the second guard. `lock_timeout` limits how long you wait for a lock, not how long you keep it. A statement that gets the lock and then scans or rewrites a large table still blocks everyone.

If your migrations are SQL files that run inside a transaction, the same guard is two lines at the top:

```sql
SET LOCAL lock_timeout = '200ms';
SET LOCAL statement_timeout = '5s';
```

Keep one locking change per transaction. Locks are [held until the transaction ends](https://www.postgresql.org/docs/current/explicit-locking.html), so a second slow statement extends the first statement's lock.

### Choosing the numbers

A lock timeout is your stall budget: queries can still queue for that long on every attempt. Pick a value your latency targets can absorb. The 200 ms here is a starting point for a test, not a universal setting.

Add jitter to the backoff so that retries do not line up with a scheduled job. And set a limit. If 30 attempts fail, something is holding that table for far too long, and a person should look.

## Shorten the lock itself

A timeout protects you while waiting. These habits reduce the work done once the lock is granted.

**Know which changes rewrite the table.** Adding a column with a constant default stores the value in metadata. A volatile default such as `random()`, a stored generated column or an identity column rewrites the table and its indexes. Changing a column's type usually does too. The example tests check the first two cases by watching the table's file on disk.

**Add constraints in two steps.** A normal `CHECK` or foreign key scans existing rows while holding its lock. Add it as `NOT VALID` first, which skips the scan, then validate it:

```sql
ALTER TABLE orders ADD CONSTRAINT total_positive CHECK (total >= 0) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT total_positive;
```

`VALIDATE` takes a `SHARE UPDATE EXCLUSIVE` lock, so reads and writes continue while it scans. Run the two statements in separate transactions. Raise the statement timeout for the validation, because a large table takes a while. A foreign key still takes a `SHARE ROW EXCLUSIVE` lock on both tables when you add it, so keep the timeout.

**Make `NOT NULL` cheap.** `SET NOT NULL` normally scans the table. It can skip the scan if a validated `CHECK (col IS NOT NULL)` constraint already proves there are no nulls. PostgreSQL 18 also accepts `NOT NULL ... NOT VALID`.

## The index trap

`CREATE INDEX CONCURRENTLY` lets writes continue, but it has two rules that surprise people: it cannot run inside a transaction block, and [a failed build leaves an invalid index behind](https://www.postgresql.org/docs/18/sql-createindex.html).

It also waits for older transactions to finish, and `lock_timeout` applies to that wait. In the example test, an open write transaction and a 200 ms timeout are enough to fail the build.

Now the trap. Your retry runs:

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS demo_total ON demo_orders (total);
```

It succeeds, because a relation with that name exists. The index is still invalid. Queries will not use it, yet writes can still pay to maintain it.

Check `pg_index` before creating, and drop the leftover:

```python
if index_is_invalid(conn, name):
    conn.execute(drop)      # DROP INDEX CONCURRENTLY IF EXISTS ...
conn.execute(create)        # CREATE INDEX CONCURRENTLY IF NOT EXISTS ...
```

`REINDEX INDEX CONCURRENTLY` is the documented alternative. For a unique index, do not leave the cleanup for later: an invalid one can keep enforcing uniqueness.

## Find the blocker during an incident

This query lists every waiting session and every session being waited on:

```sql
WITH waits AS (
  SELECT pid, pg_blocking_pids(pid) AS blocked_by FROM pg_stat_activity
)
SELECT a.pid, a.state, now() - a.xact_start AS xact_age,
       w.blocked_by, left(a.query, 60) AS query
FROM pg_stat_activity a
JOIN waits w USING (pid)
WHERE cardinality(w.blocked_by) > 0
   OR a.pid IN (SELECT unnest(blocked_by) FROM waits)
ORDER BY a.xact_start;
```

Start with the row that is blocking others but has an empty `blocked_by`. For a session that is `idle in transaction`, the `query` column shows the last statement it ran, not something still running. Run this when you need it rather than polling: the function briefly needs exclusive access to the lock manager.

Cancelling the waiting migration clears the queue behind it, and is usually safer than killing the job it was waiting for.

## Limits and trade-offs

A retry loop cannot succeed if the table is never free. A constant stream of long transactions will starve the migration. Fix those transactions, and consider `idle_in_transaction_session_timeout` for the application role.

Each failed attempt still causes a short stall. A very busy table may need a quieter window as well.

The helper only retries lock timeouts. A statement timeout, a constraint violation or a syntax error is raised straight away, on purpose. It runs one statement; it is not a migration framework.

The measurements and tests ran on PostgreSQL 16.16. The notes about newer behaviour come from the PostgreSQL 18 documentation and were not run here.

## Before your next migration

- Set `lock_timeout` for every schema change.
- Retry with backoff, and give up after a fixed number of attempts.
- Put each locking statement in its own short transaction.
- Use `NOT VALID` then `VALIDATE` for constraints on large tables.
- After a failed concurrent index build, look for the invalid index.
- Rehearse against a copy with a long transaction deliberately left open.

## FAQ

### Why does a SELECT wait behind ALTER TABLE?

The `ALTER TABLE` is queued for a lock that conflicts with the `SELECT`. PostgreSQL will not let the newer read jump ahead of it.

### Does adding a nullable column lock the table?

Yes, briefly. The lock is still `ACCESS EXCLUSIVE`. It is harmless only if it is granted quickly.

### What is the difference between lock_timeout and statement_timeout?

`lock_timeout` covers time spent waiting for a lock. `statement_timeout` covers the whole statement, including the work.

### Is CREATE INDEX CONCURRENTLY always safe?

No. It avoids blocking writes, but it waits on other transactions, takes longer, and can fail and leave an invalid index.

## Try it on a scratch database

Open a transaction, read a table, and leave it open. In a second session, alter the table. In a third, run a `SELECT`. Watching that third session hang is the quickest way to make a team care about `lock_timeout`.

## Keep reading

- [Your AI Agent Ran That Tool Twice](/blog/langgraph-idempotent-tool-calls/): more on retries, and why repeating a step needs care.
- Planning a risky migration? [Get in touch](/contact/).
