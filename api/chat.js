const MAX_MESSAGES = 24;
const MAX_CONTENT_LENGTH = 12000;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "Clé API non configurée (OPENAI_API_KEY sur Vercel)" });
  }

  const body = req.body || {};
  const { messages } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "messages requis (tableau non vide)" });
  }

  if (messages.length > MAX_MESSAGES) {
    return res.status(400).json({ error: "Trop de messages dans la requête" });
  }

  for (const m of messages) {
    if (!m || typeof m.content !== "string" || m.content.length > MAX_CONTENT_LENGTH) {
      return res.status(400).json({ error: "Format de message invalide" });
    }
    if (m.role !== "user" && m.role !== "assistant" && m.role !== "system") {
      return res.status(400).json({ error: "Rôle de message invalide" });
    }
  }

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages,
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    const data = await openaiRes.json();

    if (!openaiRes.ok) {
      const msg = data.error?.message || "Erreur OpenAI";
      return res.status(openaiRes.status >= 500 ? 502 : 400).json({ error: msg });
    }

    const content = data.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ error: "Réponse OpenAI inattendue" });
    }

    return res.status(200).json({ content });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "Impossible de joindre OpenAI" });
  }
};
