import React from "react";
import { motion } from "framer-motion";
import { Shield, Dumbbell, Users, Calendar, MapPin, Phone, Star, Check } from "lucide-react";

// Однофайловый лендинг. Готов к предпросмотру. 
// Стек: React + Tailwind + Framer Motion + lucide-react (иконки).
// Можно вставить свои фото/видео и подключить формы.

const features = [
  { icon: <Shield className="w-6 h-6" />, title: "Классическое джиу-джитсу", text: "Базовая техника, работа в стойке и партере, самозащита." },
  { icon: <Dumbbell className="w-6 h-6" />, title: "Функциональная подготовка", text: "Силовая выносливость, гибкость и координация без перегрузки." },
  { icon: <Users className="w-6 h-6" />, title: "Группы и индивидуально", text: "Небольшие группы для внимания к каждому + персональные занятия." },
];

const programs = [
  { name: "Старт — Новички", desc: "Освоение базовых перемещений, ударов, бросков и контроль в партере.", points: ["3 тренировки/неделю", "Разминка + техника + спарринги", "Поддержка в чате"] },
  { name: "Профит — Продолжающие", desc: "Комбинации, контрприёмы, тактика и подготовка к зачётам/состязаниям.", points: ["4 тренировки/неделю", "Видео-разборы", "План развития"] },
  { name: "Персональные", desc: "Цели под вас: техника, физподготовка, самооборона, аттестация.", points: ["1–2 чел.", "Гибкий график", "Быстрый прогресс"] },
];

const schedule = [
  { day: "Пн", time: "19:00–20:30", group: "Новички" },
  { day: "Ср", time: "19:00–20:30", group: "Смешанная" },
  { day: "Пт", time: "19:00–20:30", group: "Продолжающие" },
  { day: "Сб", time: "12:00–13:30", group: "Открытая тренировка" },
];

const testimonials = [
  { name: "Кирилл", text: "За 3 месяца ушёл страх спаррингов, подтянул физику и стал увереннее.", rating: 5 },
  { name: "Анна", text: "Отличная методика и внимание к деталям. Травм не было, прогресс стабилен.", rating: 5 },
  { name: "Егор", text: "Чёткая структура, много практики. Сдал аттестацию на 2 кю.", rating: 5 },
];

const variants = {
  fadeUp: { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
};

export default function JujutsuLanding() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Навбар */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/70 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="font-semibold tracking-wide text-lg">
            Джиу‑Джитсу · Тренер
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm opacity-90">
            <a href="#programs" className="hover:opacity-100">Программы</a>
            <a href="#schedule" className="hover:opacity-100">Расписание</a>
            <a href="#pricing" className="hover:opacity-100">Цены</a>
            <a href="#contact" className="hover:opacity-100">Контакты</a>
            <a href="#trial" className="ml-4 inline-flex items-center rounded-2xl px-4 py-2 bg-white text-neutral-900 font-medium shadow hover:shadow-lg transition">Записаться</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_0%,rgba(59,130,246,0.15),rgba(59,130,246,0)_60%)]" />
          <div className="absolute -top-40 -right-40 w-[40rem] h-[40rem] rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 md:py-32 grid md:grid-cols-2 gap-10">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={variants.fadeUp} className="space-y-6">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-blue-300/80">
              <Shield className="w-4 h-4" />
              Традиции, дисциплина, современная методика
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Джиу‑джитсу для силы, уверенности и самоконтроля
            </h1>
            <p className="text-neutral-300 text-lg max-w-xl">
              Тренировки в небольших группах и персонально. С нуля до уровня зачёта и соревнований. Безопасно, структурированно и результативно.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#trial" className="inline-flex items-center rounded-2xl px-5 py-3 bg-blue-500 text-white font-medium shadow hover:shadow-lg transition">Пробная тренировка</a>
              <a href="#programs" className="inline-flex items-center rounded-2xl px-5 py-3 border border-white/20 hover:border-white/40 transition">Смотреть программы</a>
            </div>
            <div className="flex items-center gap-6 pt-3 text-sm text-neutral-400">
              <div className="flex items-center gap-2"><Star className="w-4 h-4" /> 50+ отзывов</div>
              <div className="flex items-center gap-2"><Shield className="w-4 h-4" /> Аттестация по кю</div>
              <div className="flex items-center gap-2"><Users className="w-4 h-4" /> Группы 8–12 человек</div>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={variants.fade} className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              {/* Замените src на своё фото/видео тренировки */}
              <img src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=1600&auto=format&fit=crop" alt="Джиу-джитсу тренировка" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-neutral-900/80 border border-white/10 rounded-2xl p-4 backdrop-blur">
              <p className="text-sm text-neutral-300">Первое занятие — <span className="text-white font-semibold">бесплатно</span></p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Блок преимуществ */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16" id="benefits">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once: true }} variants={variants.fadeUp} className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6 shadow">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-neutral-300 text-sm leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Программы */}
      <section id="programs" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">Программы</h2>
          <p className="text-neutral-300 mt-2">Выберите уровень и формат тренировок под свои цели.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {programs.map((p, idx) => (
            <motion.div key={idx} initial="hidden" whileInView="show" viewport={{ once: true }} variants={variants.fadeUp} className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="text-neutral-300 text-sm mt-2">{p.desc}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {p.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2"><Check className="w-4 h-4 mt-0.5" /> {pt}</li>
                ))}
              </ul>
              <a href="#trial" className="mt-6 inline-flex items-center rounded-2xl px-4 py-2 bg-white text-neutral-900 font-medium hover:shadow">Записаться</a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Расписание */}
      <section id="schedule" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold">Расписание</h2>
            <p className="text-neutral-300 mt-2">Актуальные тренировки на неделю</p>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-2xl px-4 py-2 border border-white/10"> <Calendar className="w-4 h-4"/> Уточнить наличие мест</a>
        </div>
        <div className="grid md:grid-cols-4 gap-4">
          {schedule.map((s, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-neutral-900/40 p-5">
              <div className="text-sm text-neutral-400">{s.day}</div>
              <div className="text-lg font-semibold">{s.time}</div>
              <div className="text-sm opacity-90">{s.group}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Цены */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">Цены</h2>
          <p className="text-neutral-300 mt-2">Прозрачные тарифы без скрытых платежей</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6">
            <h3 className="text-xl font-semibold">Разовое занятие</h3>
            <p className="text-3xl font-bold mt-2">1 200₽</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> Любая группа</li>
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> Инвентарь включён</li>
            </ul>
            <a href="#trial" className="mt-6 inline-flex items-center rounded-2xl px-4 py-2 bg-white text-neutral-900 font-medium">Записаться</a>
          </div>
          <div className="rounded-3xl border-2 border-blue-500/50 bg-neutral-900 p-6 shadow-lg">
            <div className="inline-flex text-xs uppercase tracking-widest text-blue-300/90 mb-2">Выбор большинства</div>
            <h3 className="text-xl font-semibold">Абонемент 8 занятий</h3>
            <p className="text-3xl font-bold mt-2">7 500₽</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> До 2 месяцев</li>
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> Индивидуальные рекомендации</li>
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> Заморозка 1 неделя</li>
            </ul>
            <a href="#trial" className="mt-6 inline-flex items-center rounded-2xl px-4 py-2 bg-blue-500 text-white font-medium">Купить абонемент</a>
          </div>
          <div className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6">
            <h3 className="text-xl font-semibold">Персональная тренировка</h3>
            <p className="text-3xl font-bold mt-2">3 000₽</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> План под цель</li>
              <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5"/> Гибкий график</li>
            </ul>
            <a href="#trial" className="mt-6 inline-flex items-center rounded-2xl px-4 py-2 border border-white/20">Запросить время</a>
          </div>
        </div>
      </section>

      {/* Отзывы */}
      <section id="testimonials" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">Отзывы учеников</h2>
          <p className="text-neutral-300 mt-2">Результаты важнее слов</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6">
              <div className="flex items-center gap-2 mb-2">
                {Array.from({ length: t.rating }).map((_, idx) => (<Star key={idx} className="w-5 h-5" />))}
              </div>
              <p className="text-neutral-200">“{t.text}”</p>
              <div className="mt-4 text-sm text-neutral-400">— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Карта/локация */}
      <section id="location" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6 md:p-10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold">Зал и адрес</h2>
              <p className="text-neutral-300 mt-2">Москва, ул. Пример, 1 (5 минут от метро Примерная)</p>
              <ul className="mt-4 space-y-2 text-sm text-neutral-300">
                <li className="flex gap-2 items-start"><MapPin className="w-5 h-5 mt-0.5"/> Парковка у входа</li>
                <li className="flex gap-2 items-start"><Dumbbell className="w-5 h-5 mt-0.5"/> Душ и раздевалки</li>
                <li className="flex gap-2 items-start"><Shield className="w-5 h-5 mt-0.5"/> Ковры, лапы, ограничители</li>
              </ul>
            </div>
            <div className="md:w-1/2">
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10">
                {/* Вставьте сюда iframe карты или фото зала */}
                <img src="https://images.unsplash.com/photo-1518609571773-39b7d303a82d?q=80&w=1600&auto=format&fit=crop" alt="Зал единоборств" className="w-full h-full object-cover"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Контакты / заявка */}
      <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl font-bold">Связаться и записаться</h2>
            <p className="text-neutral-300 mt-2">Оставьте контакты — перезвоню и помогу выбрать программу.</p>
            <form className="mt-6 space-y-4" onSubmit={(e)=>e.preventDefault()}>
              <input className="w-full rounded-2xl bg-neutral-900/60 border border-white/10 px-4 py-3" placeholder="Имя" required/>
              <input type="tel" className="w-full rounded-2xl bg-neutral-900/60 border border-white/10 px-4 py-3" placeholder="Телефон" required/>
              <textarea className="w-full rounded-2xl bg-neutral-900/60 border border-white/10 px-4 py-3 h-28" placeholder="Комментарий (цели, опыт)"/>
              <button id="trial" className="w-full rounded-2xl px-5 py-3 bg-blue-500 text-white font-medium">Записаться на пробное</button>
              <p className="text-xs text-neutral-400">Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.</p>
            </form>
          </div>
          <div className="rounded-3xl border border-white/10 bg-neutral-900/40 p-6">
            <h3 className="text-xl font-semibold">Другие способы связи</h3>
            <ul className="mt-4 space-y-3 text-neutral-300">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5"/> <a href="tel:+79260092468" className="hover:underline">+7 (926) 009‑24‑68</a>
              </li>
              <li className="flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" className="w-5 h-5" alt="Telegram"/>
                <a href="https://t.me/zhdanig" target="_blank" rel="noreferrer" className="hover:underline">@zhdanig</a>
              </li>
              <li className="flex items-center gap-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-5 h-5" alt="WhatsApp"/>
                <a href="https://wa.me/79990000000" target="_blank" rel="noreferrer" className="hover:underline">Написать в WhatsApp</a>
              </li>
              <li className="flex items-center gap-3">
                <Calendar className="w-5 h-5"/> Доступно: Пн, Ср, Пт, Сб
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Футер */}
      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Джиу‑Джитсу • Тренер</div>
          <div className="flex items-center gap-4">
            <a href="#benefits" className="hover:text-neutral-200">О тренировках</a>
            <a href="#pricing" className="hover:text-neutral-200">Цены</a>
            <a href="#contact" className="hover:text-neutral-200">Контакты</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
