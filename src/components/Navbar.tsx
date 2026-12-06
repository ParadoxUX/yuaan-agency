import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Heart, Send, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { useFavorites } from '../context/FavoritesContext';

const NAV_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/services', label: 'Услуги' },
  { to: '/about', label: 'О компании' },
  { to: '/contacts', label: 'Контакты' },
];

export const Navbar: React.FC = () => {
  const { brandInfo } = useCms();
  const { favorites } = useFavorites();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

  const mobilePanel =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Навигация по сайту"
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              width: '100vw',
              height: '100dvh',
              zIndex: 9999,
              opacity: 1,
              backgroundColor: '#ffffff',
              backdropFilter: 'none',
              WebkitBackdropFilter: 'none',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
            }}
            className="lg:hidden"
          >
            {/* Шапка внутри открытой панели с кнопкой закрытия */}
            <div
              style={{
                backgroundColor: '#ffffff',
                opacity: 1,
                borderBottom: '1px solid #ede9fe',
              }}
              className="px-4 h-16 flex items-center justify-between shrink-0"
            >
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 min-w-0"
              >
                <div
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #4c1d95)' }}
                  className="w-10 h-10 rounded-2xl text-white flex items-center justify-center shrink-0"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-base font-black text-brand-ink truncate">
                    {brandInfo.name}
                  </div>
                  <div className="text-[11px] text-brand-muted truncate">
                    Разделы сайта
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileOpen(false);
                }}
                aria-label="Закрыть меню"
                style={{ backgroundColor: '#7c3aed', color: '#ffffff', opacity: 1 }}
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 active:scale-95 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Пункты меню и контакты */}
            <div
              style={{ backgroundColor: '#ffffff', opacity: 1 }}
              className="flex-1 px-4 py-5 flex flex-col justify-between gap-6"
            >
              <nav className="space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? '#7c3aed' : '#f5f3ff',
                      color: isActive ? '#ffffff' : '#1e1b4b',
                      border: isActive ? '1px solid #7c3aed' : '1px solid #ddd6fe',
                      opacity: 1,
                    })}
                    className="flex items-center justify-between w-full px-5 py-4 rounded-2xl text-base font-extrabold"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-5 h-5 opacity-75" />
                  </NavLink>
                ))}

                <Link
                  to="/catalog?favorites=1"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    backgroundColor: '#fdf4ff',
                    color: '#6b21a8',
                    border: '1px solid #f0abfc',
                    opacity: 1,
                  }}
                  className="flex items-center justify-between w-full px-5 py-3.5 rounded-2xl text-sm font-bold"
                >
                  <span className="inline-flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    <span>Избранное</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-xs font-black">
                    {favorites.length}
                  </span>
                </Link>
              </nav>

              <div className="pt-4 border-t border-brand-lavender space-y-3 pb-8">
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    opacity: 1,
                  }}
                  className="rounded-2xl p-4 space-y-1"
                >
                  <div className="text-xs font-semibold text-brand-muted">
                    Контакты агентства
                  </div>
                  <a
                    href={brandInfo.phoneHref}
                    className="block text-lg font-black text-brand-ink"
                  >
                    {brandInfo.phoneDisplay}
                  </a>
                  <div className="text-xs text-brand-muted">
                    {brandInfo.fullAddress}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={brandInfo.telegramHref}
                    target="_blank"
                    rel="noreferrer"
                    style={{ backgroundColor: '#ede9fe', color: '#4c1d95', opacity: 1 }}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl font-bold text-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>Telegram</span>
                  </a>
                  <Link
                    to="/contacts"
                    onClick={() => setMobileOpen(false)}
                    style={{ backgroundColor: '#7c3aed', color: '#ffffff', opacity: 1 }}
                    className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl font-bold text-sm"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Написать</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header
        style={{ backgroundColor: '#ffffff', opacity: 1, zIndex: 50 }}
        className="sticky top-0 border-b border-brand-lilac/80"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-brand-violet to-brand-deep text-white flex items-center justify-center shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black tracking-tight text-brand-ink truncate">
                  {brandInfo.name}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-brand-violet">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-violet" />
                  Агентство недвижимости
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-brand-muted truncate max-w-[165px] sm:max-w-[260px]">
                <span className="sm:hidden">Недвижимость • {brandInfo.city}</span>
                <span className="hidden sm:inline">{brandInfo.fullName}</span>
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 bg-brand-bg/90 p-1.5 rounded-2xl border border-brand-lilac/80">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand-violet text-white shadow-sm'
                      : 'text-brand-ink hover:text-brand-violet hover:bg-white/80'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/catalog?favorites=1"
              aria-label="Избранное"
              className="relative w-10 h-10 rounded-2xl bg-brand-lavender/70 hover:bg-brand-lavender text-brand-deep flex items-center justify-center transition-colors"
            >
              <Heart className="w-4 h-4" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-brand-violet text-white text-[10px] font-extrabold flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <a
              href={brandInfo.phoneHref}
              className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-ink hover:text-brand-violet transition-colors"
            >
              <span className="w-9 h-9 rounded-2xl bg-brand-lavender text-brand-violet flex items-center justify-center">
                <Phone className="w-4 h-4" />
              </span>
              <span>{brandInfo.phoneDisplay}</span>
            </a>

            <Link
              to="/contacts"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Написать нам</span>
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={brandInfo.phoneHref}
              aria-label="Позвонить"
              className="w-10 h-10 rounded-full bg-brand-lavender text-brand-violet flex items-center justify-center active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileOpen}
              className="w-10 h-10 rounded-full bg-brand-violet text-white flex items-center justify-center shadow-sm active:scale-95 transition-transform"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobilePanel}
    </>
  );
};
