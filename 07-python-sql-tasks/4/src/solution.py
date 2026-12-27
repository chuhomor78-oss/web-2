import psycopg
from psycopg.rows import dict_row


conn = psycopg.connect(
    host="127.0.0.1",
    port=5432,
    user="python_sql_user",
    password="python_sql_password",
    dbname="python_sql_db",
    row_factory=dict_row,
)


def get_order_sum(conn, month):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("""SELECT customer_name, SUM(total_amount) AS total
                       FROM customers JOIN orders USING (customer_id)
                       WHERE EXTRACT(MONTH FROM order_date) = %s
                       GROUP BY customer_id, customer_name ORDER BY customer_id""", (month,))
        return "\n".join(f"Покупатель {r['customer_name']} совершил покупок на сумму {r['total']}"
                         for r in cur)
