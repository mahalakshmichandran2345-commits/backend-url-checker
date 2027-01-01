const URLHistory = require('../models/URLHistory');
const { validateAndNormalizeUrl } = require('../utils/urlValidator');
const { checkUrl } = require('../services/safeBrowsingService');

exports.checkUrl = async (req, res) => {
  let normalized;
  try { normalized = validateAndNormalizeUrl(req.body.url); }
  catch (error) { return res.status(400).json({ message: error.message }); }
  const result = await checkUrl(normalized.normalizedUrl);
  const record = await URLHistory.create({
    userId: req.user._id,
    checkedUrl: normalized.normalizedUrl,
    domain: normalized.domain,
    securityStatus: result.status,
    threatTypes: result.threatTypes
  });
  res.json({ id: record._id, url: record.checkedUrl, domain: record.domain, status: result.status, threatTypes: result.threatTypes, apiMessage: result.apiMessage, checkedAt: record.createdAt });
};
