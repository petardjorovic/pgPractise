import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();

  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;

    console.log(`Executed query: ${{ text, duration, rows: result.rowCount }}`);
  } catch (error) {
    console.error(`Error executing query: ${error}`);
    throw error;
  }
};
