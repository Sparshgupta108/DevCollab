async function generateContent(code) {
  const apiKey = process.env.GROQ_API_KEY?.trim();

  if (!apiKey) {
    const error = new Error('GROQ_API_KEY is not configured. Add it in Render Environment settings.');
    error.status = 503;
    throw error;
  }

  const prompt = `
Review this code as a senior software engineer helping a developer.

Code:
${code}

Return a concise, practical review using these headings:
1. What the code does
2. Bugs or risks
3. Improvements
4. Improved code (only if necessary)

Use simple language. Be specific. Keep the review under 180 words.
`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'openai/gpt-oss-20b',
      messages: [
        { role: 'system', content: 'You are DevCollab, a helpful and precise code reviewer.' },
        { role: 'user', content: prompt }
      ]
    })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = data.error?.message || `Groq API request failed with status ${response.status}.`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  const review = data.choices?.[0]?.message?.content?.trim();
  if (!review) {
    throw new Error('Groq returned an empty review. Please try again.');
  }

  return review;
}

module.exports = generateContent;
