import React from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

export const AboutPage: React.FC = () => {
  const { contacts } = useCms();

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        О компании
      </h1>

      <div className="yuaan-card p-6 sm:p-8 space-y-4 max-w-3xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#BD1FD4] text-white font-black text-base flex items-center justify-center shrink-0">
            {contacts.brandShort}
          </div>
          <div>
            <div className="font-extrabold text-base text-[#2B172B]">
              {contacts.brandSubtitle}
            </div>
            <div className="text-xs text-[#6D316C] font-semibold">
              Семейный риэлтор в г. Маркс
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#2B172B] leading-relaxed">
          Агентство недвижимости «ЮАН» — это бережное и честное сопровождение сделок с жильём для каждой семьи. Мы помогаем купить или продать квартиру, жилой дом, комнату, дачу или земельный участок, оформляем ипотеку как партнёр ПАО Сбербанк России, работаем с материнским капиталом, жилищными сертификатами и органами опеки.
        </p>

        <div className="p-4 rounded-2xl bg-white/80 border border-[#8E5B99]/40 text-xs space-y-1">
          <div className="font-extrabold text-[#2B172B]">Адрес офиса: {contacts.address}</div>
          <div className="text-[#5C3A5C]">График работы: {contacts.workingHours}</div>
          <div className="text-[#5C3A5C]">
            Телефоны: {contacts.phone1}, {contacts.phone2}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="/catalog?deal=buy" className="px-6 py-2.5 rounded-xl btn-peach text-xs">
            Смотреть каталог
          </Link>
          <a
            href={contacts.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-2.5 rounded-xl btn-telegram text-xs"
          >
            Написать в Telegram
          </a>
        </div>
      </div>
    </div>
  );
};
