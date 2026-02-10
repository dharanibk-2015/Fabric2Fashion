import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { existsSync, mkdirSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to the SQLite database file
const DB_PATH = path.join(process.cwd(), 'data', 'mayilmart.db');

// Create the data directory if it doesn't exist
const dataDir = path.dirname(DB_PATH);
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

// Initialize the database
const db = new Database(DB_PATH);

// Enable WAL mode for better concurrency
db.pragma('journal_mode = WAL');

// Create tables if they don't exist
function initializeDatabase() {
  // Users table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      profileCompleted BOOLEAN NOT NULL DEFAULT 0,
      addresses TEXT DEFAULT '[]',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Orders table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      orderNumber TEXT UNIQUE NOT NULL,
      items TEXT NOT NULL,
      total REAL NOT NULL,
      shippingAddress TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      tracking TEXT,
      estimatedDelivery DATETIME,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    )
  `).run();

  console.log('✅ Database initialized successfully');
}

// Initialize the database when this module is imported
initializeDatabase();

export function getDb() {
  return db;
}

// Close the database connection when the process is terminating
process.on('exit', () => {
  db.close();
  console.log('Database connection closed');
});

export default { getDb };
