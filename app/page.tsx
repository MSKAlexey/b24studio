"use client";

import React, { useState } from "react";

// Типы кнопок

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

const Card = ({ children }: React.PropsWithChildren) => (
  <div className="bg-white rounded-2xl shadow-md p-6">{children}</div>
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
          <div className="flex gap-4">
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
