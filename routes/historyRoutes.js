const express = require('express');
const protect = require('../middleware/authMiddleware');
const controller = require('../controllers/historyController');
const router = express.Router();
router.use(protect);
router.get('/', controller.getHistory);
router.delete('/:id', controller.deleteHistory);
module.exports = router;
