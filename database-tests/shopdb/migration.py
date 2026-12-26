"""A small "migration" to a new system, and the reconciliation queries that check it.

The new system stores amounts in cents and keeps the customer name in one column.
Reconciliation compares source and target after the migration: row counts, money totals,
and row by row differences in both directions."""

import sqlite3


def migrate_orders(conn: sqlite3.Connection) -> None:
    conn.execute("DELETE FROM orders_migrated")
    conn.execute(
        """
        INSERT INTO orders_migrated (order_id, customer_id, customer_name, order_date, status, total_cents)
        SELECT o.order_id, o.customer_id, c.first_name || ' ' || c.last_name,
               o.order_date, o.status, CAST(ROUND(o.total * 100) AS INTEGER)
        FROM orders o
        JOIN customers c ON c.customer_id = o.customer_id
        """
    )
    conn.commit()


# The source rows converted to the target format, used by every comparison below
SOURCE_AS_TARGET = """
    SELECT o.order_id, o.customer_id, c.first_name || ' ' || c.last_name AS customer_name,
           o.order_date, o.status, CAST(ROUND(o.total * 100) AS INTEGER) AS total_cents
    FROM orders o
    JOIN customers c ON c.customer_id = o.customer_id
"""

TARGET = "SELECT order_id, customer_id, customer_name, order_date, status, total_cents FROM orders_migrated"


def row_counts(conn: sqlite3.Connection) -> tuple[int, int]:
    source = conn.execute("SELECT COUNT(*) FROM orders").fetchone()[0]
    target = conn.execute("SELECT COUNT(*) FROM orders_migrated").fetchone()[0]
    return source, target


def money_totals_cents(conn: sqlite3.Connection) -> tuple[int, int]:
    source = conn.execute("SELECT COALESCE(SUM(CAST(ROUND(total * 100) AS INTEGER)), 0) FROM orders").fetchone()[0]
    target = conn.execute("SELECT COALESCE(SUM(total_cents), 0) FROM orders_migrated").fetchone()[0]
    return source, target


def missing_in_target(conn: sqlite3.Connection) -> list[tuple]:
    """Source rows that are absent from the target or arrived with different values."""
    return conn.execute(f"{SOURCE_AS_TARGET} EXCEPT {TARGET}").fetchall()


def unexpected_in_target(conn: sqlite3.Connection) -> list[tuple]:
    """Target rows that do not match any source row (extra or changed rows)."""
    return conn.execute(f"{TARGET} EXCEPT {SOURCE_AS_TARGET}").fetchall()


def totals_per_status(conn: sqlite3.Connection) -> list[tuple]:
    """Statuses whose money total differs between source and target."""
    return conn.execute(
        """
        WITH s AS (SELECT status, SUM(CAST(ROUND(total * 100) AS INTEGER)) AS cents FROM orders GROUP BY status),
             t AS (SELECT status, SUM(total_cents) AS cents FROM orders_migrated GROUP BY status)
        SELECT s.status, s.cents, t.cents
        FROM s LEFT JOIN t ON t.status = s.status
        WHERE t.cents IS NULL OR t.cents <> s.cents
        """
    ).fetchall()
