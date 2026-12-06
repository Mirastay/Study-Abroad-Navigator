const allowed = 'https://mirastayshert.github.io';
module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Origin', allowed);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({error:{message:'Method not allowed'}});
  const {question, history = []} = req.body || {};
  if (typeof question !== 'string' || !question.trim() || question.length > 1000 || !Array.isArray(history)) return res.status(400).json({error:{message:'Invalid question'}});
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({error:{message:'AI service not configured'}});
  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const contents = history.slice(-8).filter(m => m && ['user','model'].includes(m.role) && typeof m.text === 'string').map(m => ({role:m.role, parts:[{text:m.text.slice(0,2000)}]}));
  contents.push({role:'user',parts:[{text:question.trim()}]});
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method:'POST', headers:{'Content-Type':'application/json','x-goog-api-key':key},
      body:JSON.stringify({system_instruction:{parts:[{text:'You are the Study Abroad Advisor. Answer only study abroad, university, tuition, scholarship and visa questions. Reply in the user language. Be concise and remind users to verify official requirements.'}]},contents,generationConfig:{temperature:0.6,maxOutputTokens:700}}),
      signal:AbortSignal.timeout(25000)
    });
    if (!response.ok) return res.status(response.status === 429 ? 429 : 502).json({error:{message:'AI provider unavailable'}});
    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts?.filter(p => !p.thought).map(p => p.text || '').join('').trim();
    if (!reply) return res.status(502).json({error:{message:'Empty AI response'}});
    return res.status(200).json({reply});
  } catch { return res.status(502).json({error:{message:'AI service unavailable'}}); }
};
