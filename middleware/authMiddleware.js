const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function protect(req, res, next) {
  const token = req.headers.authorization?.startsWith('Bearer ') && req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Authentication required.' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user) return res.status(401).json({ message: 'Invalid authentication session.' });
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired authentication session.' });
  }
}

module.exports = protect;
