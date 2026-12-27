import postgres from 'postgres';

const config = {
  host: '127.0.0.1',
  user: 'js_sql_user',
  password: 'js_sql_password',
  database: 'js_sql_db',
  port: 5432,
};

export default async function reserve(...args) {
  const client = args.length === 4 ? args.shift() : null;
  const [user, roomNumber, price] = args;
  const sql = client || postgres(config);
  try {
    await sql.begin(async (tx) => {
      const [person] = await tx`INSERT INTO users (username, phone)
        VALUES (${user.username}, ${user.phone}) RETURNING id`;
      const [room] = await tx`UPDATE rooms SET status = 'reserved'
        WHERE room_number = ${roomNumber} AND status = 'free' RETURNING id`;
      if (!room) throw new Error('Room unavailable');
      await tx`INSERT INTO orders (user_id, room_id, price)
        VALUES (${person.id}, ${room.id}, ${price})`;
    });
  } finally {
    if (!client) await sql.end();
  }
}
