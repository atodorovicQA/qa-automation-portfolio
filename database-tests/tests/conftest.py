import sqlite3

import pytest

from shopdb.config import LARGE_CUSTOMERS, LARGE_ORDERS
from shopdb.migration import migrate_orders
from shopdb.seed import build_database, create_schema, seed


@pytest.fixture(scope="session")
def large_db(tmp_path_factory) -> sqlite3.Connection:
    """A database with hundreds of thousands of rows, built once for the whole run and migrated."""
    path = tmp_path_factory.mktemp("db") / "shop.db"
    conn = build_database(path, customers=LARGE_CUSTOMERS, orders=LARGE_ORDERS)
    migrate_orders(conn)
    yield conn
    conn.close()


@pytest.fixture
def small_db() -> sqlite3.Connection:
    """A fresh, small, valid database for each test that injects a defect on purpose."""
    conn = sqlite3.connect(":memory:")
    create_schema(conn)
    seed(conn, customers=200, orders=1000)
    migrate_orders(conn)
    yield conn
    conn.close()
