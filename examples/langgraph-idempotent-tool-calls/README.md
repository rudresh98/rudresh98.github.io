# Run an agent tool once

Demo code for the article "Your AI Agent Ran That Tool Twice". The payment API is a local stand-in.

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python demo.py      # refunds per scenario: naive node vs. fixed version
pytest test_ledger.py
```
