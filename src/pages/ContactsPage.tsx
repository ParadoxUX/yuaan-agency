import React from 'react';
import { useCms } from '../context/CmsContext';

export const ContactsPage: React.FC = () => {
  const { contacts } = useCms();

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        Контакты
      </h1>

      <div className="yuaan-card p-6 sm:p-8 max-w-2xl mx-auto space-y-4">
        <div className="space-y-1">
          <div className="text-xs text-[#6D316C] font-bold">Телефоны</div>
          <a href={contacts.phone1Href} className="block text-lg font-black text-[#2B172B]">
            {contacts.phone1}
          </a>
          <a href={contacts.phone2Href} className="block text-lg font-black text-[#2B172B]">
            {contacts.phone2}
          </a>
        </div>

        <div className="space-y-1 text-xs sm:text-sm">
          <div>
            <span className="font-bold">Офис:</span> {contacts.address}
          </div>
          <div>
            <span className="font-bold">Режим работы:</span> {contacts.workingHours}
          </div>
          <div>
            <span className="font-bold">Почта:</span>{' '}
            <a href={`mailto:${contacts.email}`} className="underline text-[#6D316C]">
              {contacts.email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a href={contacts.phone1Href} className="px-6 py-2.5 rounded-xl btn-peach text-xs">
            Позвонить
          </a>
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
