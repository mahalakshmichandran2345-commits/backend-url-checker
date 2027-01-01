const express = require('express');
const protect = require('../middleware/authMiddleware');
const controller = require('../controllers/userController');
const router = express.Router();
router.get('/profile', protect, controller.profile);
module.exports = router;
