-- Web shop schema used by the database tests

CREATE TABLE customers (
    customer_id INTEGER PRIMARY KEY,
    email       TEXT    NOT NULL,
    first_name  TEXT    NOT NULL,
    last_name   TEXT    NOT NULL,
    country     TEXT    NOT NULL,
    created_at  TEXT    NOT NULL
);

CREATE TABLE products (
    product_id INTEGER PRIMARY KEY,
    name       TEXT    NOT NULL,
    price      REAL    NOT NULL
);

CREATE TABLE orders (
    order_id    INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    order_date  TEXT    NOT NULL,
    status      TEXT    NOT NULL,
    total       REAL    NOT NULL
);

CREATE TABLE order_items (
    order_item_id INTEGER PRIMARY KEY,
    order_id      INTEGER NOT NULL,
    product_id    INTEGER NOT NULL,
    quantity      INTEGER NOT NULL,
    unit_price    REAL    NOT NULL
);

-- Target table of the "migration" to a new system: amounts are stored in cents
-- and the customer name is joined into one column
CREATE TABLE orders_migrated (
    order_id       INTEGER PRIMARY KEY,
    customer_id    INTEGER NOT NULL,
    customer_name  TEXT    NOT NULL,
    order_date     TEXT    NOT NULL,
    status         TEXT    NOT NULL,
    total_cents    INTEGER NOT NULL
);
