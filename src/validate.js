const FIELDS = ['title', 'artist', 'genre', 'durationSec'];

function checkField(field, value) {
  if (field === 'durationSec') {
    if (!Number.isInteger(value) || value <= 0) {
      return 'durationSec must be a positive integer';
    }
    return null;
  }

  if (typeof value !== 'string' || value.trim() === '') {
    return `${field} must be a non-empty string`;
  }
  return null;
}

function validateSong(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  for (const field of FIELDS) {
    const value = body[field];

    if (value === undefined) {
      if (!partial) {
        errors.push(`${field} is required`);
      }
      continue;
    }

    const problem = checkField(field, value);
    if (problem) {
      errors.push(problem);
    } else {
      data[field] = typeof value === 'string' ? value.trim() : value;
    }
  }

  if (partial && Object.keys(body).filter((key) => FIELDS.includes(key)).length === 0) {
    errors.push('at least one of the fields must be sent: ' + FIELDS.join(', '));
  }

  return { errors, data };
}

module.exports = { validateSong };