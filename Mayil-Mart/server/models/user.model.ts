import { getDb } from '../config/db.config';
import bcrypt from 'bcryptjs';

// Address interface
export interface IAddress {
  type: 'home' | 'work' | 'other';
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

// Interface for User
export interface IUser {
  id?: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
  role: 'user' | 'admin';
  profileCompleted: boolean;
  addresses: string; // JSON string of IAddress[]
  createdAt?: string;
  updatedAt?: string;
}

const db = getDb();

// Create users table if it doesn't exist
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

export const createUser = async (userData: Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<IUser> => {
  console.log('[User Model] Creating user:', userData.email);
  const { name, email, password, phone = '', role = 'user', profileCompleted = false, addresses = '[]' } = userData;
  
  // Hash the password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const stmt = db.prepare(`
    INSERT INTO users (name, email, password, phone, role, profileCompleted, addresses)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(name, email, hashedPassword, phone, role, profileCompleted ? 1 : 0, addresses);
  console.log('[User Model] Insert result:', { lastInsertRowid: result.lastInsertRowid, changes: result.changes });
  
  // Get the inserted user
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid) as IUser;
  console.log('[User Model] Created user:', { id: user?.id, email: user?.email });
  
  return user;
};

export const findUserByEmail = (email: string): IUser | null => {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email) as IUser || null;
};

export const findUserById = (id: number): IUser | null => {
  console.log('[User Model] Finding user by ID:', id);
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id) as IUser || null;
  console.log('[User Model] User found:', user ? `${user.email} (ID: ${user.id})` : 'null');
  return user;
};

export const comparePassword = async (candidatePassword: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(candidatePassword, hashedPassword);
};
