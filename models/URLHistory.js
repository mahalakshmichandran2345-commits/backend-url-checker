const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  checkedUrl: { type: String, required: true },
  domain: { type: String, required: true },
  securityStatus: { type: String, enum: ['safe', 'unsafe', 'unknown'], required: true, index: true },
  threatTypes: [{ type: String }]
}, { timestamps: true });

historySchema.index({ userId: 1, createdAt: -1 });
module.exports = mongoose.model('URLHistory', historySchema);
