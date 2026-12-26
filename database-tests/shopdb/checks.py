"""Data quality checks. Every check is a SQL query that returns the rows breaking a rule,
so an empty result means the data is valid and a non-empty result lists exactly what is wrong."""

import sqlite3

CHECKS: dict[str, str] = {
    "duplicate_customer_emails": """
        SELECT email, COUNT(*) AS occurrences
        FROM customers
        GROUP BY LOWER(email)
        HAVING COUNT(*) > 1
    """,
    "invalid_customer_emails": """
        SELECT customer_id, email
        FROM customers
        WHERE email NOT LIKE '%_@_%._%' OR TRIM(email) = ''
    """,
    "orders_without_customer": """
        SELECT o.order_id, o.customer_id
        FROM orders o
        LEFT JOIN customers c ON c.customer_id = o.customer_id
        WHERE c.customer_id IS NULL
    """,
    "items_without_order": """
        SELECT i.order_item_id, i.order_id
        FROM order_items i
        LEFT JOIN orders o ON o.order_id = i.order_id
        WHERE o.order_id IS NULL
    """,
    "orders_without_items": """
        SELECT o.order_id
        FROM orders o
        LEFT JOIN order_items i ON i.order_id = o.order_id
        WHERE i.order_item_id IS NULL
    """,
    "order_total_mismatch": """
        SELECT o.order_id, o.total, ROUND(SUM(i.quantity * i.unit_price), 2) AS items_total
        FROM orders o
        JOIN order_items i ON i.order_id = o.order_id
        GROUP BY o.order_id
        HAVING ABS(o.total - ROUND(SUM(i.quantity * i.unit_price), 2)) > 0.005
    """,
    "invalid_quantities_or_prices": """
        SELECT order_item_id, quantity, unit_price
        FROM order_items
        WHERE quantity <= 0 OR unit_price <= 0
    """,
    "unknown_order_status": """
        SELECT order_id, status
        FROM orders
        WHERE status NOT IN ('NEW', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED')
    """,
    "order_before_customer_created": """
        SELECT o.order_id, o.order_date, c.created_at
        FROM orders o
        JOIN customers c ON c.customer_id = o.customer_id
        WHERE o.order_date < c.created_at
    """,
}


def run_check(conn: sqlite3.Connection, name: str) -> list[tuple]:
    return conn.execute(CHECKS[name]).fetchall()
