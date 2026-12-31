# The Postgres lock queue, reproduced

Code for the article "One ALTER TABLE Can Freeze Every Query".

Use a scratch database: the scripts drop and recreate a table called `demo_orders`.

```bash
python -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
export DATABASE_URL=postgresql://postgres@localhost:5432/postgres
python demo.py
pytest -q
```

Tested with PostgreSQL 16.16, Python 3.13 and psycopg 3.3.11.
