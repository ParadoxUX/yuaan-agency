import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Send } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SearchFilterBox } from '../components/SearchFilterBox';
import { MortgageCalculatorModal } from '../components/MortgageCalculatorModal';

export const HomePage: React.FC = () => {
  const { properties, articles, news, contacts } = useCms();
  const [calcOpen, setCalcOpen] = useState(false);

  const newListings = properties.filter((p) => p.deal === 'buy').slice(0, 7);
  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const homeNews = news.slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden pt-4 pb-8">
        <svg
          viewBox="0 0 1440 340"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
        >
          <defs>
            <linearGradient id="townGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7BBD9" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F3EAF5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="340" fill="url(#townGrad)" />
          <g fill="none" stroke="#8E5B99" strokeWidth="1.5">
            <path d="M40 300 V150 L110 95 L180 150 V300" />
            <path d="M210 300 V120 L290 70 L370 120 V300" />
            <path d="M400 300 V165 L470 115 L540 165 V300" />
            <path d="M900 300 V160 L970 110 L1040 160 V300" />
            <path d="M1070 300 V115 L1155 65 L1240 115 V300" />
            <path d="M1265 300 V155 L1335 105 L1405 155 V300" />
          </g>
        </svg>

        <div className="max-w-[1140px] mx-auto px-3 sm:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center py-4 sm:py-6">
            <div className="relative flex items-center justify-center w-full max-w-3xl">
              <div className="relative w-60 h-56 sm:w-72 sm:h-64 flex items-center justify-center">
                <svg viewBox="0 0 240 220" className="w-full h-full drop-shadow-md">
                  <defs>
                    <clipPath id="heartPhotoClip">
                      <path d="M120 192 C120 192 34 134 34 74 C34 45 56 26 82 26 C99 26 113 35 120 48 C127 35 141 26 158 26 C184 26 206 45 206 74 C206 134 120 192 120 192 Z" />
                    </clipPath>
                  </defs>
                  <path
                    d="M120 212 C120 212 14 142 14 72 C14 34 43 8 78 8 C98 8 112 18 120 32 C128 18 142 8 162 8 C197 8 226 34 226 72 C226 142 120 212 120 212 Z"
                    fill="#683167"
                  />
                  <image
                    href="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=80"
                    x="20"
                    y="16"
                    width="200"
                    height="185"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#heartPhotoClip)"
                  />
                </svg>

                <span className="absolute top-3 right-6 sm:right-8 rotate-12 font-script text-sm sm:text-base text-white/95 pointer-events-none">
                  Первый шаг в новую жизнь
                </span>
              </div>

              <div className="absolute inset-x-0 flex items-center justify-between sm:justify-center sm:gap-24 px-2 pointer-events-none select-none">
                <span
                  style={{ textShadow: '0 2px 10px rgba(99, 47, 99, 0.7)' }}
                  className="font-script text-3xl sm:text-5xl font-bold text-white tracking-wider uppercase"
                >
                  СЕМЕЙНЫЙ
                </span>
                <span
                  style={{ textShadow: '0 2px 10px rgba(99, 47, 99, 0.7)' }}
                  className="font-script text-3xl sm:text-5xl font-bold text-white tracking-wider uppercase"
                >
                  РИЭЛТОР
                </span>
              </div>
            </div>
          </div>

          <div className="-mt-3 sm:-mt-5">
            <SearchFilterBox variant="home" />
          </div>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-4">
        <h2 className="font-script text-3xl sm:text-4xl font-bold text-center text-[#3D1D3D] mb-6">
          Новые объявления
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {newListings.map((item) => (
            <article
              key={item.id}
              className="yuaan-card p-3 flex flex-col justify-between gap-3 hover:shadow-md transition-shadow"
            >
              <div>
                <Link
                  to={`/property/${item.id}`}
                  className="block aspect-[4/3] rounded-xl overflow-hidden bg-[#E7D4EA] mb-3"
                >
                  {item.images[0] ? (
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-[#BD1FD4] text-white font-black text-lg flex items-center justify-center">
                        {contacts.brandShort}
                      </div>
                    </div>
                  )}
                </Link>

                <Link
                  to={`/property/${item.id}`}
                  className="block font-extrabold text-xs sm:text-sm text-[#2B172B] hover:text-[#BD1FD4] line-clamp-2 leading-snug"
                >
                  {item.title}
                </Link>

                <p className="text-[11px] text-[#5C3A5C] mt-1.5 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <div className="flex items-center gap-3 text-xs font-bold text-[#3D1D3D]">
                  <span>{item.area} м²</span>
                  <span>{item.rooms} комнат</span>
                  <span>{item.floor} этаж</span>
                </div>

                <div className="text-base sm:text-lg font-black text-[#2B172B]">
                  {item.price.toLocaleString('ru-RU')} ₽
                </div>

                <Link
                  to={`/property/${item.id}`}
                  className="block w-full py-2 rounded-xl btn-peach text-center text-xs"
                >
                  Подробнее
                </Link>
              </div>
            </article>
          ))}

          <Link
            to="/catalog?deal=buy"
            className="yuaan-card p-6 min-h-[260px] flex items-center justify-center text-center hover:bg-white/60 transition-colors"
          >
            <span className="text-sm font-extrabold text-[#3D1D3D]">
              Больше объявлений →
            </span>
          </Link>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-10">
        <div className="yuaan-card p-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl border-2 border-[#21A038] text-[#21A038] flex items-center justify-center shrink-0">
              <Home className="w-7 h-7" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-[#2B172B] max-w-md leading-snug">
              Компания является партнером ПАО Сбербанк России.
              <br />
              Через нас вы можете подать заявку на одобрение ипотеки
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCalcOpen(true)}
            className="w-full sm:w-auto px-7 py-3 rounded-xl btn-peach text-xs sm:text-sm shrink-0"
          >
            Ипотечный калькулятор
          </button>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-10">
        <h2 className="text-lg sm:text-xl font-extrabold text-center text-[#3D1D3D] mb-5">
          Статьи
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {mainArticle && (
            <div className="lg:col-span-6 yuaan-card p-4 flex flex-col justify-between gap-4">
              <div>
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#E7D4EA] mb-3">
                  <img
                    src={mainArticle.image}
                    alt={mainArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-[#2B172B]">
                  {mainArticle.title}
                </h3>
                <p className="text-xs text-[#5C3A5C] mt-1.5 leading-relaxed">
                  {mainArticle.excerpt}
                </p>
              </div>
              <Link
                to={`/articles?id=${mainArticle.id}`}
                className="inline-block w-full sm:w-44 py-2 rounded-xl btn-peach text-center text-xs"
              >
                Подробнее
              </Link>
            </div>
          )}

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sideArticles.map((art) => (
              <div
                key={art.id}
                className="yuaan-card p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="font-extrabold text-xs sm:text-sm text-[#2B172B]">
                    {art.title}
                  </h3>
                  <p className="text-[11px] text-[#5C3A5C] mt-1.5 line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
                <Link
                  to={`/articles?id=${art.id}`}
                  className="block w-full py-2 rounded-xl btn-peach text-center text-xs"
                >
                  Подробнее
                </Link>
              </div>
            ))}

            <Link
              to="/articles"
              className="yuaan-card p-4 min-h-[140px] flex items-center justify-center text-center hover:bg-white/60 transition-colors"
            >
              <span className="text-sm font-extrabold text-[#3D1D3D]">
                Больше статей →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-12">
        <div className="relative yuaan-card p-5 sm:px-8 sm:py-6">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#9D379E] text-white text-xs font-extrabold -rotate-3 -mt-9 mb-3 shadow-xs">
            <Send className="w-3 h-3" />
            <span>Мы есть в Telegram!</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-24 h-28 rounded-2xl bg-gradient-to-br from-[#2AABEE] to-[#6D316C] text-white flex flex-col items-center justify-center p-2 shadow-sm shrink-0">
                <Send className="w-7 h-7 mb-1" />
                <span className="text-[10px] font-extrabold text-center leading-tight">
                  Канал {contacts.brandShort}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-extrabold text-[#2B172B]">
                  Смотрите объявления в Telegram
                </h3>
                <p className="text-xs text-[#5C3A5C]">
                  Подписывайтесь:{' '}
                  <a
                    href={contacts.telegramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-extrabold text-[#BD1FD4] underline"
                  >
                    {contacts.telegramHandle}
                  </a>
                </p>
                <p className="text-xs text-[#5C3A5C]">Будем рады!</p>
              </div>
            </div>

            <a
              href={contacts.telegramUrl}
              target="_blank"
              rel="noreferrer"
              title="Открыть Telegram-канал"
              className="p-2 bg-white rounded-xl border border-[#8E5B99]/50 shrink-0"
            >
              <svg width="76" height="76" viewBox="0 0 21 21" fill="#2B172B">
                <path d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2zm12-2h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2zM0 14h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3zm7-16h2v3H9V0zm3 2h1v3h-1V2zM9 5h3v2H9V5zm0 4h2v2H9V9zm4 0h3v2h-3V9zm4 0h4v2h-4V9zm-8 4h4v2H9v-2zm6 0h2v4h-2v-4zm3 2h3v2h-3v-2zm-9 3h3v3H9v-3zm5 1h3v2h-3v-2zm4 0h3v2h-3v-2z" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-10">
        <h2 className="text-lg sm:text-xl font-extrabold text-center text-[#3D1D3D] mb-5">
          Новости
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {homeNews.map((item) => (
            <div
              key={item.id}
              className="yuaan-card p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-[10px] font-bold text-[#8E5B99] mb-1">{item.date}</div>
                <h3 className="font-extrabold text-xs sm:text-sm text-[#2B172B] leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#5C3A5C] mt-1.5 line-clamp-3">
                  {item.excerpt}
                </p>
              </div>
              <Link
                to={`/news?id=${item.id}`}
                className="block w-full py-2 rounded-xl btn-peach text-center text-xs"
              >
                Подробнее
              </Link>
            </div>
          ))}
        </div>
      </section>

      <MortgageCalculatorModal open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
};
