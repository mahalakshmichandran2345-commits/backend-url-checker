function validateAndNormalizeUrl(value) {
  if (typeof value !== 'string' || value.trim().length > 2048) throw new Error('Enter a valid HTTP or HTTPS URL.');
  let parsed;
  try { parsed = new URL(value.trim()); } catch { throw new Error('Enter a valid HTTP or HTTPS URL.'); }
  if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname) throw new Error('Only HTTP and HTTPS URLs are supported.');
  if (parsed.username || parsed.password) throw new Error('URLs containing credentials are not supported.');
  parsed.hash = '';
  return { normalizedUrl: parsed.toString(), domain: parsed.hostname.toLowerCase() };
}

module.exports = { validateAndNormalizeUrl };
