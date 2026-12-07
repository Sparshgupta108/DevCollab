const aiService = require('../services/ai.service');

module.exports.getReview = async (req, res) => {
  try {
    const code = req.body?.code;

    if (typeof code !== 'string' || !code.trim()) {
      return res.status(400).send('Code is required');
    }

    const response = await aiService(code);
    return res.send(response);
  } catch (error) {
    // Full details remain in Render logs. Do not log or return the API key.
    console.error('Code review error:', {
      name: error.name,
      status: error.status,
      code: error.code,
      message: error.message,
      details: error.errorDetails || error.details
    });

    const raw = String(error.message || '');
    const combined = raw.toLowerCase();
    const status = Number(error.status || error.statusCode || error.code);

    if (/google_gemini_key is not configured/i.test(raw)) {
      return res.status(503).send('Gemini API key is missing. Add GOOGLE_GEMINI_KEY in Render Environment settings.');
    }

    if (/api key not valid|api_key_invalid|access_token_type_unsupported|unauthenticated/i.test(combined)) {
      return res.status(502).send('Google rejected this API key. Create or copy a Gemini API key from Google AI Studio, then update GOOGLE_GEMINI_KEY in Render. Paste the raw key without quotes or spaces.');
    }

    if (/api_key_service_blocked|requests to this api.*blocked|permission_denied|project has been denied access/i.test(combined) || status === 403) {
      return res.status(502).send('This key or Google Cloud project is not permitted to call Gemini. In Google Cloud Credentials, restrict the key to Gemini API (generativelanguage.googleapis.com). Remove website/referrer restrictions because the request comes from Render.');
    }

    if (/model.*not found|not supported for generatecontent/i.test(combined) || status === 404) {
      return res.status(502).send('Gemini model is unavailable for this request. Check model access for this Google AI Studio project.');
    }

    if (/quota|rate limit|resource exhausted/i.test(combined) || status === 429) {
      return res.status(429).send('Gemini API quota or rate limit reached. Check API usage and limits in Google AI Studio.');
    }

    return res.status(502).send('Gemini request failed. Open Render > Logs and inspect the latest "Code review error" entry.');
  }
};
