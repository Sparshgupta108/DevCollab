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
    console.error('Code review error:', {
      name: error.name,
      status: error.status,
      message: error.message
    });

    if (error.status === 503) {
      return res.status(503).send('Groq API key is missing. Add GROQ_API_KEY in Render Environment settings.');
    }

    if (error.status === 401 || error.status === 403) {
      return res.status(502).send('Groq rejected the API key. Check the GROQ_API_KEY value in Render Environment settings.');
    }

    if (error.status === 429) {
      return res.status(429).send('Groq rate limit reached. Wait a little and try again.');
    }

    if (error.status === 400) {
      return res.status(502).send('Groq rejected the request. Check the model availability and request details in Render Logs.');
    }

    return res.status(502).send('Groq request failed. Check the latest Code review error in Render Logs.');
  }
};
