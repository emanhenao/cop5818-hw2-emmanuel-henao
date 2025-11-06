const { URL } = require('url');

function toHostname(url) {
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

module.exports = { toHostname };
