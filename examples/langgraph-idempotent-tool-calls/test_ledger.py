import pytest, ledger, provider


def test_replay_returns_receipt_without_calling(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    db = ledger.connect()
    req = {"order_id": "O-77", "amount": 4999}
    first = ledger.run_once(db, "refund:T-1", req, provider.refund, resend_safe=True)
    again = ledger.run_once(db, "refund:T-1", req, lambda **_: pytest.fail("called twice"),
                            resend_safe=True)
    assert first == again and provider.count() == 1


def test_changed_arguments_are_rejected(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    db = ledger.connect()
    ledger.run_once(db, "refund:T-1", {"order_id": "O-77", "amount": 4999}, provider.refund, resend_safe=True)
    with pytest.raises(ValueError):
        ledger.run_once(db, "refund:T-1", {"order_id": "O-77", "amount": 9999}, provider.refund, resend_safe=True)


def test_stale_intent_is_not_resent(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    db = ledger.connect()
    def boom(**_): raise ConnectionError
    req = {"order_id": "O-77", "amount": 4999}
    with pytest.raises(ConnectionError):
        ledger.run_once(db, "refund:T-1", req, boom, resend_safe=True)
    monkeypatch.setattr(ledger, "SAFE_RESEND_SECONDS", -1)
    with pytest.raises(ledger.UnknownOutcome):
        ledger.run_once(db, "refund:T-1", req, provider.refund, resend_safe=True)


def test_provider_without_dedup_is_never_resent(tmp_path, monkeypatch):
    monkeypatch.chdir(tmp_path)
    db = ledger.connect()
    def boom(**_): raise ConnectionError
    req = {"order_id": "O-77", "amount": 4999}
    with pytest.raises(ConnectionError):
        ledger.run_once(db, "refund:T-1", req, boom, resend_safe=False)
    with pytest.raises(ledger.UnknownOutcome):
        ledger.run_once(db, "refund:T-1", req, provider.refund, resend_safe=False)
