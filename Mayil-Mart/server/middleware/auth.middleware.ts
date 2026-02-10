import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/config';
import { findUserById } from '../models/user.model';

export interface AuthenticatedRequest extends Request {
  user?: any;
}

export const protect = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  console.log('[Auth Middleware PROTECT] Route: ', req.path, req.method);
  try {
    let token: string | undefined;

    // Get token from header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      console.log('[Auth Middleware] No token provided');
      return res.status(401).json({ success: false, message: 'Not authorized, no token' });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, JWT_SECRET) as { id: string };
      console.log('[Auth Middleware] Token decoded, user ID:', decoded.id);

      // Get user from the token
      const user = findUserById(parseInt(decoded.id));
      
      if (!user) {
        console.log('[Auth Middleware] User not found for ID:', decoded.id);
        console.log('[Auth Middleware] User lookup returned:', user);
        // Log all users in database for debugging
        const { getDb } = await import('../config/db.config');
        const db = getDb();
        const allUsers = db.prepare('SELECT id, email FROM users').all();
        console.log('[Auth Middleware] All users in database:', allUsers);
        return res.status(401).json({ success: false, message: 'User not found' });
      }
      
      req.user = user;
      console.log('[Auth Middleware] User authenticated:', user.email);
      next();
    } catch (error: any) {
      console.error('[Auth Middleware] Token verification failed:', error.message);
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  } catch (error: any) {
    console.error('[Auth Middleware] Unexpected error:', error.message);
    return res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// Role-based authorization
export const authorize = (...roles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `User role ${req.user?.role} is not authorized to access this route`
      });
    }
    next();
  };
};
