const URLHistory = require('../models/URLHistory');

exports.profile = async (req, res) => {
  const total = await URLHistory.countDocuments({ userId: req.user._id });
  res.json({ user: { id: req.user._id, name: req.user.name, email: req.user.email, createdAt: req.user.createdAt }, total });
};
