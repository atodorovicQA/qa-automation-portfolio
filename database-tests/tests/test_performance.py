"""How a common query behaves on a large table, with and without an index.

The query plan check is exact. The timing check compares the two runs with each other
instead of using a fixed number of milliseconds, so it does not depend on how fast the machine is."""

import statistics
import time

import pytest

CUSTOMER_ORDERS = "SELECT order_id, order_date, total FROM orders WHERE customer_id = ? ORDER BY order_date DESC"
INDEX = "idx_orders_customer_id"


def query_plan(conn) -> str:
    rows = conn.execute(f"EXPLAIN QUERY PLAN {CUSTOMER_ORDERS}", (123,)).fetchall()
    return " | ".join(row[-1] for row in rows)


def median_ms(conn, runs: int = 25) -> float:
    timings = []
    for customer_id in range(1, runs + 1):
        start = time.perf_counter()
        conn.execute(CUSTOMER_ORDERS, (customer_id,)).fetchall()
        timings.append((time.perf_counter() - start) * 1000)
    return statistics.median(timings)


@pytest.fixture
def customer_index(large_db):
    """Creates the index for one test and removes it afterwards, so other tests see the original table."""
    large_db.execute(f"CREATE INDEX {INDEX} ON orders (customer_id)")
    yield
    large_db.execute(f"DROP INDEX {INDEX}")


@pytest.mark.performance
def test_perf_01_query_scans_the_whole_table_without_an_index(large_db):
    plan = query_plan(large_db)
    assert "SCAN orders" in plan, plan


@pytest.mark.performance
def test_perf_02_query_uses_the_index_when_it_exists(large_db, customer_index):
    plan = query_plan(large_db)
    assert f"USING INDEX {INDEX}" in plan, plan


@pytest.mark.performance
def test_perf_03_index_makes_the_query_at_least_10x_faster(large_db, record_property):
    without_index = median_ms(large_db)

    large_db.execute(f"CREATE INDEX {INDEX} ON orders (customer_id)")
    try:
        with_index = median_ms(large_db)
    finally:
        large_db.execute(f"DROP INDEX {INDEX}")

    record_property("median_ms_without_index", round(without_index, 3))
    record_property("median_ms_with_index", round(with_index, 3))
    print(f"\nmedian without index: {without_index:.3f} ms, with index: {with_index:.3f} ms")

    assert with_index * 10 <= without_index, f"without index {without_index:.3f} ms, with index {with_index:.3f} ms"
