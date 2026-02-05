import { Client } from "pg";

let client: Client | null = null;

export async function getDBConnection() {
  if (!client) {
    client = new Client({
      host: process.env.DB_HOST || "localhost",
      port: parseInt(process.env.DB_PORT || "5432"),
      database: process.env.DB_NAME || "postgres",
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
    });

    try {
      await client.connect();
      console.log("Connected to PostgreSQL");
    } catch (error) {
      console.error("Failed to connect to PostgreSQL:", error);
      client = null;
      throw error;
    }
  }

  return client;
}

export async function initializeDB() {
  const connection = await getDBConnection();

  // Create images table if it doesn't exist
  await connection.query(`
    CREATE TABLE IF NOT EXISTS images (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      binary_image BYTEA NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log("Database initialized");
}

export async function saveImage(
  name: string,
  buffer: Buffer
): Promise<number> {
  const connection = await getDBConnection();

  const result = await connection.query(
    "INSERT INTO images (name, binary_image) VALUES ($1, $2) RETURNING id",
    [name, buffer]
  );

  return result.rows[0].id;
}

export async function getImage(id: number) {
  const connection = await getDBConnection();

  const result = await connection.query(
    "SELECT name, binary_image, created_at FROM images WHERE id = $1",
    [id]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return {
    id,
    name: result.rows[0].name,
    buffer: result.rows[0].binary_image,
    createdAt: result.rows[0].created_at,
  };
}

export async function getAllImages() {
  const connection = await getDBConnection();

  const result = await connection.query(
    "SELECT id, name, created_at FROM images ORDER BY created_at DESC"
  );

  return result.rows;
}
