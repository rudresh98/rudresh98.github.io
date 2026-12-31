import threading
import time

import psycopg
import pytest
from psycopg import errors

import demo
from safe_ddl import create_index_concurrently, index_is_invalid, run_ddl


@pytest.fixture
def conn():
    demo.reset()
    with demo.connect() as connection:
        yield connection


@pytest.fixture
def writer():
    """An open transaction that has written to the table, then is left idle."""
    with demo.connect() as connection:
        def start():
            connection.execute("BEGIN")
            connection.execute("UPDATE demo_orders SET total = total WHERE id = 1")
        yield start, connection
        connection.execute("ROLLBACK")


def filenode(conn):
    return conn.execute("SELECT pg_relation_filenode('demo_orders')").fetchone()[0]


def test_plain_alter_stalls_reads_and_timeout_bounds_them():
    plain = demo.scenario(safe=False)
    safe = demo.scenario(safe=True)
    assert plain["slowest_read_s"] > 1.5
    assert safe["slowest_read_s"] < 1.0
    assert safe["attempts"] > 1


def test_run_ddl_gives_up(conn, writer):
    start, _ = writer
    start()
    with pytest.raises(errors.LockNotAvailable):
        run_ddl(conn, "ALTER TABLE demo_orders ADD COLUMN note text",
                lock_timeout="50ms", attempts=2, sleep=lambda _: None)


def test_run_ddl_refuses_a_transaction():
    with psycopg.connect(demo.DSN) as connection, pytest.raises(ValueError):
        run_ddl(connection, "SELECT 1")


def test_failed_concurrent_build_leaves_an_invalid_index(conn, writer):
    start, holder = writer
    start()
    conn.execute("SET lock_timeout = '200ms'")
    with pytest.raises(errors.LockNotAvailable):
        conn.execute("CREATE INDEX CONCURRENTLY demo_total ON demo_orders (total)")
    assert index_is_invalid(conn, "demo_total")

    # The trap: IF NOT EXISTS reports success and leaves the index unusable.
    conn.execute("CREATE INDEX CONCURRENTLY IF NOT EXISTS demo_total ON demo_orders (total)")
    assert index_is_invalid(conn, "demo_total")


def test_helper_recovers_from_an_invalid_index(conn, writer):
    start, holder = writer
    start()
    release = threading.Timer(1.0, lambda: holder.execute("COMMIT"))
    release.start()
    attempts = create_index_concurrently(
        conn, "demo_total", "demo_orders", "total", lock_timeout="200ms", attempts=20,
        sleep=lambda _: time.sleep(0.1))
    release.join()
    assert attempts > 1
    assert not index_is_invalid(conn, "demo_total")


def test_constant_default_keeps_the_file_volatile_default_rewrites_it(conn):
    before = filenode(conn)
    conn.execute("ALTER TABLE demo_orders ADD COLUMN status text DEFAULT 'new'")
    assert filenode(conn) == before
    conn.execute("ALTER TABLE demo_orders ADD COLUMN token float DEFAULT random()")
    assert filenode(conn) != before


def test_validate_constraint_lets_writes_through(conn):
    run_ddl(conn, "ALTER TABLE demo_orders ADD CONSTRAINT total_positive"
                  " CHECK (total >= 0) NOT VALID")
    with demo.connect() as other, other.transaction():
        other.execute("UPDATE demo_orders SET total = total WHERE id = 1")
        run_ddl(conn, "ALTER TABLE demo_orders VALIDATE CONSTRAINT total_positive", attempts=1)
