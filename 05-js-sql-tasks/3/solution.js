import postgres from 'postgres';

const config = {
  host: '127.0.0.1',
  user: 'js_sql_user',
  password: 'js_sql_password',
  database: 'js_sql_db',
  port: 5432,
};

export default async (book) => {
  const sql = postgres(config);
  try {
    await sql`INSERT INTO books (title, author) VALUES (${book.title}, ${book.author})`;
  } finally {
    await sql.end();
  }
};
