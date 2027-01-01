const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
const tokenFor = user => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, createdAt: user.createdAt });

exports.register = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;
  if (!name?.trim() || name.trim().length < 2) return res.status(400).json({ message: 'Name must contain at least 2 characters.' });
  if (!gmailPattern.test(email || '')) return res.status(400).json({ message: 'Use a valid Gmail address.' });
  if (!password || password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
  if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match.' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'An account with this email already exists.' });
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name: name.trim(), email: email.toLowerCase(), passwordHash });
  res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: email?.toLowerCase() }).select('+passwordHash');
  if (!user || !await bcrypt.compare(password || '', user.passwordHash)) return res.status(401).json({ message: 'Invalid email or password.' });
  res.json({ token: tokenFor(user), user: publicUser(user) });
};

exports.me = async (req, res) => res.json({ user: publicUser(req.user) });
