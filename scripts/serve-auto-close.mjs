import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 4175);
const HOST = '127.0.0.1';

// Wait briefly after the last tab closes so F5/refresh does not kill the server,
// while actually closing the page terminates the Node process within 3 seconds.
const SHUTDOWN_GRACE_MS = 3000;
// If no browser tab ever connects after launch, auto-exit to avoid orphan processes.
const INITIAL_CONNECT_TIMEOUT_MS = 20000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
};

const KEEPALIVE_SNIPPET = `<script>
(function () {
  var es = new EventSource('/__keepalive');
  function closeStream() {
    try { es.close(); } catch (e) {}
  }
  window.addEventListener('pagehide', closeStream);
  window.addEventListener('beforeunload', closeStream);
})();
</script>`;

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  console.error('dist/index.html not found. Run "npm.cmd run build" first.');
  process.exit(1);
}

let activeClients = 0;
let hasEverConnected = false;
let shutdownTimer = null;

function cancelShutdown() {
  if (shutdownTimer) {
    clearTimeout(shutdownTimer);
    shutdownTimer = null;
  }
}

function scheduleShutdown(delayMs, reason) {
  cancelShutdown();
  shutdownTimer = setTimeout(() => {
    if (activeClients === 0) {
      console.log(`[auto-close] ${reason} — shutting down server.`);
      server.close(() => process.exit(0));
      // Force exit if keep-alive HTTP sockets linger
      setTimeout(() => process.exit(0), 500).unref();
    }
  }, delayMs);
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/__keepalive') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    res.write(': connected\n\n');

    activeClients += 1;
    hasEverConnected = true;
    cancelShutdown();

    const ping = setInterval(() => {
      if (!res.writableEnded) {
        res.write(': ping\n\n');
      }
    }, 15000);

    const onDisconnect = () => {
      clearInterval(ping);
      activeClients = Math.max(0, activeClients - 1);
      if (activeClients === 0) {
        scheduleShutdown(SHUTDOWN_GRACE_MS, 'All browser tabs closed');
      }
    };

    req.on('close', onDisconnect);
    return;
  }

  let relPath = decodeURIComponent(urlPath === '/' ? '/index.html' : urlPath);
  if (relPath.startsWith('/')) relPath = relPath.slice(1);
  let filePath = path.resolve(DIST_DIR, relPath);

  // Prevent directory traversal outside dist/
  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  if (filePath === path.join(DIST_DIR, 'index.html')) {
    fs.readFile(filePath, 'utf-8', (err, html) => {
      if (err) {
        res.writeHead(500);
        res.end('Failed to read index.html');
        return;
      }
      const injected = html.includes('</body>')
        ? html.replace('</body>', `${KEEPALIVE_SNIPPET}\n</body>`)
        : `${html}\n${KEEPALIVE_SNIPPET}`;
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache',
      });
      res.end(injected);
    });
    return;
  }

  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    console.log(`[auto-close] Port ${PORT} is already active; reusing existing server.`);
    process.exit(0);
  }
  console.error(err);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Calculus Survival Kit ready at http://localhost:${PORT}`);
  console.log('Auto-close enabled: closing all browser tabs will terminate this server automatically.');
  scheduleShutdown(INITIAL_CONNECT_TIMEOUT_MS, 'No browser tab connected after startup');
});

process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
