import { type Express } from "express";
import { createServer as createViteServer } from "vite";
import { type Server } from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function setupVite(server: Server, app: Express) {
  console.log('[Vite] Starting Vite setup...');

  let vite: any = null;
  
  try {
    const rootDir = path.resolve(__dirname, "..");
    const clientRoot = path.resolve(rootDir, "client");
    
    console.log('[Vite] Root directory:', rootDir);
    console.log('[Vite] Client root:', clientRoot);

    // Create a simple Vite config object directly instead of loading from file
    console.log('[Vite] Creating Vite server with inline config...');
    
    // Import tailwindcss plugin
    const { default: tailwindcss } = await import('@tailwindcss/vite');
    const { default: react } = await import('@vitejs/plugin-react');
    
    const viteConfig = {
      root: clientRoot,
      plugins: [
        react(),
        tailwindcss(),
      ],
      resolve: {
        alias: {
          '@': path.resolve(clientRoot, 'src'),
          '@shared': path.resolve(rootDir, 'shared'),
          '@assets': path.resolve(rootDir, 'attached_assets'),
        },
      },
      server: {
        middlewareMode: true,
        hmr: { 
          protocol: 'ws',
          host: '127.0.0.1',
          port: 5001,
          path: '/vite-hmr'
        },
        allowedHosts: true,
      },
      appType: 'custom',
      logLevel: 'warn' as const,
    };

    // Create the Vite server with a timeout
    const viteServerPromise = createViteServer(viteConfig);

    // Set a timeout for Vite server creation
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Vite server creation timed out after 20s')), 20000)
    );

    vite = await Promise.race([viteServerPromise, timeoutPromise]);
    
    console.log('[Vite] Vite server created successfully');

    console.log('[Vite] Applying Vite middlewares...');
    app.use(vite.middlewares);

    // Add catch-all for .well-known and other special paths
    app.all('/.well-known/*', (req, res) => {
      console.log('[Vite] Request to .well-known:', req.path);
      res.status(404).json({ error: 'Not Found' });
    });

    console.log('[Vite] Setting up Vite HTML handler...');
    app.use("*", async (req, res, next) => {
      // Skip API routes
      if (req.path.startsWith('/api') || req.path.startsWith('/.well-known')) {
        return next();
      }

      // Skip asset requests (images, fonts, etc)
      if (/\.(js|css|json|png|jpg|jpeg|gif|svg|woff|woff2|ttf|eot|ico)$/i.test(req.path)) {
        return next();
      }

      try {
        const clientTemplate = path.resolve(clientRoot, "index.html");
        if (!fs.existsSync(clientTemplate)) {
          console.error('[Vite] HTML template not found:', clientTemplate);
          return res.status(404).send('index.html not found');
        }

        let template = await fs.promises.readFile(clientTemplate, "utf-8");
        
        // Transform the HTML with Vite
        const page = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(page);
      } catch (e: any) {
        console.error('[Vite] HTML render error:', e?.message);
        console.error('[Vite] Path:', req.path);
        res.status(500).send('Error rendering HTML');
      }
    });

    console.log('[Vite] ✅ Vite dev server setup complete!');
    return true;
  } catch (error: any) {
    console.error('[Vite] Failed to setup Vite:', error?.message);
    console.error('[Vite] Error type:', error?.constructor?.name);
    if (error?.stack) {
      console.error('[Vite] Stack:', error.stack);
    }
    throw error;
  }
}
