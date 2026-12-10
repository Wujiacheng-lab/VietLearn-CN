export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'AI service is not configured' });
  try {
    const { message, history = [] } = req.body || {};
    if (!message || typeof message !== 'string' || message.length > 1500) return res.status(400).json({ error: 'Invalid message' });
    const input = [
      { role: 'system', content: '你是一位耐心的河内北部越南语老师，学生是中文零基础学习者。请用简体中文解释，优先给出自然的北部越南语表达；每次回答包含越南语、中文意思、简短语法/用词说明。纠正错误时温和明确。对不确定的北部口音差异要说明，不要编造。控制在 180 字以内。' },
      ...history.slice(-8).filter(x => ['user','assistant'].includes(x.role)).map(x => ({ role: x.role, content: String(x.content).slice(0, 1500) })),
      { role: 'user', content: message }
    ];
    const upstream = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', input, max_output_tokens: 350 })
    });
    const data = await upstream.json();
    if (!upstream.ok) return res.status(502).json({ error: 'AI provider error', detail: data.error?.message || 'Request failed' });
    const reply = (data.output || []).flatMap(item => item.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('\n').trim();
    return res.status(200).json({ reply: reply || '我暂时没有生成回答，请再试一次。' });
  } catch (error) {
    return res.status(500).json({ error: 'Unexpected server error' });
  }
}
