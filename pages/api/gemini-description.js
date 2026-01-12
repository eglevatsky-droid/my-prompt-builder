// pages/api/improve-description.js (оновлений під Gemini API)

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Метод не дозволений' });
  }

  const { description } = req.body;

  if (!description) {
    return res.status(400).json({ error: 'Опис є обовʼязковим' });
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `Ось опис: "${description}". Покращ цей опис, зроби його точнішим, додай деталі, зроби зрозумілішим. Поверни лише сам текст.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const suggestion = response.text().trim();

    res.status(200).json({ suggestion });
  } catch (error) {
    console.error("Gemini API error:", error);
    res.status(500).json({ error: 'Помилка Gemini API' });
  }
}
