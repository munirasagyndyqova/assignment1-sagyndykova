const handlers = require('./handlers');
const { sendJson, sendError } = require('./utils');

const BASE_PATH = '/api/songs';

const INFO = {
  fullName: 'Munira Sagyndykova',
  group: 'SE-2536',
  variant: 7,
  resource: 'songs',
  endpoints: [
    'GET /',
    'GET /api/songs',
    'GET /api/songs/:id',
    'POST /api/songs',
    'PUT /api/songs/:id',
    'PATCH /api/songs/:id',
    'DELETE /api/songs/:id',
  ],
};

const COLLECTION_ROUTES = {
  GET: handlers.listSongs,
  POST: handlers.createSong,
};

const ITEM_ROUTES = {
  GET: handlers.getSong,
  PUT: handlers.replaceSong,
  PATCH: handlers.updateSong,
  DELETE: handlers.deleteSong,
};

function getInfo(req, res) {
  sendJson(res, 200, INFO);
}

function resolveRoute(pathname) {
  if (pathname === '/') {
    return { routes: { GET: getInfo }, params: {} };
  }

  if (pathname === BASE_PATH) {
    return { routes: COLLECTION_ROUTES, params: {} };
  }

  const prefix = `${BASE_PATH}/`;
  if (pathname.startsWith(prefix)) {
    const id = pathname.slice(prefix.length);
    if (id !== '' && !id.includes('/')) {
      return { routes: ITEM_ROUTES, params: { id } };
    }
  }

  return null;
}

async function route(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const match = resolveRoute(url.pathname);

  if (!match) {
    return sendError(res, 404, 'Route not found');
  }

  const handler = match.routes[req.method];
  if (!handler) {
    const allowed = Object.keys(match.routes).join(', ');
    return sendError(res, 405, 'Method not allowed', undefined, { Allow: allowed });
  }

  await handler(req, res, { url, ...match.params });
}

module.exports = { route };