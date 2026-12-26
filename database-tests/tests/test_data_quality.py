"""Data quality: every rule is checked on the large database (expected: no violations),
and every check is also proven to work by injecting one known defect into a small database."""

import pytest

from shopdb.checks import run_check
from shopdb.config import LARGE_CUSTOMERS, LARGE_ORDERS

RULES = [
    ("DB-01", "duplicate_customer_emails", "customer emails are unique (case insensitive)"),
    ("DB-02", "invalid_customer_emails", "customer emails have a valid format"),
    ("DB-03", "orders_without_customer", "every order belongs to an existing customer"),
    ("DB-04", "items_without_order", "every order item belongs to an existing order"),
    ("DB-05", "orders_without_items", "every order has at least one item"),
    ("DB-06", "order_total_mismatch", "order total equals the sum of its items"),
    ("DB-07", "invalid_quantities_or_prices", "quantities and prices are positive"),
    ("DB-08", "unknown_order_status", "order status is one of the allowed values"),
    ("DB-09", "order_before_customer_created", "no order is placed before its customer was created"),
]

# One defect per rule, injected into an otherwise valid database
DEFECTS = {
    "duplicate_customer_emails": "UPDATE customers SET email = UPPER((SELECT email FROM customers WHERE customer_id = 1)) WHERE customer_id = 2",
    "invalid_customer_emails": "UPDATE customers SET email = 'not-an-email' WHERE customer_id = 3",
    "orders_without_customer": "UPDATE orders SET customer_id = 999999 WHERE order_id = 1",
    "items_without_order": "INSERT INTO order_items VALUES (999999, 999999, 1, 1, 10.0)",
    "orders_without_items": "INSERT INTO orders VALUES (999999, 1, '2025-06-01', 'NEW', 0)",
    "order_total_mismatch": "UPDATE orders SET total = total + 1 WHERE order_id = 5",
    "invalid_quantities_or_prices": "UPDATE order_items SET quantity = 0 WHERE order_item_id = 1",
    "unknown_order_status": "UPDATE orders SET status = 'LOST' WHERE order_id = 7",
    "order_before_customer_created": "UPDATE orders SET order_date = '2000-01-01' WHERE order_id = 8",
}


def test_db_00_large_database_has_the_expected_volume(large_db):
    """DB-00: the large database really contains the configured volume of data."""
    assert large_db.execute("SELECT COUNT(*) FROM customers").fetchone()[0] == LARGE_CUSTOMERS
    assert large_db.execute("SELECT COUNT(*) FROM orders").fetchone()[0] == LARGE_ORDERS
    assert large_db.execute("SELECT COUNT(*) FROM order_items").fetchone()[0] > LARGE_ORDERS


@pytest.mark.parametrize(("test_id", "check", "rule"), RULES, ids=[r[0] for r in RULES])
def test_large_database_passes_rule(large_db, test_id, check, rule):
    violations = run_check(large_db, check)
    assert violations == [], f"{test_id} ({rule}) failed for {len(violations)} rows, first ones: {violations[:5]}"


@pytest.mark.parametrize(("test_id", "check", "rule"), RULES, ids=[f"{r[0]}-detects-defect" for r in RULES])
def test_check_detects_an_injected_defect(small_db, test_id, check, rule):
    """A check that never fails proves nothing, so each one must catch a known bad row."""
    assert run_check(small_db, check) == [], "the small database should start valid"

    small_db.execute(DEFECTS[check])

    violations = run_check(small_db, check)
    assert len(violations) == 1, f"{test_id} should find exactly the injected defect, found: {violations}"
