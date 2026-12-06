const genAIPromise = import('@google/genai').then(({ GoogleGenAI }) => {
  const apiKey = process.env.GOOGLE_GEMINI_KEY;

  if (!apiKey) {
    throw new Error('GOOGLE_GEMINI_KEY is not configured.');
  }

  return new GoogleGenAI({ apiKey });
});

async function generateContent(code) {
  if (!process.env.GOOGLE_GEMINI_KEY) {
    throw new Error('GOOGLE_GEMINI_KEY is not configured.');
  }

  const genAI = await genAIPromise;

  const prompt = `
You are a senior software engineer.

Review this code:
${code}

Give a SHORT code review in this format:
1. What the code does
2. Issues (if any)
3. Suggestions
4. Improved code (only if needed)

Use simple language. Keep the entire review under 150 words.
Avoid unnecessary explanations.
`;

  const result = await genAI.models.generateContent({
    model: 'gemini-3.8-flash',
    contents: prompt
  });

  return result.text;
}

module.exports = generateContent;
