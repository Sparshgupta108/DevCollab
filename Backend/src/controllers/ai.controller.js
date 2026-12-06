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
    console.error('Code review error:', error);
    return res.status(500).send('Unable to generate code review right now.');
  }
};
