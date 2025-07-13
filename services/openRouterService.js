// services/openRouterService.js
import axios from 'axios';

const API_URL = 'https://openrouter.ai/api/v1/chat/completions';

const headers = {
  'Authorization': 'Bearer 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',
  'Content-Type': 'application/json',
  'HTTP-Referer': 'http://localhost:19006', // o 'http://localhost:19006' en desarrollo  , http://tudominio.com
  'X-Title': 'Chat Legal Ecuador'
};

export async function enviarMensaje(mensajes) {
  const data = {
    model: 'deepseek/deepseek-chat-v3-0324:free', // o el modelo que elijas
    messages: mensajes, // [{ role: 'user', content: '¿Cuál es la capital de Ecuador?' }]
    max_tokens: 3000
  };

  try {
    const res = await axios.post(API_URL, data, { headers });
    return res.data.choices[0].message.content.trim();
  } catch (err) {
    console.error('❌ Error:', err.response?.data || err.message);
    return '⚠️ No se pudo obtener respuesta de la IA.';
  }
}
