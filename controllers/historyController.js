const URLHistory = require('../models/URLHistory');

exports.getHistory = async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 50);
  const filter = { userId: req.user._id };
  if (['safe', 'unsafe', 'unknown'].includes(req.query.status)) filter.securityStatus = req.query.status;
  if (req.query.search) filter.checkedUrl = { $regex: req.query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  const [items, total] = await Promise.all([
    URLHistory.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    URLHistory.countDocuments(filter)
  ]);
  res.json({ items, total, page, pages: Math.ceil(total / limit) });
};

exports.deleteHistory = async (req, res) => {
  const deleted = await URLHistory.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!deleted) return res.status(404).json({ message: 'History record not found.' });
  res.json({ message: 'History record deleted.' });
};
