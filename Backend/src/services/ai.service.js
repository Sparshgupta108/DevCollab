const genAIPromise = import('@google/genai').then(({ GoogleGenAI }) => {
  const apiKey = process.env.GOOGLE_GEMINI_KEY?.trim();

  if (!apiKey) {
    throw new Error('GOOGLE_GEMINI_KEY is not configured.');
  }

  return new GoogleGenAI({ apiKey });
});

async function generateContent(code) {
  const apiKey = process.env.GOOGLE_GEMINI_KEY?.trim();
  if (!apiKey) {
    throw new Error('GOOGLE_GEMINI_KEY is not configured.');
  }

  const genAI = await genAIPromise;

  const prompt = `
You are a senior software engineer reviewing code for a developer.

Review the following code:
${code}

Return a concise, practical review with:
1. What the code does
2. Bugs or risks
3. Improvements
4. Improved code only when necessary

Use simple language and keep the review under 150 words.
`;

  const result = await genAI.models.generateContent({
    model: 'gemini-3.8-flash',
    contents: prompt
  });

  return result.text || 'Gemini returned an empty review. Please try again.';
}

module.exports = generateContent;
