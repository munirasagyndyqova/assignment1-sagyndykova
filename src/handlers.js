const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateSong } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

async function readJsonBody(req, res) {
  try {
    return await parseBody(req);
  } catch (err) {
    sendError(res, 400, err.message);
    return null;
  }
}

async function listSongs(req, res, { url }) {
  let songs = await readAll();

  const artist = url.searchParams.get('artist');
  if (artist !== null) {
    songs = songs.filter((song) => song.artist.toLowerCase() === artist.toLowerCase());
  }

  sendJson(res, 200, { count: songs.length, data: songs });
}

async function getSong(req, res, { id }) {
  const songs = await readAll();
  const song = songs.find((item) => item.id === id);

  if (!song) {
    return sendError(res, 404, 'Song not found');
  }
  sendJson(res, 200, { data: song });
}

async function createSong(req, res) {
  const body = await readJsonBody(req, res);
  if (!body) return;

  const { errors, data } = validateSong(body);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const now = new Date().toISOString();
  const song = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  const songs = await readAll();
  songs.push(song);
  await writeAll(songs);

  sendJson(res, 201, { data: song }, { Location: `/api/songs/${song.id}` });
}

async function replaceSong(req, res, { id }) {
  const songs = await readAll();
  const index = songs.findIndex((item) => item.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Song not found');
  }

  const body = await readJsonBody(req, res);
  if (!body) return;

  const { errors, data } = validateSong(body);
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  const old = songs[index];
  songs[index] = {
    id: old.id,
    ...data,
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(songs);

  sendJson(res, 200, { data: songs[index] });
}

async function updateSong(req, res, { id }) {
  const songs = await readAll();
  const index = songs.findIndex((item) => item.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Song not found');
  }

  const body = await readJsonBody(req, res);
  if (!body) return;

  const { errors, data } = validateSong(body, { partial: true });
  if (errors.length > 0) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  songs[index] = {
    ...songs[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(songs);

  sendJson(res, 200, { data: songs[index] });
}

async function deleteSong(req, res, { id }) {
  const songs = await readAll();
  const index = songs.findIndex((item) => item.id === id);
  if (index === -1) {
    return sendError(res, 404, 'Song not found');
  }

  songs.splice(index, 1);
  await writeAll(songs);

  res.writeHead(204, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end();
}

module.exports = {
  listSongs,
  getSong,
  createSong,
  replaceSong,
  updateSong,
  deleteSong,
};