import { useCms } from '../context/CmsContext';
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, MapPin, Send, Heart, LayoutGrid } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { BrandLogoMark, StarSparkle } from './BrandIcons';
import { useFavorites } from '../context/FavoritesContext';

const NAV_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/services', label: 'Услуги' },
  { to: '/about', label: 'О компании' },
  { to: '/contacts', label: 'Контакты' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const location = useLocation();

  // Блокируем скролл страницы при открытом мобильном меню
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-brand-bg text-brand-ink">
      {/* Sticky Header */}
      <header style={{ backgroundColor: "#ffffff" }} className="sticky top-0 z-40 bg-white border-b border-brand-lilac/70">
        <div className="max-w-container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Логотип */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
          >
            <BrandLogoMark className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-tight min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-base sm:text-xl font-extrabold tracking-tight text-brand-ink">
                  {BRAND_INFO.name}
                </span>
                <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-brand-violet" />
                <span className="hidden sm:inline text-xs font-bold text-brand-violet">
                  Агентство недвижимости
                </span>
              </div>
              <div className="text-[11px] sm:text-[13px] font-semibold text-brand-muted truncate">
                {BRAND_INFO.fullName}
              </div>
            </div>
          </Link>

          {/* Десктоп-навигация */}
          <nav className="hidden lg:flex items-center gap-1 bg-brand-bg/90 p-1.5 rounded-2xl border border-brand-lilac/60">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand-violet text-white shadow-sm'
                      : 'text-brand-ink/80 hover:text-brand-violet hover:bg-brand-lavender/70'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Десктоп правая панель */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            {favorites.length > 0 && (
              <Link
                to="/catalog?favorites=1"
                title="Избранные объекты"
                className="relative w-10 h-10 rounded-2xl bg-brand-pink/70 hover:bg-brand-pink text-pink-600 flex items-center justify-center transition-colors"
              >
                <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-violet text-white text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              </Link>
            )}

            <a
              href={BRAND_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-ink hover:text-brand-violet transition-colors whitespace-nowrap"
            >
              <span className="w-8 h-8 rounded-full bg-brand-lavender text-brand-violet flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </span>
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>

            <Link
              to="/contacts#email-form"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white text-sm font-bold shadow-md shadow-brand-violet/20 transition-all whitespace-nowrap"
            >
              <Mail className="w-4 h-4" />
              <span>Написать на почту</span>
            </Link>
          </div>

          {/* Мобильная панель в шапке */}
          <div className="flex items-center gap-2 md:hidden shrink-0">
            {favorites.length > 0 && (
              <Link
                to="/catalog?favorites=1"
                aria-label="Избранное"
                className="relative w-10 h-10 rounded-2xl bg-brand-pink/70 text-pink-600 flex items-center justify-center"
              >
                <Heart className="w-4 h-4 fill-pink-500 text-pink-500" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-violet text-white text-[10px] font-bold flex items-center justify-center">
                  {favorites.length}
                </span>
              </Link>
            )}
            <a
              href={BRAND_INFO.phoneHref}
              aria-label="Позвонить"
              className="w-10 h-10 rounded-2xl bg-brand-lavender text-brand-violet flex items-center justify-center"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
              className="w-10 h-10 rounded-2xl bg-brand-violet text-white flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Анимированное мобильное меню */}
        {/* Мобильное меню в портале поверх контента */}
        {mobileMenuOpen && typeof document !== "undefined" && createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            style={{
              position: "fixed",
              top: "61px",
              right: 0,
              bottom: 0,
              left: 0,
              zIndex: 9999,
              opacity: 1,
              backgroundColor: "#ffffff",
              backdropFilter: "none",
              WebkitBackdropFilter: "none",
            }}
            className="md:hidden bg-white px-4 pt-4 pb-24 overflow-y-auto flex flex-col justify-between"
          >
            <nav className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.to === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3.5 rounded-2xl text-base font-extrabold transition-colors ${
                      active
                        ? "bg-brand-violet text-white shadow-sm"
                        : "text-brand-ink hover:bg-brand-lavender"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-brand-lavender space-y-3">
              <div className="p-4 rounded-2xl bg-brand-bg border border-brand-lilac/80 text-xs space-y-1">
                <div className="font-extrabold text-brand-ink">{BRAND_INFO.fullAddress}</div>
                <div className="text-brand-violet font-semibold">{BRAND_INFO.landmark}</div>
                <div className="text-brand-muted">{BRAND_INFO.workingHours}</div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-lavender text-brand-deep font-extrabold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Позвонить</span>
                </a>
                <a
                  href={BRAND_INFO.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-pink text-brand-plum font-extrabold text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Telegram</span>
                </a>
              </div>

              <Link
                to="/contacts#email-form"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-brand-violet text-white font-bold text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Написать на почту</span>
              </Link>
            </div>
          </div>,
          document.body
        )}
      </header>

      {/* Основной контент */}
      <main className="flex-1">{children}</main>

      {/* Мобильная нижняя панель быстрого доступа под большой палец */}
      <div className="md:hidden fixed bottom-0 pb-[env(safe-area-inset-bottom)] inset-x-0 z-30 bg-white/95 backdrop-blur-lg border-t border-brand-lilac/90 px-2 pt-1.5 pb-safe shadow-[0_-8px_24px_rgba(33,22,56,0.08)]">
        <div className="grid grid-cols-4 gap-1 py-1">
          <Link
            to="/catalog"
            className="flex flex-col items-center justify-center py-1 rounded-xl text-brand-ink hover:text-brand-violet active:bg-brand-lavender/70"
          >
            <LayoutGrid className="w-5 h-5 text-brand-violet mb-0.5" />
            <span className="text-[10px] font-bold">Каталог</span>
          </Link>
          <a
            href={BRAND_INFO.phoneHref}
            className="flex flex-col items-center justify-center py-1 rounded-xl text-brand-ink hover:text-brand-violet active:bg-brand-lavender/70"
          >
            <Phone className="w-5 h-5 text-brand-violet mb-0.5" />
            <span className="text-[10px] font-bold">Позвонить</span>
          </a>
          <a
            href={BRAND_INFO.telegramHref}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center py-1 rounded-xl text-brand-ink hover:text-brand-violet active:bg-brand-lavender/70"
          >
            <Send className="w-5 h-5 text-brand-violet mb-0.5" />
            <span className="text-[10px] font-bold">Telegram</span>
          </a>
          <Link
            to="/contacts#email-form"
            className="flex flex-col items-center justify-center py-1 rounded-xl text-brand-ink hover:text-brand-violet active:bg-brand-lavender/70"
          >
            <Mail className="w-5 h-5 text-brand-violet mb-0.5" />
            <span className="text-[10px] font-bold">Почта</span>
          </Link>
        </div>
      </div>

      {/* Дизайнерский сливовый Footer (#4C1D95) */}
      <footer className="bg-brand-plum text-white relative overflow-hidden mt-16 sm:mt-20 pb-20 md:pb-0">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #EC4899 0%, transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #A855F7 0%, transparent 70%)' }}
        />

        <div className="max-w-container mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-white/15">
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" className="inline-flex items-center gap-3">
                <BrandLogoMark className="w-11 h-11" />
                <div>
                  <div className="text-xl font-extrabold text-white">{BRAND_INFO.name}</div>
                  <div className="text-xs text-brand-lilac font-medium">
                    {BRAND_INFO.fullName}
                  </div>
                </div>
              </Link>
              <p className="text-sm text-brand-lavender/90 leading-relaxed">
                Не просто заработок, а помощь людям. Помогаем семьям покупать, продавать и оформлять частную жилую недвижимость с нуля — бережно, прозрачно и без лишнего стресса.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-pink bg-white/10 px-3.5 py-2 rounded-full">
                <StarSparkle className="w-4 h-4 text-brand-pink shrink-0" />
                <span>Только жилая недвижимость • Без чужих объявлений</span>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-widest text-brand-lilac">
                Разделы
              </div>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-white/85 hover:text-brand-pink transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-widest text-brand-lilac">
                Жилая недвижимость
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/catalog?category=Квартиры"
                    className="text-white/85 hover:text-brand-pink transition-colors"
                  >
                    Квартиры
                  </Link>
                </li>
                <li>
                  <Link
                    to="/catalog?category=Жилые дома"
                    className="text-white/85 hover:text-brand-pink transition-colors"
                  >
                    Жилые дома
                  </Link>
                </li>
                <li>
                  <Link
                    to="/catalog?category=Участки"
                    className="text-white/85 hover:text-brand-pink transition-colors"
                  >
                    Земельные участки
                  </Link>
                </li>
                <li>
                  <Link
                    to="/catalog?category=Общежития"
                    className="text-white/85 hover:text-brand-pink transition-colors"
                  >
                    Комнаты в общежитиях
                  </Link>
                </li>
                <li>
                  <Link
                    to="/services"
                    className="text-brand-pink font-semibold hover:underline transition-colors"
                  >
                    Документы с нуля, ипотека и опека
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <div className="text-xs font-extrabold uppercase tracking-widest text-brand-lilac">
                Всегда на связи
              </div>
              <div className="space-y-2.5 text-sm">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex items-center gap-2.5 font-extrabold text-lg text-white hover:text-brand-pink transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-pink shrink-0" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_INFO.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-white/90 hover:text-brand-pink transition-colors"
                >
                  <Send className="w-4 h-4 text-brand-pink shrink-0" />
                  <span>Telegram: {BRAND_INFO.telegramHandle}</span>
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-2.5 text-white/90 hover:text-brand-pink transition-colors"
                >
                  <Mail className="w-4 h-4 text-brand-pink shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
                <div className="flex items-start gap-2.5 text-white/85 pt-1">
                  <MapPin className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-white">{BRAND_INFO.fullAddress}</div>
                    <div className="text-xs text-brand-lilac">{BRAND_INFO.landmark}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-lilac/80 text-center sm:text-left">
            <div>
              © {new Date().getFullYear()} {BRAND_INFO.fullName}. Все права защищены.
            </div>
            <div>
              Информация на сайте носит ознакомительный характер и не является публичной офертой.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
