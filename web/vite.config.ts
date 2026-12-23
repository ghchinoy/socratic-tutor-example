import { defineConfig, type Plugin } from 'vite';

function loopbackBootstrapDevPlugin(): Plugin {
  return {
    name: 'loopback-bootstrap-redirect',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if ((req.method === 'GET' || req.method === 'HEAD') && req.url) {
          const parsed = new URL(req.url, 'http://127.0.0.1');
          if (parsed.pathname === '/' && parsed.searchParams.has('bootstrap')) {
            const token = parsed.searchParams.get('bootstrap') ?? '';
            res.statusCode = 302;
            res.setHeader('Cache-Control', 'no-store');
            res.setHeader('Referrer-Policy', 'no-referrer');
            res.setHeader('Location', `/api/bootstrap?bootstrap=${encodeURIComponent(token)}`);
            res.end();
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [loopbackBootstrapDevPlugin()],
  resolve: {
    dedupe: ['lit'],
  },
  build: {
    outDir: '../tutor/webdist',
    emptyOutDir: true,
  },
  server: {
    port: 5175,
    proxy: {
      '/api': { target: 'http://127.0.0.1:8095' },
      '/ws': { target: 'ws://127.0.0.1:8095', ws: true },
    },
  },
});
