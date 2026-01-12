// /pages/api/improve-description.js

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { description } = req.body;

  if (!description) {
    return res.status(400).json({ error: 'Description is required' });
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        messages: [
          {
            role: 'system',
            content: 'Ти помічник, який покращує опис задачі для генерації промптів.',
          },
          {
            role: 'user',
            content: `Ось опис: "${description}". Покращ цей опис, зроби його точнішим, додай деталі, зроби зрозумілішим.`,
          },
        ],
      }),
    });

    const data = await response.json();
    
    console.log('OpenAI raw response:', JSON.stringify(data, null, 2)); // 👈 додай це
    
    const suggestion = data.choices?.[0]?.message?.content?.trim() || 'Нічого не вдалося згенерувати 😢';

    res.status(200).json({ suggestion });
  } catch (error) {
    console.error('[OpenAI Error]', error);
    res.status(500).json({ error: 'OpenAI API error' });
  }
}
