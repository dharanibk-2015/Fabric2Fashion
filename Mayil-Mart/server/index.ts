import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { getDb } from "./config/db.config";
import authRoutes from "./routes/auth.routes";
import { PORT, JWT_SECRET } from "./config/config";
import cors from "cors";
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';

// Load environment variables
dotenv.config();

// Define __dirname for ES modules
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

// First, set up Vite middleware BEFORE everything else (but we'll do it async later)
// For now, just set up the basic middleware

// Initialize SQLite database
getDb();
console.log('SQLite database initialized');

// Configure CORS with proper origin handling
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:3001',
  'http://127.0.0.1:3001',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  'http://localhost:5001',
  'http://127.0.0.1:5001'
];

const corsOptions = {
  origin: function (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('Request from origin:', origin);
      callback(null, true);
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  preflightContinue: false,
  optionsSuccessStatus: 204
};

// Apply CORS with the above options
app.use(cors(corsOptions));

// Add CSP headers - fully permissive in development
app.use((req, res, next) => {
  // Development mode: Allow everything
  if (process.env.NODE_ENV !== 'production') {
    res.setHeader(
      'Content-Security-Policy',
      "default-src *; script-src * 'unsafe-inline' 'unsafe-eval'; style-src * 'unsafe-inline'; img-src * data:; font-src * data:; connect-src * ws: wss:; media-src *; frame-ancestors *;"
    );
  } else {
    // Production mode: More restrictive
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self' https:; media-src 'self';"
    );
  }
  next();
});

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount auth routes
app.use('/api', authRoutes);

export function log(message: string, source = "express") {
  const formattedTime = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  console.log(`${formattedTime} [${source}] ${message}`);
}

(async () => {
  // SQLite is already initialized above
  console.log('[Server] Database initialized');

  // Register routes AFTER Vite
  try {
    console.log('[Server] Registering routes...');
    await registerRoutes(httpServer, app);
    console.log('[Server] Routes registered successfully');
  } catch (routeError: any) {
    console.error('[Server] Error registering routes:', routeError?.message);
    console.error('[Server] Stack:', routeError?.stack);
    // Continue anyway
  }

  // Serve static files as fallback
  console.log('[Server] Setting up static file serving...');
  const clientPublicPath = path.resolve(__dirname, "..", "client", "public");
  
  // Serve public assets
  app.use(express.static(clientPublicPath));
  
  // Fallback to index.html for SPA routes
  app.use("*", (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/.well-known')) {
      return next();
    }
    
    const indexPath = path.join(clientPublicPath, "index.html");
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(404).send("Not found");
    }
  });

  // Only add logging AFTER everything else is set up
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });

  app.use((req, res, next) => {
    const start = Date.now();
    const path = req.path;
    let capturedJsonResponse: Record<string, any> | undefined = undefined;

    const originalResJson = res.json;
    res.json = function (bodyJson, ...args) {
      capturedJsonResponse = bodyJson;
      return originalResJson.apply(res, [bodyJson, ...args]);
    };

    res.on("finish", () => {
      const duration = Date.now() - start;
      if (path.startsWith("/api")) {
        let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
        if (capturedJsonResponse) {
          logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
        }
        log(logLine);
      }
    });

    next();
  });

  // Add final error handler
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    console.error('[Server] App error:', message);
    res.status(status).json({ message });
  });

  // ALWAYS serve the app on the port specified in the environment variable PORT
  const port = parseInt(process.env.PORT || "5000", 10);
  
  console.log('[Server] Starting HTTP server...');
  // Start the server
  httpServer.listen(
    port,
    "127.0.0.1",
    () => {
      log(`Server is running on http://127.0.0.1:${port}`);
      console.log('[Server] ✅ Server started successfully');
    }
  );

  // Handle any uncaught errors
  process.on('uncaughtException', (err: any) => {
    console.error('[Server] Uncaught exception:', err?.message);
    console.error('[Server] Stack:', err?.stack);
  });

  process.on('unhandledRejection', (reason: any) => {
    console.error('[Server] Unhandled rejection:', reason?.message || reason);
    if (reason?.stack) {
      console.error('[Server] Stack:', reason.stack);
    }
  });
})().catch((err) => {
  console.error('[Server] Fatal error in startup:', err?.message);
  console.error('[Server] Stack:', err?.stack);
  process.exit(1);
});
