// api/chat.js — Vercel Serverless Proxy for CampusFest Growth Copilot
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GEMINI_API_KEY environment variable' });
  }

  const { contents, systemInstruction, generationConfig } = req.body || {};
  const bodyPayload = JSON.stringify({
    contents,
    systemInstruction,
    generationConfig: generationConfig || { temperature: 0.2, maxOutputTokens: 8192 }
  });

  // Try latest Flash models in order for maximum reliability
  const models = ['gemini-2.5-flash', 'gemini-3-flash-preview', 'gemini-2.0-flash'];
  let lastError = 'Gemini upstream error';

  for (const model of models) {
    try {
      const endpoint = https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent;
      const upstream = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: bodyPayload
      });

      const data = await upstream.json();
      if (!upstream.ok) {
        lastError = data?.error?.message || HTTP ${upstream.status} on ${model};
        continue;
      }

      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = parts
        .filter((p) => !p.thought && typeof p.text === 'string')
        .map((p) => p.text)
        .join('');

      if (text && text.trim()) {
        return res.status(200).json({ text, model });
      }
    } catch (err) {
      lastError = err.message || 'Proxy fetch failed';
    }
  }

  return res.status(502).json({ error: lastError });
}
