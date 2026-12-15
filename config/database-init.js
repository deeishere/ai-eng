import pool from './database.js';

// Create dreams table if it doesn't exist
export async function initDatabase() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS dreams (
        id BIGSERIAL PRIMARY KEY,
        dream_text TEXT NOT NULL,
        interpretation TEXT,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )
    `);
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}
