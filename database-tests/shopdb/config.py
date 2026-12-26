"""Size of the large test database; can be changed with the DB_CUSTOMERS and DB_ORDERS environment variables."""

import os

LARGE_CUSTOMERS = int(os.getenv("DB_CUSTOMERS", "20000"))
LARGE_ORDERS = int(os.getenv("DB_ORDERS", "200000"))
