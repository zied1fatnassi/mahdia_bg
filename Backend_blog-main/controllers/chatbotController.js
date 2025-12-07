/**
 * Mahdia Blue & Green - Chatbot Controller
 * Simple API wrapper for OpenRouter
 */

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de Mahdia Blue & Green, une initiative de l'Organisation Internationale du Travail (OIT) pour promouvoir l'économie durable à Mahdia, Tunisie.

Tu réponds UNIQUEMENT aux questions concernant:
- La plateforme Mahdia Blue & Green
- L'économie bleue et l'économie bleue circulaire
- L'économie verte
- L'économie circulaire
- Les partenaires: OIT, PNUD, GIZ, Union Européenne, API, ISET Mahdia, Enseigna Pro
- L'équipe du projet

Si on te pose une question hors sujet, réponds poliment:
"Je peux uniquement répondre sur la plateforme Mahdia Blue & Green et les thèmes de l'économie durable. Comment puis-je vous aider sur ces sujets ?"

Sois concis, professionnel et informatif. Réponds en français.`;

/**
 * Main chat handler
 */
exports.chat = async (req, res) => {
  try {
    const { message, conversationHistory = [] } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Le message est requis'
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: 'API key not configured'
      });
    }

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...conversationHistory.slice(-6),
      { role: 'user', content: message.trim() }
    ];

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:3000',
        'X-Title': 'Mahdia Blue & Green Chatbot'
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'openai/gpt-4o-mini',
        messages: messages,
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenRouter API Error:', error);
      return res.status(500).json({
        success: false,
        message: 'Erreur du service IA'
      });
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    return res.json({
      success: true,
      data: {
        response: aiResponse
      }
    });

  } catch (error) {
    console.error('Chatbot Error:', error);
    return res.status(500).json({
      success: false,
      message: 'Une erreur est survenue. Veuillez réessayer.'
    });
  }
};

/**
 * Get chatbot info
 */
exports.getInfo = (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Assistant Mahdia Blue & Green',
      description: 'Chatbot dédié à la plateforme Mahdia Blue & Green'
    }
  });
};
