const express = require('express');
const rateLimit = require('express-rate-limit');
const protect = require('../middleware/authMiddleware');
const auth = require('../controllers/authController');
const router = express.Router();
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, message: { message: 'Too many attempts. Try again later.' } });

router.post('/register', authLimiter, auth.register);
router.post('/login', authLimiter, auth.login);
router.get('/me', protect, auth.me);
module.exports = router;
