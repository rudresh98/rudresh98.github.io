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
