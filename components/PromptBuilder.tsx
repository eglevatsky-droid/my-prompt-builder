import { useState } from 'react';
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";

export default function PromptBuilder() {
  const [category, setCategory] = useState('');
  const [tool, setTool] = useState('');
  const [description, setDescription] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [siteType, setSiteType] = useState('');
  const [siteGoal, setSiteGoal] = useState('');
  const [audience, setAudience] = useState('');
  const [features, setFeatures] = useState('');
  const [techStack, setTechStack] = useState('');
  const [designStyle, setDesignStyle] = useState('');
  const [exampleSite, setExampleSite] = useState('');
  const [hosting, setHosting] = useState('');
  const [languages, setLanguages] = useState('');
  const [specialWishes, setSpecialWishes] = useState('');
  const [result, setResult] = useState('');

  const categories = ['Створення сайту', 'Написання коду', 'Генерація зображень', 'Створення відео', 'Презентації'];
  const siteTypes = ['Лендінг', 'Блог', 'AI-асистент', 'Панель керування', 'Портфоліо', 'Онлайн-магазин'];
  const audienceOptions = ['Звичайні користувачі', 'IT-спеціалісти', 'Бізнес-клієнти', 'Креатори', 'Свій варіант'];
  const languagesOptions = ['Українська', 'Англійська', 'Хорватська', 'Обидві'];
  const stackOptions = ['React', 'Next.js', 'Tailwind', 'Node.js', 'Flask', 'HTML+CSS', 'Свій варіант'];
  const designOptions = ['Сучасний', 'Мінімалістичний', 'Як Apple', 'Як Notion', 'Як Pinterest', 'Класичний', 'Темна тема', 'Ретро', 'Техно', 'Свій варіант'];
  const hostingOptions = ['Vercel', 'Firebase', 'GitHub Pages', 'Свій варіант'];
  const featureOptions = ['Реєстрація / логін', 'Форма зворотного зв’язку', 'Інтеграція з GPT-4 через API', 'Інтерактивна візуалізація даних', 'Мультимовність', 'Свій варіант'];

  const toolsByCategory: Record<string, string[]> = {
    'Створення сайту': ['Wix (безкоштовно)', 'Framer (платно)', 'Webflow (частково)'],
    'Написання коду': ['GitHub Copilot (платно)', 'Codeium (безкоштовно)', 'Replit Ghostwriter (частково)'],
    'Генерація зображень': ['DALL·E (платно)', 'Craiyon (безкоштовно)', 'Leonardo AI (частково)'],
    'Створення відео': ['Runway (частково)', 'Pika (безкоштовно)', 'Synthesia (платно)'],
    'Презентації': ['Tome (частково)', 'Beautiful.ai (платно)', 'Gamma (безкоштовно)'],
  };

  const getAiSuggestion = async () => {
    const res = await fetch('/api/improve-description', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description }),
    });
    const data = await res.json();
    setAiSuggestion(data.suggestion || 'AI не дав рекомендацій');
  };

  const generatePrompt = () => {
    const prompt = `Тема: ${category}\nІнструмент: ${tool}\nОпис задачі: ${description}\nТип сайту: ${siteType}\nЦіль сайту: ${siteGoal}\nЦільова аудиторія: ${audience}\nОсновні функції: ${features}\nБажаний стек: ${techStack}\nДизайн: ${designStyle}\nПриклад сайту: ${exampleSite}\nХостинг: ${hosting}\nМова сайту: ${languages}\nОсобливі побажання: ${specialWishes}`;
    setResult(prompt);
  };

  const improveDescription = async () => {
  try {
//    const response = await fetch('/api/improve-description', {
    const response = await fetch('/api/gemini-description', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description }),
    });

    const data = await response.json();
    setAiSuggestion(data.result);
  } catch (error) {
    console.error('Помилка при зверненні до AI:', error);
    setAiSuggestion('Нічого не вдалося згенерувати 😢');
  }
};

  return (
    <div className="ax-w-2xl w-3/5 mx-auto space-y-4 p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 rounded-xl shadow">Генератор AI-промптів</h2>

      <Select onValueChange={setCategory}>
        <SelectTrigger>
          <SelectValue placeholder="Оберіть напрямок" />
        </SelectTrigger>
        <SelectContent>
          {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
        </SelectContent>
      </Select>

      {category && (
        <Select onValueChange={setTool}>
          <SelectTrigger>
            <SelectValue placeholder="Оберіть AI-систему" />
          </SelectTrigger>
          <SelectContent>
            {toolsByCategory[category].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      )}

      <Textarea placeholder="Опишіть вашу задачу максимально точно..." value={description} onChange={e => setDescription(e.target.value)} />
      <Button onClick={getAiSuggestion}>Покращити опис (AI)</Button>

      {aiSuggestion && (
       <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-lg shadow-sm whitespace-pre-wrap leading-relaxed">
        {aiSuggestion}
       </div>
      )}



      <Select onValueChange={setSiteType}>
        <SelectTrigger><SelectValue placeholder="Тип сайту" /></SelectTrigger>
        <SelectContent>{siteTypes.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
      </Select>

      <Textarea placeholder="Ціль сайту" value={siteGoal} onChange={e => setSiteGoal(e.target.value)} />

      <Select onValueChange={setAudience}>
        <SelectTrigger><SelectValue placeholder="Цільова аудиторія" /></SelectTrigger>
        <SelectContent>{audienceOptions.map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}</SelectContent>
      </Select>
      {audience === 'Свій варіант' && <Input placeholder="Опишіть аудиторію" onChange={e => setAudience(e.target.value)} />}

      <Select onValueChange={setFeatures}>
        <SelectTrigger><SelectValue placeholder="Основні функції" /></SelectTrigger>
        <SelectContent>{featureOptions.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
      </Select>
      {features === 'Свій варіант' && <Input placeholder="Опишіть функції" onChange={e => setFeatures(e.target.value)} />}

      <Select onValueChange={setTechStack}>
        <SelectTrigger><SelectValue placeholder="Бажаний стек" /></SelectTrigger>
        <SelectContent>{stackOptions.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
      </Select>

      <Select onValueChange={setDesignStyle}>
        <SelectTrigger><SelectValue placeholder="Дизайн" /></SelectTrigger>
        <SelectContent>{designOptions.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
      </Select>

      <Input placeholder="Приклад сайту" value={exampleSite} onChange={e => setExampleSite(e.target.value)} />

      <Select onValueChange={setHosting}>
        <SelectTrigger><SelectValue placeholder="Хостинг" /></SelectTrigger>
        <SelectContent>{hostingOptions.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
      </Select>

      <Select onValueChange={setLanguages}>
        <SelectTrigger><SelectValue placeholder="Мова сайту" /></SelectTrigger>
        <SelectContent>{languagesOptions.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
      </Select>

      <Textarea placeholder="Особливі побажання" value={specialWishes} onChange={e => setSpecialWishes(e.target.value)} />

      <Button onClick={generatePrompt}>Згенерувати промпт</Button>

      {result && <pre className="bg-gray-200 p-4 rounded">{result}</pre>}
    </div>
  );
}
