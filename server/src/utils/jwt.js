const jwt = require('jsonwebtoken');

function requireJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('Missing JWT_SECRET in server/.env');
  }
  return secret;
}

function signToken(payload) {
  const secret = requireJwtSecret();
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

function verifyToken(token) {
  const secret = requireJwtSecret();
  return jwt.verify(token, secret);
}

module.exports = { signToken, verifyToken };

