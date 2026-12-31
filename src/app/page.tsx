import { Pool } from "pg";

export const dynamic = "force-dynamic";

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgres://demo:demo_password@localhost:5432/demo_db",
});

async function getItems() {
  await pool.query(
    "CREATE TABLE IF NOT EXISTS items (id SERIAL PRIMARY KEY, name TEXT NOT NULL)"
  );
  const count = await pool.query("SELECT COUNT(*)::int AS total FROM items");
  if (count.rows[0].total === 0) {
    await pool.query(
      "INSERT INTO items (name) VALUES ('Docker Compose'), ('PostgreSQL'), ('Next.js')"
    );
  }
  const result = await pool.query("SELECT id, name FROM items ORDER BY id");
  return result.rows as { id: number; name: string }[];
}

export default async function Home() {
  const items = await getItems();
  return (
    <main style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Next.js + PostgreSQL in Docker</h1>
      <p>These rows come from PostgreSQL:</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </main>
  );
}