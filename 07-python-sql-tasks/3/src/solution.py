import psycopg


conn = psycopg.connect(
    host="127.0.0.1",
    port=5432,
    user="python_sql_user",
    password="python_sql_password",
    dbname="python_sql_db",
)


def batch_insert(conn, products):
    with conn.cursor() as cur:
        cur.executemany("""INSERT INTO products (name, price, quantity)
                           VALUES (%(name)s, %(price)s, %(quantity)s)""", products)


def get_all_products(conn):
    return conn.execute("SELECT * FROM products ORDER BY price DESC").fetchall()
