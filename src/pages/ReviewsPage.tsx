import React from 'react';
import { useCms } from '../context/CmsContext';

export const ReviewsPage: React.FC = () => {
  const { reviews, contacts } = useCms();

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        Отзывы наших семей
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.map((rev) => (
          <article key={rev.id} className="yuaan-card p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="text-[11px] font-bold text-[#8E5B99]">{rev.dealInfo}</div>
              <p className="text-xs sm:text-sm text-[#2B172B] mt-2 leading-relaxed">
                «{rev.text}»
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#8E5B99]/25 text-xs">
              <span className="font-extrabold text-[#3D1D3D]">{rev.author}</span>
              <span className="text-[#5C3A5C]">{rev.date}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center pt-2">
        <a
          href={contacts.telegramUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-block px-7 py-3 rounded-xl btn-telegram text-xs sm:text-sm"
        >
          Оставить отзыв в Telegram
        </a>
      </div>
    </div>
  );
};
