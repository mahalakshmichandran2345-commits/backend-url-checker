const express = require('express');
const protect = require('../middleware/authMiddleware');
const controller = require('../controllers/urlController');
const router = express.Router();
router.use(protect);
router.post('/check', controller.checkUrl);
module.exports = router;
