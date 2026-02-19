const express = require('express');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const { signToken } = require('../utils/jwt');
const { authRequired } = require('../middleware/auth');

const router = express.Router();

function sanitizeUser(u) {
  return { id: u._id.toString(), name: u.name, email: u.email };
}

router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'name, email, and password are required' });
  }
  if (String(password).length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();

  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    return res.status(409).json({ message: 'Email already in use' });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const user = await User.create({ name: String(name).trim(), email: normalizedEmail, passwordHash });

  const token = signToken({ sub: user._id.toString() });
  return res.status(201).json({ token, user: sanitizeUser(user) });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const ok = await bcrypt.compare(String(password), user.passwordHash);
  if (!ok) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signToken({ sub: user._id.toString() });
  return res.json({ token, user: sanitizeUser(user) });
});

router.get('/me', authRequired, async (req, res) => {
  const userId = req.user?.sub;
  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: 'User not found' });
  return res.json({ user: sanitizeUser(user) });
});

module.exports = router;

