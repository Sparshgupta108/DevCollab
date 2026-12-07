const express = require('express');
const cors = require('cors');
const path = require('path');
const aiRoutes = require('./routes/ai.routes');

const app = express();
const frontendDist = path.resolve(__dirname, '../../Frontend/dist');

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'DevCollab API',
    geminiKeyConfigured: Boolean(process.env.GOOGLE_GEMINI_KEY)
  });
});

app.use('/ai', aiRoutes);

// Serve the built React app from the same Render service.
app.use(express.static(frontendDist));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendDist, 'index.html'));
});

module.exports = app;
