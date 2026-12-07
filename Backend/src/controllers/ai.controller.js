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
    // Keep full technical details in Render logs, but never expose secret values.
    console.error('Code review error:', error);

    const status = Number(error.status || error.statusCode || error.code);
    const message = String(error.message || '');

    if (/GOOGLE_GEMINI_KEY is not configured/i.test(message)) {
      return res.status(503).send('Gemini API key is missing. Add GOOGLE_GEMINI_KEY in Render Environment settings.');
    }

    if (status === 400 || status === 401 || status === 403 || /api key not valid|invalid api key|permission denied/i.test(message)) {
      return res.status(502).send('Gemini rejected the API key or request. Check that GOOGLE_GEMINI_KEY is valid and Gemini API access is enabled for its Google AI Studio project.');
    }

    if (status === 404 || /model.*not found|not supported for generatecontent/i.test(message)) {
      return res.status(502).send('The selected Gemini model is unavailable for this API key. Check the model access in Google AI Studio.');
    }

    if (status === 429 || /quota|rate limit|resource exhausted/i.test(message)) {
      return res.status(429).send('Gemini API quota or rate limit reached. Check API usage and billing in Google AI Studio.');
    }

    return res.status(502).send('Gemini request failed. Open Render > Events/Logs and check the Code review error entry for details.');
  }
};
