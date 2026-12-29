"""A stand-in payment API. It lives in its own database so it survives crashes."""
import sqlite3, uuid


def _db():
    db = sqlite3.connect("provider.db", isolation_level=None)
    db.execute("CREATE TABLE IF NOT EXISTS refunds "
               "(id TEXT, idem TEXT UNIQUE, order_id TEXT, amount INTEGER)")
    return db


def refund(order_id, amount, idempotency_key=None):
    db = _db()
    db.execute("INSERT INTO refunds VALUES (?, ?, ?, ?) ON CONFLICT (idem) DO NOTHING",
               (f"re_{uuid.uuid4().hex[:8]}", idempotency_key, order_id, amount))
    if idempotency_key is None:
        return {"id": db.execute("SELECT id FROM refunds ORDER BY rowid DESC").fetchone()[0]}
    row = db.execute("SELECT id FROM refunds WHERE idem = ?", (idempotency_key,)).fetchone()
    return {"id": row[0]}


def count():
    return _db().execute("SELECT COUNT(*) FROM refunds").fetchone()[0]
