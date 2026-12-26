# Database Tests (Python + SQL)

Data quality, data reconciliation and query performance tests on a web shop database with **hundreds of thousands of rows** (20,000 customers, 200,000 orders and about 500,000 order items by default).

The database is SQLite, created and filled by the tests themselves, so nothing has to be installed except Python. The same seed always produces the same data, so results are repeatable.

## What is tested

| Area | Tests | What they show |
|---|---|---|
| **Data quality** | [`test_data_quality.py`](tests/test_data_quality.py) | 9 SQL rules (unique emails, valid formats, no orphan rows, order total equals the sum of its items, allowed statuses, logical dates). Each rule runs on the large database, and each check is also proven to work by injecting one known defect into a small database |
| **Data reconciliation** | [`test_reconciliation.py`](tests/test_reconciliation.py) | After a migration to a new format (amounts in cents, joined customer name): row counts, money totals, totals per status, and row by row differences in both directions with `EXCEPT`. Dropped, changed and extra rows are injected to prove the comparison catches them |
| **Performance on large data** | [`test_performance.py`](tests/test_performance.py) | The query plan shows a full table scan without an index and an index lookup with it, and the index makes the query at least 10x faster (in practice about 300x) |

Every check is a plain SQL query in [`shopdb/checks.py`](shopdb/checks.py) and [`shopdb/migration.py`](shopdb/migration.py) that returns the rows breaking a rule, so a failing test lists exactly which rows are wrong.

## How to run

```bash
cd database-tests
pip install -r requirements.txt
python -m pytest                       # all tests
python -m pytest -m performance -s     # only performance, with timings printed
python -m pytest --html=report.html --self-contained-html
```

A bigger database: set `DB_CUSTOMERS` and `DB_ORDERS`, for example `DB_ORDERS=1000000`.
