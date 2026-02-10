import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import authRoutes from "./routes/auth.routes";
import orderRoutes from "./routes/order.routes";
import { setupVite } from "./vite";
import { getDb } from "./config/db.config";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register API routes BEFORE Vite middleware
  // This ensures API routes are matched before the catch-all Vite handler
  
  // Logging middleware for all requests
  app.use((req, res, next) => {
    console.log(`[Routes] Incoming request: ${req.method} ${req.path}`);
    next();
  });
  
  // Test endpoint to verify API is working
  app.get("/api/test", (req, res) => {
    console.log('[Routes] /api/test endpoint hit');
    res.json({ success: true, message: "API is working" });
  });

  // Debug endpoint to check users in database
  app.get("/api/debug/users", (req, res) => {
    console.log('[Routes] /api/debug/users endpoint hit');
    const db = getDb();
    const users = db.prepare('SELECT id, name, email FROM users').all();
    console.log('[Routes] Found users:', users);
    res.json({ success: true, users: users });
  });

  // Register auth routes
  app.use("/api", authRoutes);

  // Register order routes
  app.use("/api", orderRoutes);

  // Set up Vite middleware AFTER application routes
  // This way Vite only handles frontend requests, not API requests
  try {
    await setupVite(httpServer, app);
    console.log('[Routes] Vite middleware setup complete');
  } catch (viteError: any) {
    console.error('[Routes] Vite setup failed:', viteError?.message);
    throw viteError;
  }

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  return httpServer;
}
