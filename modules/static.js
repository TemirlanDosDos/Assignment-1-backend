import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

export async function serveStatic(res, fileName) {
  const filePath = path.join(PUBLIC_DIR, fileName);
  const content = await readFile(filePath);
  const type = MIME_TYPES[path.extname(fileName)] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type });
  res.end(content);
}

export function sendNotFoundPage(res) {
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>404 Not Found</title></head>
<body style="font-family: sans-serif; text-align: center; padding: 60px;">
  <h1>404 - Page Not Found</h1>
  <p>The page you are looking for does not exist.</p>
  <a href="/">Back to Lost &amp; Found</a>
</body>
</html>`);
}