import React from 'react';
import { 
  Brain, 
  Sparkles, 
  Layers, 
  Camera, 
  MonitorPlay, 
  Palette, 
  Save, 
  Share2, 
  CheckCircle2, 
  ArrowRight,
  Send
} from 'lucide-react';
import { Generator } from './components/Generator';
import { StepCard } from './components/StepCard';
import { Step, ComparisonRow } from './types';

const App: React.FC = () => {
  const steps: Step[] = [
    {
      id: 1,
      title: "Глубокий брейншторминг и цель",
      icon: <Brain size={20} />,
      description: "Задача: Определить, какую историю вы хотите рассказать.",
      details: [
        "<strong>Инструменты:</strong> Блокнот, доска для заметок (Miro, Notion), Pinterest для настроения и вдохновения.",
      ],
      tip: "Спросите себя: «Какие эмоции я хочу вызвать?» (Грусть, радость, тайна, покой). Это основа вашего промпта."
    },
    {
      id: 2,
      title: "Разработка «магического» промпта",
      icon: <Sparkles size={20} />,
      description: "Задача: Составить детальное текстовое описание для нейросети.",
      details: [
        "<strong>Формула:</strong> [Photo type], [Subject + Action], [Environment], [Color Scheme], [Camera/Lens/Film], [Lightning], [Copmosition], [Additional Details]",
        "<strong>Инструменты:</strong> ChatGPT для генерации идей, специализированные сервисы для промпт-инжиниринга."
      ],
      examplePrompt: "Макро-фотография, эльфийка с серебряными волосами, сидящая на корне древнего дерева и внимательно читающая древний свиток, залитый лунным светом волшебный лес с густыми мхами, светящимися грибами и тонкими паутинами, серебристо-лунные, глубокие изумрудные и тёмно-пурпурные тона с мягким сиянием от свитка, 100 mm macro lens, f/2.8, высокая детализация, холодный лунный свет с мягким контровым свечением от магического текста, центральная композиция с глубокой передачей текстур — волосы, бумага, мох, дерево — в стиле Грега Рутковски, волшебное сияние исходит из свитка, создавая тонкие лучи в воздухе, без людей, без лишних элементов, атмосфера тишины и древней мудрости"
    },
    {
      id: 3,
      title: "Выбор движка и его настройка",
      icon: <Layers size={20} />,
      description: "Задача: Подобрать правильный AI-инструмент под твою задачу.",
      details: [
        "<strong>Midjourney:</strong> Король художественности и кинематографичности. Отлично подходит для проверки идей.",
        "<strong>Nano Banana:</strong> Работа с консистентным персонажем, который сохраняется узнаваемым из кадра в кадр. Перенос предметов и одежды.",
        "<strong>Seedream 4:</strong> Создаёт изображения в разрешении 4К, умеет работать с референсаи и \"переносить\" в кадр предметы и персонажей."
      ],
      tip: "Начните с Midjourney для быстрого и красивого результата. Осваивайте Nano Banana для создания серии кадров с сохранением объектов и персонажа, пробуйте Seedream 4 для создания изображений в высоком разрешении."
    },
    {
      id: 4,
      title: "Генерация и первичный отбор",
      icon: <MonitorPlay size={20} />,
      description: "Задача: Создать первую партию изображений и выбрать лучшие заготовки.",
      details: [
        "Не стремитесь к идеалу с первой генерации! Ищите удачные позы, композицию и общее настроение.",
      ],
      tip: "Используйте в промпте с описанием персонажа фразу \"uploaded person's photo\", чтобы генеративная ИИ-модель получила текстовую привязку к реальному персонажу с референса."
    },
    {
      id: 5,
      title: "Пост-обработка и финальные штрихи",
      icon: <Palette size={20} />,
      description: "Задача: Довести изображение до совершенства, исправить артефакты.",
      details: [
        "<strong>Photoshop / GIMP / Luminar Neo:</strong> Ретушь, цветокоррекция, удаление лишних элементов.",
        "<strong>Topaz Photo AI / Gigapixel:</strong> Увеличение разрешения и резкости.",
        "<strong>Inpaint-функции в нейросетях:</strong> Исправление мелких дефектов."
      ],
      tip: "Это этап, где вы вкладываете свою душу. Не пренебрегайте им!"
    },
    {
      id: 6,
      title: "Финальное сохранение в правильном формате",
      icon: <Save size={20} />,
      description: "Задача: Сохранить работу в максимальном качестве для разных целей.",
      details: [
        "Для портфолио и печати: TIFF или PNG максимального разрешения.",
        "Для соцсетей: JPEG высокого качества."
      ],
      tip: "Всегда сохраняйте исходник до пост-обработки в отдельную папку."
    },
    {
      id: 7,
      title: "Презентация миру",
      icon: <Share2 size={20} />,
      description: "Задача: Эффектно показать свою работу аудитории.",
      details: [
        "<strong>Инструменты:</strong> Социальные сети, Telegram-канал, личный блог или сайт."
      ],
      tip: "Расскажите историю создания! Покажите несколько вариантов из шага 4 и финальный результат. Это вовлекает аудиторию в ваш творческий процесс."
    }
  ];

  const comparisonData: ComparisonRow[] = [
    { 
      metric: "Суть", 
      traditional: "Привязана к реальности: нужна локация, модель, свет, реквизит.", 
      neuro: "Свобода от ограничений: Вы создаёте миры из головы. Нет границ, кроме вашего воображения." 
    },
    { 
      metric: "Затраты", 
      traditional: "Высокие затраты: аренда студии, оплата визажиста, модель, дорогая техника.", 
      neuro: "Экономия денег: вы создаёте бесконечные «съёмки» без бюджета на локации, модели и команду." 
    },
    { 
      metric: "Доступность", 
      traditional: "Доступна не всем: Нужны навыки работы с камерой, светом, ретушью.", 
      neuro: "Быстрый старт: Освоить базовый промпт-инжиниринг можно за несколько дней. Результат вдохновляет сразу." 
    },
    { 
      metric: "Конкуренция", 
      traditional: "Конкуренция на уровне исполнения.", 
      neuro: "Конкуренция на уровне идей. Вы продаёте не технику, а уникальную историю и видение." 
    },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-500/30 selection:text-indigo-200 pb-20">
      
      {/* Hero Section */}
      <header className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 md:px-8">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 z-0" />
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs uppercase tracking-[0.2em] backdrop-blur-sm">
            NeuroArt Studio
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400 mb-8 leading-[1.1]">
            Создай свою вселенную: <br/>
            <span className="italic text-indigo-200 text-2xl md:text-5xl block mt-2">Пошаговый план для волшебной нейрофотосессии</span>
          </h1>
          
          <div className="text-left md:text-center bg-slate-900/40 backdrop-blur-md p-6 rounded-2xl border border-white/5 max-w-4xl mx-auto mb-10">
            <p className="text-base md:text-lg text-slate-300 font-light leading-relaxed mb-4">
              «Привет! Вы когда-нибудь мечтали создавать уникальные, поражающие воображение фотографии, без камеры аренды студии? Художественная нейрофотография - это ваш ключ к безграничному творчеству.
            </p>
            <p className="text-base md:text-lg text-slate-300 font-light leading-relaxed mb-4">
              Этот чек-лист - ваш надёжный проводник. Он превратит сложный процесс в простые и понятные шаги. Мы пройдём путь от «белого листа» и окошка для ввода текста до готового произведения искусства. Берите его, действуйте и убедитесь, что магия создания миров теперь в ваших руках.
            </p>
            <p className="text-base md:text-lg text-indigo-200 font-medium leading-relaxed">
              P.S. А в конце вас ждёт бонус - объяснение, почему нейрофотография стала настоящей революцией и как она помогает не только творить, но и зарабатывать!»
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={() => document.getElementById('checklist')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 rounded-full bg-white text-slate-950 font-medium hover:bg-indigo-50 transition-colors w-full sm:w-auto shadow-lg shadow-white/10">
              Открыть чек-лист
            </button>
            <button onClick={() => document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 rounded-full bg-transparent border border-white/20 text-white hover:bg-white/5 transition-colors backdrop-blur-sm flex items-center gap-2 w-full sm:w-auto justify-center">
              <Sparkles size={18} />
              <span>Запустить генератор</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
          <ArrowRight className="rotate-90" size={24} />
        </div>
      </header>

      {/* Checklist Timeline */}
      <section id="checklist" className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Идеальная художественная нейрофотосессия</h2>
          <p className="text-slate-400 uppercase tracking-widest text-sm">7 Шагов к шедевру</p>
        </div>

        <div className="space-y-4">
          {steps.map((step) => (
            <StepCard key={step.id} step={step} />
          ))}
        </div>
      </section>

      {/* Generator Feature */}
      <section id="generator" className="px-4 md:px-8 py-10 relative z-20 bg-slate-900/30 backdrop-blur-sm border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center mb-10">
           <h2 className="text-3xl font-serif text-white mb-2">Практическая магия</h2>
           <p className="text-slate-400">Попробуйте создать свое первое изображение прямо сейчас</p>
        </div>
        <Generator />
      </section>

      {/* Bonus Comparison Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-12 backdrop-blur-md">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold-500/20 text-gold-400 mb-4">
              <Sparkles size={24} />
            </div>
            <h2 className="text-3xl font-serif text-white mb-4">Бонус для целеустремленных</h2>
            <p className="text-slate-400">Почему художественная нейрофотография — это не просто хобби, а ваш рывок</p>
          </div>

          <div className="overflow-x-auto mb-16">
            <h3 className="text-xl text-white mb-6 font-serif text-center">Художественная нейрофотография vs. Обычная фотография: Революция возможностей</h3>
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr>
                  <th className="p-4 border-b border-white/10 text-slate-500 font-medium uppercase text-xs tracking-wider w-1/6">Аспект</th>
                  <th className="p-4 border-b border-white/10 text-slate-500 font-medium uppercase text-xs tracking-wider w-5/12">Обычная фотография</th>
                  <th className="p-4 border-b border-white/10 text-indigo-400 font-medium uppercase text-xs tracking-wider w-5/12">Художественная нейрофотография</th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base text-slate-300">
                {comparisonData.map((row, i) => (
                  <tr key={i} className="group hover:bg-white/5 transition-colors">
                    <td className="p-4 border-b border-white/5 font-medium text-slate-400 align-top">{row.metric}</td>
                    <td className="p-4 border-b border-white/5 text-slate-400 group-hover:text-slate-300 align-top">{row.traditional}</td>
                    <td className="p-4 border-b border-white/5 text-indigo-200 font-semibold group-hover:text-indigo-100 align-top bg-indigo-500/5">{row.neuro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-2xl font-serif text-white text-center mb-10">Кому это нужно и как на этом зарабатывают?</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Experts Card */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-white/5 hover:border-indigo-500/30 transition-all group">
              <div className="mb-6 text-indigo-400 group-hover:scale-110 transition-transform origin-left">
                <Brain size={32} />
              </div>
              <h3 className="text-2xl font-serif text-white mb-6">1. Эксперты</h3>
              <ul className="space-y-4 text-slate-400">
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-indigo-500 shrink-0 mt-0.5" /> 
                  <span><strong>Зарабатывают на передаче знаний:</strong> Продажа курсов, мастер-майнд групп, индивидуальное менторство.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-indigo-500 shrink-0 mt-0.5" /> 
                  <span><strong>Создают личный бренд:</strong> Уникальный визуальный стиль, который привлекает клиентов и партнеров.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-indigo-500 shrink-0 mt-0.5" /> 
                  <span><strong>Продают авторские продукты:</strong> Услуги и товары с помощью красивого контент-маркетинга быстрее находят своих клиентов и покупателей.</span>
                </li>
              </ul>
            </div>

            {/* Practitioners Card */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-white/5 hover:border-pink-500/30 transition-all group">
              <div className="mb-6 text-pink-400 group-hover:scale-110 transition-transform origin-left">
                <Camera size={32} />
              </div>
              <h3 className="text-2xl font-serif text-white mb-6">2. Практики</h3>
              <ul className="space-y-4 text-slate-400">
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-pink-500 shrink-0 mt-0.5" /> 
                  <span><strong>Фотографы и дизайнеры:</strong> Создают уникальные портфолио, продают NFT-арты, предлагают клиентам невозможные в реальности концепты для обложек, рекламы.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-pink-500 shrink-0 mt-0.5" /> 
                  <span><strong>Арт-директора, маркетологи:</strong> Создают уникальный визуал для брендов без дорогих фотостоков и фотосъемок.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-pink-500 shrink-0 mt-0.5" /> 
                  <span><strong>Авторы и блогеры:</strong> Создают обложки для книг, иллюстрации для постов, визуализацию своих идей.</span>
                </li>
                <li className="flex gap-3 items-start">
                  <CheckCircle2 size={20} className="text-pink-500 shrink-0 mt-0.5" /> 
                  <span><strong>Люди из других профессий:</strong> Развивают креативное мышление, создают уникальные подарки, открывают для себя новый источник дохода на фрилансе.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="relative overflow-hidden rounded-3xl bg-indigo-900/20 border border-indigo-500/30 p-10 md:p-16">
           <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px]" />
           
           <h2 className="text-2xl md:text-4xl font-serif text-white mb-8 relative z-10 leading-tight">
             Готовы превратить свое воображение в востребованный навык и начать зарабатывать на творчестве?
           </h2>
           <p className="text-slate-300 text-lg mb-10 relative z-10 max-w-2xl mx-auto">
             Записывайтесь на мой курс <strong>[Художественная нейрофотография с консистентным персонажем]</strong>, где мы разберем каждый шаг из этого чек-листа на практике и создадим ваши первые работы для портфолио!
           </p>
           
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4">
             <a 
               href="https://t.me/neuropics_club/4715" 
               target="_blank" 
               rel="noreferrer"
               className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-950 rounded-full font-bold hover:bg-indigo-50 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]"
             >
               <Send size={20} />
               <span>Клуб Нейротворцов</span>
             </a>
           </div>
        </div>
        <div className="mt-12 text-slate-600 text-sm">
          © 2024 NeuroArt Studio. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default App;