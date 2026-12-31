"""Run schema changes without letting a lock wait stall the application."""

import random
import time

from psycopg import errors, sql


def backoff(attempt: int, base: float = 0.2, cap: float = 5.0) -> float:
    """Exponential backoff with jitter, in seconds."""
    return random.uniform(base / 2, min(cap, base * 2**attempt))


def run_ddl(conn, statement: str, *, lock_timeout="200ms", statement_timeout="5s",
            attempts=30, sleep=time.sleep) -> int:
    """Run one statement in its own short transaction. Returns the attempts used."""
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


def index_is_invalid(conn, name: str) -> bool:
    quoted = sql.Identifier(name).as_string(conn)  # to_regclass folds unquoted names
    row = conn.execute(
        "SELECT NOT indisvalid FROM pg_index WHERE indexrelid = to_regclass(%s)", (quoted,)
    ).fetchone()
    return bool(row and row[0])


def create_index_concurrently(conn, name: str, table: str, column: str, *,
                              lock_timeout="3s", attempts=5, sleep=time.sleep) -> int:
    """CREATE INDEX CONCURRENTLY that cleans up the invalid index a failed build leaves."""
    if not conn.autocommit:
        raise ValueError("CREATE INDEX CONCURRENTLY cannot run inside a transaction")
    create = sql.SQL("CREATE INDEX CONCURRENTLY IF NOT EXISTS {} ON {} ({})").format(
        sql.Identifier(name), sql.Identifier(table), sql.Identifier(column))
    drop = sql.SQL("DROP INDEX CONCURRENTLY IF EXISTS {}").format(sql.Identifier(name))
    conn.execute("SELECT set_config('lock_timeout', %s, false)", (lock_timeout,))
    try:
        for attempt in range(1, attempts + 1):
            try:
                # IF NOT EXISTS would skip an invalid index and report success.
                if index_is_invalid(conn, name):
                    conn.execute(drop)
                conn.execute(create)
                return attempt
            except errors.LockNotAvailable:
                if attempt == attempts:
                    raise
                sleep(backoff(attempt))
    finally:
        conn.execute("RESET lock_timeout")
