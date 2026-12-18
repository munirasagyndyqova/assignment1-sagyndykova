function sendJson(res, status, body, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    ...extraHeaders,
  });
  res.end(JSON.stringify(body));
}
function sendError(res, status, message, details, extraHeaders = {}) {
  const error = { status, message };
  if (details) {
    error.details = details;
  }
  sendJson(res, status, { error }, extraHeaders);
}
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';

    req.on('data', (chunk) => {
      raw += chunk;
    });

    req.on('end', () => {
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        return reject(new Error('Invalid JSON'));
      }

      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
        return reject(new Error('Body must be a JSON object'));
      }

      resolve(parsed);
    });

    req.on('error', reject);
  });
}

module.exports = { sendJson, sendError, parseBody };