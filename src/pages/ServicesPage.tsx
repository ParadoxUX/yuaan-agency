import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const ServicesPage: React.FC = () => {
  const { services, contacts } = useCms();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-8">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        Услуги
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((srv) => (
          <div key={srv.id} className="yuaan-card p-5 flex flex-col justify-between gap-3">
            <div>
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#EBD9EE] text-[#6D316C] text-[11px] font-bold">
                {srv.tag}
              </span>
              <h2 className="text-base font-extrabold text-[#2B172B] mt-2">{srv.title}</h2>
              <p className="text-xs text-[#5C3A5C] mt-1.5 leading-relaxed">{srv.description}</p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-xs font-extrabold text-[#6D316C]">{srv.priceNote}</span>
              <a href={contacts.phone1Href} className="px-5 py-2 rounded-xl btn-peach text-xs">
                Позвонить
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="yuaan-card p-6 max-w-xl mx-auto space-y-4">
        <h2 className="text-lg font-extrabold text-[#3D1D3D] text-center">
          Заказать услугу или консультацию
        </h2>
        {sent ? (
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#21A038] py-4">
            <CheckCircle2 className="w-5 h-5" />
            <span>Заявка принята! Мы скоро перезвоним вам.</span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (phone.trim()) setSent(true);
            }}
            className="space-y-3"
          >
            <input
              type="text"
              placeholder="Ваше имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <input
              type="tel"
              required
              placeholder="Телефон для связи *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <textarea
              rows={3}
              placeholder="Какой вопрос или сделку планируете?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <button type="submit" className="w-full py-3 rounded-xl btn-peach text-xs sm:text-sm">
              Отправить заявку
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
