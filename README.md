# 🧠 AI Prompt Builder

Сайт для генерації ефективних промптів під AI-системи (GPT, DALL·E, Webflow, Framer тощо). Містить динамічну форму, AI-допомогу для покращення опису та генерацію фінального промпта.

---

## 🚀 Швидкий старт

### 1. Клонувати репозиторій
```bash
git clone https://github.com/eglevatsky-droid/my-prompt-builder.git
cd my-prompt-builder
```

### 2. Встановити залежності
```bash
npm install
```

### 3. Додати API ключ у `.env.local`
```env
OPENAI_API_KEY=sk-...тут_твій_ключ...
```

### 4. Запуск проєкту
```bash
npm run dev
```

Відкрий у браузері: [http://localhost:3000](http://localhost:3000)

---

## 🔧 Структура проєкту

```
my-prompt-builder/
├── pages/
│   ├── index.tsx                    # головна сторінка з формою
│   └── api/
│       └── improve-description.js  # ендпоінт для покращення опису
├── components/ui/                  # UI-компоненти (shadcn)
├── public/
│   └── favicon.ico                 # (опціонально)
├── styles/
│   └── globals.css                 # стилі Tailwind
├── .env.local                      # API-ключ OpenAI
├── README.md                       # ця інструкція
└── package.json                    # залежності та скрипти
```

---

## 🌐 Деплой на Vercel

1. Перейди на [vercel.com](https://vercel.com/)
2. Авторизуйся через GitHub
3. Натисни “Add New Project” → Обери `my-prompt-builder`
4. Додай змінну `OPENAI_API_KEY`
5. Натисни “Deploy” — готово!

---

## 📡 API Endpoint

POST `/api/improve-description`

**Body:**
```json
{
  "description": "Я хочу сайт для генерації AI-промптів..."
}
```

**Response:**
```json
{
  "suggestion": "Опис покращено: Цей сайт дозволяє генерувати AI-промпти через інтуїтивний інтерфейс..."
}
```

---

## 🛠️ Стек
- Next.js
- React
- Tailwind CSS
- shadcn/ui
- OpenAI API
- Vercel

---

## ✨ TODO
- [ ] Зберігання історії запитів
- [ ] Експорт у PDF / Markdown
- [ ] Інтеграція з Hugging Face / Replicate

---

> Створено з любов'ю, кофеїном і роздратуванням AI, який усе це писав 💀
