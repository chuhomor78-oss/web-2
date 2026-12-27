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


def create_post(conn, post):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("""INSERT INTO posts (title, content, author_id)
                       VALUES (%(title)s, %(content)s, %(author_id)s) RETURNING id""", post)
        return cur.fetchone()["id"]


def add_comment(conn, comment):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("""INSERT INTO comments (post_id, content, author_id)
                       VALUES (%(post_id)s, %(content)s, %(author_id)s) RETURNING id""", comment)
        return cur.fetchone()["id"]


def get_latest_posts(conn, count):
    with conn.cursor(row_factory=dict_row) as cur:
        cur.execute("SELECT * FROM posts ORDER BY created_at DESC, id DESC LIMIT %s", (count,))
        posts = {p["id"]: dict(p, comments=[]) for p in cur}
        if posts:
            cur.execute("SELECT * FROM comments WHERE post_id = ANY(%s) ORDER BY id", (list(posts),))
            for comment in cur:
                posts[comment["post_id"]]["comments"].append(comment)
        return list(posts.values())
