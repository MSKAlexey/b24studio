"use client";

import React, { useState } from "react";

type ButtonProps = React.PropsWithChildren<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }
>;

const Button = ({ children, className = "", ...props }: ButtonProps) => (
  <button
    className={`bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-6 py-3 font-semibold transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

const OutlineButton = ({ children, className = "", ...props }: ButtonProps) => (
  <button
    className={`border border-sky-500 text-sky-500 hover:bg-sky-50 rounded-xl px-6 py-3 font-semibold transition ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
    {...props}
  />
);

export default function Landing() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [captcha, setCaptcha] = useState("");

  const a = 3;
  const b = 5;

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    setError("");
  };

  const handleSubmit = () => {
    if (!name || !phone) {
      setError("Введите имя и телефон");
      return;
    }

    if (Number(captcha) !== a + b) {
      setError("Подтвердите что вы человек");
      return;
    }

    const subject = encodeURIComponent("Заявка с сайта b24studio.ru");
    const body = encodeURIComponent(`Имя: ${name}\nТелефон: ${phone}`);
    window.location.href = `mailto:info@b24studio.ru?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <section className="px-6 py-20 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="mb-4 text-sky-600 font-semibold">📞 8 (926) 349-11-68</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Внедрение и сопровождение <span className="text-sky-500">Битрикс24</span> под ключ
          </h1>
          <p className="text-lg mb-8 text-slate-600">
            Автоматизируем продажи, задачи и работу команды за 7–14 дней.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={openModal} className="text-lg">Оставить заявку</Button>
            <OutlineButton onClick={openModal} className="text-lg">Рассчитать стоимость</OutlineButton>
          </div>
        </div>

        <div className="bg-sky-50 rounded-2xl p-10 shadow-lg">
          <p className="text-xl font-semibold">Официальный партнёр Bitrix24</p>
          <p className="mt-4 text-slate-600">
            Настраиваем CRM, автоматизируем бизнес-процессы и обучаем сотрудников.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Чем мы помогаем бизнесу</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">🚀</p>
              <h3 className="text-xl font-bold mb-2">Внедрение Битрикс24</h3>
              <p className="text-slate-600">Полный запуск системы с нуля под задачи вашей компании.</p>
            </div>

            <div className="bg-sky-50 rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">📊</p>
              <h3 className="text-xl font-bold mb-2">Настройка CRM</h3>
              <p className="text-slate-600">Воронки продаж, карточки клиентов и автоматизация работы менеджеров.</p>
            </div>

            <div className="bg-sky-50 rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">⚡</p>
              <h3 className="text-xl font-bold mb-2">Автоматизация продаж</h3>
              <p className="text-slate-600">Роботы, триггеры и бизнес‑процессы для роста конверсии.</p>
            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">🛠</p>
              <h3 className="text-xl font-bold mb-2">Поддержка и сопровождение</h3>
              <p className="text-slate-600">Развитие CRM, доработки и помощь после внедрения.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Почему выбирают нас</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-sky-50 rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">🏆</p>
              <h3 className="text-xl font-bold mb-2">Официальный партнёр Битрикс24</h3>
              <p className="text-slate-600">Работаем по стандартам Bitrix и внедряем систему правильно с первого раза.</p>
            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">⚙️</p>
              <h3 className="text-xl font-bold mb-2">Внедрение под бизнес-процессы</h3>
              <p className="text-slate-600">Не просто устанавливаем CRM — настраиваем под ваши реальные процессы.</p>
            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">🎓</p>
              <h3 className="text-xl font-bold mb-2">Обучаем сотрудников</h3>
              <p className="text-slate-600">Проводим обучение команды и помогаем быстро начать работать в системе.</p>
            </div>

            <div className="bg-sky-50 rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">🤝</p>
              <h3 className="text-xl font-bold mb-2">Поддержка после запуска</h3>
              <p className="text-slate-600">Остаёмся на связи и помогаем развивать CRM после внедрения.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Пакеты внедрения</h2>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white border rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">🚀</p>
              <h3 className="text-xl font-bold mb-2">Старт</h3>
              <p className="text-slate-600 mb-6">Быстрый запуск CRM и базовые настройки для начала работы.</p>
              <Button onClick={openModal}>Оставить заявку</Button>
            </div>

            <div className="bg-sky-50 rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">📈</p>
              <h3 className="text-xl font-bold mb-2">Бизнес</h3>
              <p className="text-slate-600 mb-6">Полноценное внедрение CRM с автоматизацией продаж.</p>
              <Button onClick={openModal}>Оставить заявку</Button>
            </div>

            <div className="bg-sky-50 rounded-2xl p-8 shadow-md">
              <p className="text-4xl mb-4">⚙️</p>
              <h3 className="text-xl font-bold mb-2">Под ключ</h3>
              <p className="text-slate-600 mb-6">Полная автоматизация процессов компании и обучение сотрудников.</p>
              <Button onClick={openModal}>Оставить заявку</Button>
            </div>

            <div className="bg-white border rounded-2xl p-8 shadow-md flex flex-col justify-between">
              <div>
                <p className="text-4xl mb-4">💬</p>
                <h3 className="text-xl font-bold mb-2">Индивидуальный проект</h3>
                <p className="text-slate-600 mb-6">Подберём решение под задачи вашего бизнеса.</p>
              </div>
              <Button onClick={openModal}>Оставить заявку</Button>
            </div>
          </div>
        </div>
      </section>

      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
            <button onClick={closeModal} className="absolute top-3 right-4 text-xl">✕</button>
            <h3 className="text-2xl font-bold mb-4">Оставьте заявку</h3>
            <div className="space-y-4">
              <Input
                placeholder="Ваше имя"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                placeholder="Телефон"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Input
                placeholder={`Сколько будет ${a} + ${b}?`}
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
              />

              {error && <p className="text-red-500 text-sm">{error}</p>}

              <Button onClick={handleSubmit} className="w-full">
                Отправить заявку
              </Button>
            </div>
          </div>
        </div>
      )}

      <footer className="py-10 text-center text-slate-500 space-y-2">
        <div>
          📞 <a href="tel:+79263491168" className="underline">+7 926 349-11-68</a>
        </div>
        <div>✉️ info@b24studio.ru</div>
        <div>© {new Date().getFullYear()} b24studio.ru</div>
      </footer>
    </div>
  );
}
