import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';
export const NODE_ENV = process.env.NODE_ENV || 'development';

// SQLite database path
export const DB_PATH = path.join(process.cwd(), 'data', 'mayilmart.db');

// Create data directory if it doesn't exist
import { existsSync, mkdirSync } from 'fs';
const dataDir = path.dirname(DB_PATH);
if (!existsSync(dataDir)) {
  mkdirSync(dataDir, { recursive: true });
}

// No required environment variables for development with SQLite
if (NODE_ENV === 'production') {
  const requiredEnvVars = ['JWT_SECRET'];
  
  requiredEnvVars.forEach((envVar) => {
    if (!process.env[envVar]) {
      console.error(`Error: Missing required environment variable: ${envVar}`);
      process.exit(1);
    }
  });
}
