"""Creates the web shop database and fills it with realistic, repeatable test data."""

import random
import sqlite3
from datetime import date, timedelta
from pathlib import Path

SCHEMA = Path(__file__).resolve().parent.parent / "db" / "schema.sql"

STATUSES = ["NEW", "PAID", "SHIPPED", "DELIVERED", "CANCELLED"]
COUNTRIES = ["RS", "DE", "AT", "NL", "FR", "IT", "ES", "PL", "US", "GB"]
FIRST_NAMES = ["Ana", "Marko", "Jelena", "Nikola", "Ivana", "Stefan", "Milica", "Luka", "Sara", "Petar"]
LAST_NAMES = ["Jovanovic", "Petrovic", "Nikolic", "Markovic", "Djordjevic", "Stojanovic", "Ilic", "Pavlovic"]


def create_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(SCHEMA.read_text(encoding="utf-8"))


def seed(conn: sqlite3.Connection, customers: int, orders: int, products: int = 50, rng_seed: int = 42) -> None:
    """Fills the tables. The same seed always produces the same data, so test results are repeatable."""
    rng = random.Random(rng_seed)
    start = date(2024, 1, 1)

    conn.executemany(
        "INSERT INTO products (product_id, name, price) VALUES (?, ?, ?)",
        [(p, f"Product {p:03d}", round(rng.uniform(5, 200), 2)) for p in range(1, products + 1)],
    )
    prices = dict(conn.execute("SELECT product_id, price FROM products"))

    conn.executemany(
        "INSERT INTO customers (customer_id, email, first_name, last_name, country, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        [
            (
                c,
                f"customer{c}@example.com",
                rng.choice(FIRST_NAMES),
                rng.choice(LAST_NAMES),
                rng.choice(COUNTRIES),
                (start + timedelta(days=rng.randrange(365))).isoformat(),
            )
            for c in range(1, customers + 1)
        ],
    )

    order_rows, item_rows = [], []
    item_id = 1
    for o in range(1, orders + 1):
        lines = []
        for product_id in rng.sample(range(1, products + 1), rng.randint(1, 4)):
            quantity = rng.randint(1, 5)
            lines.append((item_id, o, product_id, quantity, prices[product_id]))
            item_id += 1
        total = round(sum(q * p for _, _, _, q, p in lines), 2)
        order_rows.append(
            (
                o,
                rng.randint(1, customers),
                (start + timedelta(days=rng.randrange(365, 730))).isoformat(),
                rng.choice(STATUSES),
                total,
            )
        )
        item_rows.extend(lines)

    conn.executemany("INSERT INTO orders (order_id, customer_id, order_date, status, total) VALUES (?, ?, ?, ?, ?)", order_rows)
    conn.executemany(
        "INSERT INTO order_items (order_item_id, order_id, product_id, quantity, unit_price) VALUES (?, ?, ?, ?, ?)",
        item_rows,
    )
    conn.commit()


def build_database(path: str | Path, customers: int, orders: int) -> sqlite3.Connection:
    conn = sqlite3.connect(path)
    create_schema(conn)
    seed(conn, customers=customers, orders=orders)
    return conn
