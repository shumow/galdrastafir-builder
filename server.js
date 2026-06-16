#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Minimal zero-dependency static file server for the Galdrastafur Builder.
// Usage: node server.js [port]   (default port 5173)

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'web');
const PORT = Number(process.argv[2]) || process.env.PORT || 5173;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  // Strip query string and normalise; default to index.html.
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';

  // `/data/...` is served from the repo root so the app can read the grammar
  // document; everything else is served from web/.
  const isData = urlPath === '/data' || urlPath.startsWith('/data/');
  const base = isData ? __dirname : ROOT;

  // Resolve and guard against path traversal outside the chosen base.
  const filePath = path.join(base, urlPath);
  if (!filePath.startsWith(base)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Galdrastafur Builder running at http://localhost:${PORT}`);
});
