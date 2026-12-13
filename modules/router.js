import { getAll, getById, create } from './storage.js';
import { validateItem } from './validator.js';
import { sendJson, sendError, readJsonBody } from './http-utils.js';
import { serveStatic, sendNotFoundPage } from './static.js';

const STATIC_FILES = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/style.css': 'style.css',
  '/app.js': 'app.js',
};

async function listItems(res, searchParams) {
  const items = await getAll();
  const category = searchParams.get('category');

  if (category) {
    const filtered = items.filter(
      (item) => item.category.toLowerCase() === category.trim().toLowerCase()
    );
    return sendJson(res, 200, filtered);
  }

  sendJson(res, 200, items);
}

async function getOneItem(res, id) {
  const item = await getById(id);
  if (!item) {
    return sendError(res, 404, `Item with id ${id} not found`);
  }
  sendJson(res, 200, item);
}

async function createItem(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendError(res, 400, 'Request body must be valid JSON');
  }

  const { errors, item } = validateItem(body);
  if (errors.length > 0) {
    return sendError(res, 400, errors.join('; '));
  }

  const saved = await create(item);
  sendJson(res, 201, saved);
}

export async function handleRequest(req, res) {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost');
  const method = req.method;

  if (method === 'GET' && STATIC_FILES[pathname]) {
    return serveStatic(res, STATIC_FILES[pathname]);
  }

  if (pathname === '/api/items') {
    if (method === 'GET') return listItems(res, searchParams);
    if (method === 'POST') return createItem(req, res);
    return sendError(res, 405, `Method ${method} is not allowed on ${pathname}`, {
      Allow: 'GET, POST',
    });
  }

  const match = pathname.match(/^\/api\/items\/([^/]+)$/);
  if (match) {
    const id = match[1];
    if (method === 'GET') return getOneItem(res, id);
    return sendError(res, 405, `Method ${method} is not allowed on ${pathname}`, {
      Allow: 'GET',
    });
  }

  if (pathname.startsWith('/api')) {
    return sendError(res, 404, `Route ${method} ${pathname} not found`);
  }
  sendNotFoundPage(res);
}