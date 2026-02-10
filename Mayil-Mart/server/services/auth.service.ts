import jwt from 'jsonwebtoken';
import { IUser, createUser, findUserByEmail } from '../models/user.model';
import { JWT_SECRET } from '../config/config';

// Interface for user without password
interface IUserWithoutPassword {
  id?: number;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
  profileCompleted: boolean;
  addresses: string;
  createdAt?: string;
  updatedAt?: string;
}

export const register = async (userData: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: IUserWithoutPassword; token: string }> => {
  try {
    console.log('Starting user registration for:', userData.email);
    
    // Input validation
    if (!userData.name || !userData.email || !userData.password) {
      throw new Error('Name, email, and password are required');
    }

    // Check if user already exists
    const existingUser = await findUserByEmail(userData.email);
    if (existingUser) {
      console.log('Registration failed: Email already in use', { email: userData.email });
      throw new Error('Email already in use');
    }

    console.log('Creating new user...');
    // Create new user
    const user = await createUser({
      name: userData.name.trim(),
      email: userData.email.toLowerCase().trim(),
      password: userData.password,
      role: 'user', // Default role
      profileCompleted: false,
      addresses: '[]',
    });

    console.log('User created successfully:', { userId: user.id });

    // Generate JWT token
    console.log('Generating JWT token...');
    if (!JWT_SECRET) {
      throw new Error('JWT_SECRET is not configured');
    }

    const token = jwt.sign(
      { id: user.id },
      JWT_SECRET as jwt.Secret,
      { expiresIn: '30d' } as jwt.SignOptions
    );

    // Remove password from output
    const { password, ...userObj } = user;

    console.log('User registration completed successfully');
    return { user: userObj, token };
  } catch (error) {
    console.error('Error in register service:', error);
    throw error; // Re-throw the error to be handled by the route
  }
};

export const login = async (email: string, password: string): Promise<{ user: IUserWithoutPassword; token: string }> => {
  try {
    console.log('Starting user login for:', email);
    
    // Check if user exists
    const user = await findUserByEmail(email);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Compare password
    const { comparePassword } = await import('../models/user.model');
    if (!(await comparePassword(password, user.password))) {
      throw new Error('Invalid email or password');
    }

    console.log('Login successful for:', email);

    // Generate JWT token with proper typing
    const token = jwt.sign(
      { id: user.id },
      JWT_SECRET as jwt.Secret,
      { expiresIn: '30d' } as jwt.SignOptions
    );

    // Remove password from output
    const { password: _, ...userObj } = user;

    console.log('Login token generated successfully');
    return { user: userObj, token };
  } catch (error) {
    console.error('Error in login service:', error);
    throw error;
  }
};

export const getMe = async (userId: string): Promise<IUserWithoutPassword | null> => {
  const { findUserById } = await import('../models/user.model');
  const user = await findUserById(parseInt(userId));
  if (user) {
    const { password, ...userObj } = user as any;

    // Ensure addresses are parsed as an array for clients
    try {
      if (userObj.addresses && !Array.isArray(userObj.addresses)) {
        userObj.addresses = JSON.parse(userObj.addresses);
      } else if (!userObj.addresses) {
        userObj.addresses = [];
      }
    } catch (err) {
      console.error('Failed to parse addresses for user in getMe:', err);
      userObj.addresses = [];
    }

    return userObj;
  }
  return null;
};

export const updateUserProfile = async (userId: string, updates: {
  phone?: string;
  addresses?: Array<{
    type: 'home' | 'work' | 'other';
    fullName: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    isDefault: boolean;
  }>;
}): Promise<IUserWithoutPassword | null> => {
  try {
    const { findUserById } = await import('../models/user.model');
    const db = (await import('../config/db.config')).getDb();
    
    const user = await findUserById(parseInt(userId));
    if (!user) {
      throw new Error('User not found');
    }

    const updateFields: any = {};
    if (updates.phone !== undefined) {
      updateFields.phone = updates.phone;
    }

    if (updates.addresses && updates.addresses.length > 0) {
      updateFields.addresses = JSON.stringify(updates.addresses);
      updateFields.profileCompleted = 1;
    }

    if (Object.keys(updateFields).length > 0) {
      const setClause = Object.keys(updateFields).map(key => `${key} = ?`).join(', ');
      const values = Object.values(updateFields);
      
      db.prepare(`UPDATE users SET ${setClause}, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`)
        .run(...values, parseInt(userId));
    }

    return await getMe(userId);
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};
