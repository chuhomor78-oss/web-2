import psycopg


conn = psycopg.connect(
    host="127.0.0.1",
    port=5432,
    user="python_sql_user",
    password="python_sql_password",
    dbname="python_sql_db",
)


def make_cars_table(conn):
    conn.execute("""CREATE TABLE IF NOT EXISTS cars (
        id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        brand VARCHAR(255) NOT NULL, model VARCHAR(255) NOT NULL)""")


def populate_cars_table(conn, cars):
    with conn.cursor() as cur:
        cur.executemany("INSERT INTO cars (brand, model) VALUES (%s,%s)", cars)


def get_all_cars(conn):
    return conn.execute("SELECT * FROM cars ORDER BY brand, id").fetchall()
