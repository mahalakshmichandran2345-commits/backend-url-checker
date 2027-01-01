const axios = require('axios');

const threatMap = {
  MALWARE: 'Malware',
  SOCIAL_ENGINEERING: 'Social Engineering',
  UNWANTED_SOFTWARE: 'Unwanted Software',
  POTENTIALLY_HARMFUL_APPLICATION: 'Potentially Harmful Application'
};

async function checkUrl(url) {
  const apiKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY;
  if (!apiKey || apiKey.includes('YOUR_')) return { status: 'unknown', threatTypes: [], apiMessage: 'Google Safe Browsing is not configured.' };
  try {
    const response = await axios.post(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`,
      {
        client: { clientId: 'smart-url-checker', clientVersion: '1.0.0' },
        threatInfo: {
          threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
          platformTypes: ['ANY_PLATFORM'],
          threatEntryTypes: ['URL'],
          threatEntries: [{ url }]
        }
      },
      { timeout: 8000 }
    );
    const matches = response.data?.matches || [];
    if (!matches.length) return { status: 'safe', threatTypes: [], apiMessage: 'No known threats detected by Google Safe Browsing.' };
    return {
      status: 'unsafe',
      threatTypes: [...new Set(matches.map(match => threatMap[match.threatType] || match.threatType))],
      apiMessage: 'Known threat information was detected.'
    };
  } catch (error) {
    if (error.code === 'ECONNABORTED') return { status: 'unknown', threatTypes: [], apiMessage: 'The verification request timed out.' };
    return { status: 'unknown', threatTypes: [], apiMessage: 'Google Safe Browsing could not verify this URL.' };
  }
}

module.exports = { checkUrl };
