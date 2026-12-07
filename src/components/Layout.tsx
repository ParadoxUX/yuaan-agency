import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Send, Menu, X, Phone, Settings } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { contacts, articles } = useCms();
  const location = useLocation();
  const navigate = useNavigate();

  const [megaDeal, setMegaDeal] = useState<'buy' | 'rent' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMegaDeal(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const featuredArticles = articles.slice(0, 2);

  const mobileDrawer =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Меню сайта"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: '#F3EAF5',
              opacity: 1,
            }}
            className="lg:hidden flex flex-col overflow-y-auto px-4 py-4"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#8E5B99]/40">
              <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5">
                <div className="w-11 h-11 rounded-full bg-[#BD1FD4] text-white font-black text-sm flex items-center justify-center">
                  {contacts.brandShort}
                </div>
                <div className="text-[11px] font-bold text-[#4E224E] leading-tight max-w-[160px]">
                  {contacts.brandSubtitle}
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Закрыть меню"
                className="w-10 h-10 rounded-full bg-[#6D316C] text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 py-5">
              {[
                { to: '/catalog?deal=buy', label: 'Купить недвижимость' },
                { to: '/catalog?deal=rent', label: 'Снять недвижимость' },
                { to: '/services', label: 'Услуги' },
                { to: '/articles', label: 'Полезная информация' },
                { to: '/news', label: 'Новости' },
                { to: '/reviews', label: 'Отзывы' },
                { to: '/about', label: 'О компании' },
                { to: '/contacts', label: 'Контакты' },
                { to: '/admin', label: 'Админка сайта' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3.5 rounded-2xl bg-white border border-[#8E5B99]/50 text-sm font-bold text-[#3D1D3D] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[#8E5B99]">→</span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-[#8E5B99]/40 space-y-3 pb-6">
              <div className="p-3.5 rounded-2xl bg-white border border-[#8E5B99]/50 text-xs space-y-1">
                <a href={contacts.phone1Href} className="block font-extrabold text-sm text-[#2B172B]">
                  {contacts.phone1}
                </a>
                <a href={contacts.phone2Href} className="block font-extrabold text-sm text-[#2B172B]">
                  {contacts.phone2}
                </a>
                <div className="text-[#6B4A6B]">{contacts.workingHours}</div>
              </div>

              <a
                href={contacts.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-full btn-telegram text-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Написать в Telegram</span>
              </a>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3EAF5] text-[#2B172B]">
      <div className="max-w-[1140px] w-full mx-auto px-3 sm:px-6 pt-3 relative z-30">
        <header className="yuaan-card bg-[#FAF4FB] px-4 sm:px-6 py-3 shadow-xs">
          <div className="flex items-center justify-between gap-3">
            <div className="hidden md:flex items-center gap-6 text-xs">
              <div className="space-y-0.5 font-extrabold text-[#2B172B]">
                <a href={contacts.phone1Href} className="block hover:text-[#BD1FD4]">
                  {contacts.phone1}
                </a>
                <a href={contacts.phone2Href} className="block hover:text-[#BD1FD4]">
                  {contacts.phone2}
                </a>
              </div>
              <div className="space-y-0.5 text-[#5C3A5C]">
                <div>{contacts.workingHours}</div>
                <a
                  href={`mailto:${contacts.email}`}
                  className="underline hover:text-[#BD1FD4] block"
                >
                  {contacts.email}
                </a>
              </div>
            </div>

            <Link to="/" className="flex items-center gap-2.5 mx-auto md:mx-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#BD1FD4] text-white font-black text-sm sm:text-base flex items-center justify-center shadow-xs shrink-0">
                {contacts.brandShort}
              </div>
              <div className="text-[9px] sm:text-[10px] font-bold text-[#4E224E] leading-tight uppercase max-w-[135px]">
                {contacts.brandSubtitle}
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-2">
              <a
                href={contacts.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#8E5B99] bg-white/80 hover:bg-white text-xs font-semibold text-[#3D1D3D] transition-colors"
              >
                <Send className="w-3.5 h-3.5 text-[#2AABEE]" />
                <span>написать в телеграм</span>
              </a>
            </div>

            <div className="flex md:hidden items-center gap-2">
              <a
                href={contacts.phone1Href}
                aria-label="Позвонить"
                className="w-9 h-9 rounded-full bg-[#EBD9EE] text-[#6D316C] flex items-center justify-center"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Открыть меню"
                className="w-9 h-9 rounded-full bg-[#6D316C] text-white flex items-center justify-center"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-between gap-4 pt-2.5 mt-2.5 border-t border-[#8E5B99]/25">
            <nav className="flex items-center gap-5 text-xs font-bold text-[#2B172B]">
              <button
                type="button"
                onClick={() => setMegaDeal((prev) => (prev === 'buy' ? null : 'buy'))}
                className={`pb-0.5 transition-colors ${
                  megaDeal === 'buy'
                    ? 'text-[#BD1FD4] border-b-2 border-[#BD1FD4]'
                    : 'hover:text-[#BD1FD4]'
                }`}
              >
                Купить
              </button>
              <button
                type="button"
                onClick={() => setMegaDeal((prev) => (prev === 'rent' ? null : 'rent'))}
                className={`pb-0.5 transition-colors ${
                  megaDeal === 'rent'
                    ? 'text-[#BD1FD4] border-b-2 border-[#BD1FD4]'
                    : 'hover:text-[#BD1FD4]'
                }`}
              >
                Снять
              </button>
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  isActive ? 'text-[#BD1FD4]' : 'hover:text-[#BD1FD4]'
                }
              >
                Услуги
              </NavLink>
              <NavLink
                to="/articles"
                className={({ isActive }) =>
                  isActive ? 'text-[#BD1FD4]' : 'hover:text-[#BD1FD4]'
                }
              >
                Полезная информация
              </NavLink>
              <NavLink
                to="/news"
                className={({ isActive }) =>
                  isActive ? 'text-[#BD1FD4]' : 'hover:text-[#BD1FD4]'
                }
              >
                Новости
              </NavLink>
              <NavLink
                to="/reviews"
                className={({ isActive }) =>
                  isActive ? 'text-[#BD1FD4]' : 'hover:text-[#BD1FD4]'
                }
              >
                Отзывы
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? 'text-[#BD1FD4]' : 'hover:text-[#BD1FD4]'
                }
              >
                О компании
              </NavLink>
            </nav>

            <div className="flex items-center gap-1.5">
              <a
                href={contacts.okUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Одноклассники"
                className="w-6 h-6 rounded-md border border-[#F7931E] text-[#F7931E] font-bold text-[10px] flex items-center justify-center hover:bg-[#F7931E] hover:text-white transition-colors"
              >
                ОК
              </a>
              <a
                href={contacts.vkUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="ВКонтакте"
                className="w-6 h-6 rounded-md border border-[#2787F5] text-[#2787F5] font-bold text-[10px] flex items-center justify-center hover:bg-[#2787F5] hover:text-white transition-colors"
              >
                ВК
              </a>
              <a
                href={contacts.telegramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="w-6 h-6 rounded-md border border-[#2AABEE] text-[#2AABEE] flex items-center justify-center hover:bg-[#2AABEE] hover:text-white transition-colors"
              >
                <Send className="w-3 h-3" />
              </a>
              <Link
                to="/admin"
                title="Управление сайтом"
                className="ml-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EBD9EE] hover:bg-[#DFC3E4] text-[#4E224E] text-[11px] font-bold"
              >
                <Settings className="w-3 h-3" />
                <span>Админка</span>
              </Link>
            </div>
          </div>

          {megaDeal && (
            <div className="hidden md:grid grid-cols-12 gap-6 pt-5 mt-3 border-t border-[#8E5B99]/30">
              <div className="col-span-2 space-y-2.5 text-xs font-bold text-[#6D316C]">
                {(['Квартира', 'Комната', 'Дом', 'Участок', 'Дача'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      navigate(`/catalog?deal=${megaDeal}&category=${encodeURIComponent(cat)}`);
                      setMegaDeal(null);
                    }}
                    className="block underline hover:text-[#BD1FD4] text-left"
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="col-span-3 space-y-2.5 text-xs font-semibold text-[#6D316C]">
                {[
                  { rooms: 1, label: '1 комната' },
                  { rooms: 2, label: '2 комнаты' },
                  { rooms: 3, label: '3 комнаты' },
                  { rooms: 4, label: 'больше 3-х комнат' },
                ].map((r) => (
                  <button
                    key={r.rooms}
                    type="button"
                    onClick={() => {
                      navigate(`/catalog?deal=${megaDeal}&rooms=${r.rooms}`);
                      setMegaDeal(null);
                    }}
                    className="block underline hover:text-[#BD1FD4] text-left"
                  >
                    {r.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/catalog?deal=${megaDeal}`);
                    setMegaDeal(null);
                  }}
                  className="block pt-1 text-[#BD1FD4] font-extrabold hover:underline text-left"
                >
                  Все объекты ({megaDeal === 'buy' ? 'Купить' : 'Снять'}) →
                </button>
              </div>

              <div className="col-span-7 grid grid-cols-2 gap-4">
                {featuredArticles.map((art) => (
                  <div
                    key={art.id}
                    className="yuaan-card bg-[#F5ECF7] p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="font-extrabold text-sm text-[#2B172B] leading-snug">
                        {art.title}
                      </div>
                      <p className="text-[11px] text-[#5C3A5C] mt-1.5 line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                    <Link
                      to={`/articles?id=${art.id}`}
                      onClick={() => setMegaDeal(null)}
                      className="btn-peach py-2 rounded-xl text-center text-xs"
                    >
                      Подробнее
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </header>
      </div>

      {mobileDrawer}

      <main className="flex-1">{children}</main>

      <footer className="mt-14 bg-[#632F63] text-white rounded-t-[32px]">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 pt-10 pb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
            <div className="space-y-2">
              <div className="font-extrabold text-sm mb-3">Купить</div>
              {(['Квартира', 'Комната', 'Дом', 'Участок', 'Дача'] as const).map((cat) => (
                <Link
                  key={cat}
                  to={`/catalog?deal=buy&category=${encodeURIComponent(cat)}`}
                  className="block text-white/80 hover:text-white"
                >
                  {cat}
                </Link>
              ))}
            </div>

            <div className="space-y-2">
              <div className="font-extrabold text-sm mb-3">Снять</div>
              {(['Квартира', 'Комната', 'Дом', 'Участок', 'Дача'] as const).map((cat) => (
                <Link
                  key={cat}
                  to={`/catalog?deal=rent&category=${encodeURIComponent(cat)}`}
                  className="block text-white/80 hover:text-white"
                >
                  {cat}
                </Link>
              ))}
            </div>

            <div className="space-y-2">
              <div className="font-extrabold text-sm mb-3">Услуги</div>
              {[
                'Наличный расчет',
                'Ипотека',
                'Материнский капитал',
                'Опека',
                'Жилищный капитал',
                'Консультации',
              ].map((srv) => (
                <Link
                  key={srv}
                  to="/services"
                  className="block text-white/80 hover:text-white"
                >
                  {srv}
                </Link>
              ))}
            </div>

            <div className="space-y-3 font-extrabold text-sm">
              <Link to="/articles" className="block hover:text-white/80">
                Полезная информация
              </Link>
              <Link to="/news" className="block hover:text-white/80">
                Новости
              </Link>
              <Link to="/reviews" className="block hover:text-white/80">
                Отзывы
              </Link>
              <Link to="/about" className="block hover:text-white/80">
                О компании
              </Link>
              <Link
                to="/admin"
                className="inline-block mt-2 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
              >
                Админка
              </Link>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <a
                href={contacts.okUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-white/60 flex items-center justify-center text-xs font-bold hover:bg-white/15"
              >
                ОК
              </a>
              <a
                href={contacts.vkUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-white/60 flex items-center justify-center text-xs font-bold hover:bg-white/15"
              >
                ВК
              </a>
              <a
                href={contacts.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg border border-white/60 flex items-center justify-center hover:bg-white/15"
              >
                <Send className="w-3.5 h-3.5" />
              </a>
            </div>

            <Link
              to="/"
              className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center font-black text-xs tracking-wider"
            >
              {contacts.brandShort}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
