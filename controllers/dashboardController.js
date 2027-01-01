const URLHistory = require('../models/URLHistory');

exports.stats = async (req, res) => {
  const [total, safe, unsafe, unknown, recent] = await Promise.all([
    URLHistory.countDocuments({ userId: req.user._id }),
    URLHistory.countDocuments({ userId: req.user._id, securityStatus: 'safe' }),
    URLHistory.countDocuments({ userId: req.user._id, securityStatus: 'unsafe' }),
    URLHistory.countDocuments({ userId: req.user._id, securityStatus: 'unknown' }),
    URLHistory.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(5)
  ]);
  res.json({ total, safe, unsafe, unknown, recent });
};
