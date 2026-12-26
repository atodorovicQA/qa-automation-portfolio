"""Data reconciliation after a migration: source and target must hold the same data.
The checks run on the large migrated database, and each kind of migration error
is injected into a small database to prove that the comparison finds it."""

import pytest

from shopdb.migration import (
    missing_in_target,
    money_totals_cents,
    row_counts,
    totals_per_status,
    unexpected_in_target,
)


def test_rec_01_row_counts_match(large_db):
    source, target = row_counts(large_db)
    assert source == target, f"source has {source} orders, target has {target}"


def test_rec_02_money_totals_match(large_db):
    source, target = money_totals_cents(large_db)
    assert source == target, f"source total {source} cents, target total {target} cents"


def test_rec_03_totals_per_status_match(large_db):
    assert totals_per_status(large_db) == []


def test_rec_04_every_source_row_arrived_unchanged(large_db):
    missing = missing_in_target(large_db)
    assert missing == [], f"{len(missing)} source rows are missing or changed, first ones: {missing[:5]}"


def test_rec_05_target_has_no_extra_or_changed_rows(large_db):
    unexpected = unexpected_in_target(large_db)
    assert unexpected == [], f"{len(unexpected)} unexpected target rows, first ones: {unexpected[:5]}"


MIGRATION_ERRORS = [
    # (test id, what went wrong, SQL that simulates it, expected missing rows, expected unexpected rows)
    ("REC-06", "row dropped", "DELETE FROM orders_migrated WHERE order_id = 10", 1, 0),
    ("REC-07", "amount changed", "UPDATE orders_migrated SET total_cents = total_cents + 1 WHERE order_id = 11", 1, 1),
    ("REC-08", "name changed", "UPDATE orders_migrated SET customer_name = 'Wrong Name' WHERE order_id = 12", 1, 1),
    ("REC-09", "extra row", "INSERT INTO orders_migrated VALUES (999999, 1, 'Ghost Row', '2025-01-01', 'NEW', 100)", 0, 1),
]


@pytest.mark.parametrize(
    ("test_id", "error", "sql", "expected_missing", "expected_unexpected"),
    MIGRATION_ERRORS,
    ids=[f"{e[0]}-{e[1].replace(' ', '-')}" for e in MIGRATION_ERRORS],
)
def test_reconciliation_detects_migration_error(small_db, test_id, error, sql, expected_missing, expected_unexpected):
    assert missing_in_target(small_db) == [] and unexpected_in_target(small_db) == [], "migration should start clean"

    small_db.execute(sql)

    assert len(missing_in_target(small_db)) == expected_missing, f"{test_id}: {error}"
    assert len(unexpected_in_target(small_db)) == expected_unexpected, f"{test_id}: {error}"
