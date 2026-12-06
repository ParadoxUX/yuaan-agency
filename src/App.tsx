import React, { Suspense, useEffect, lazy } from 'react';
import { CmsProvider } from './context/CmsContext';
import { PageLoadingSkeleton } from './components/Skeletons';
import { useLocation, HashRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { FavoritesProvider } from './context/FavoritesContext';
import { Layout } from './components/Layout';

function HashScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
}
// Ленивая загрузка страниц (Code Splitting) для мгновенного старта на мобильных
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CatalogPage = lazy(() => import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage })));
const PropertyDetailPage = lazy(() =>
  import('./pages/PropertyDetailPage').then((m) => ({ default: m.PropertyDetailPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactsPage = lazy(() =>
  import('./pages/ContactsPage').then((m) => ({ default: m.ContactsPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
};

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center px-4">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 rounded-full border-4 border-brand-lilac border-t-brand-violet animate-spin" />
      <span className="text-xs font-bold text-brand-muted">Загружаем страницу...</span>
    </div>
  </div>
);


class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error?.message || 'Ошибка отображения страницы' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-6 border border-brand-lilac shadow-card text-center space-y-4">
            <h2 className="text-xl font-extrabold text-brand-ink">Не удалось открыть страницу</h2>
            <p className="text-sm text-brand-muted">{this.state.message}</p>
            <a
              href="/"
              className="inline-block px-5 py-3 rounded-2xl bg-brand-violet text-white font-bold text-sm"
            >
              Вернуться на главную
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <FavoritesProvider>
        <CmsProvider>
      <HashRouter>
      <HashScrollHandler />
          <ScrollToTop />
          <Layout>
            <Suspense fallback={<PageLoader />}>
              <AppErrorBoundary>
        <Suspense fallback={<PageLoadingSkeleton />}>
          <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/catalog" element={<CatalogPage />} />
                <Route path="/property/:id" element={<PropertyDetailPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contacts" element={<ContactsPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
        </Suspense>
        </AppErrorBoundary>
            </Suspense>
          </Layout>
        </HashRouter>
    </CmsProvider>
      </FavoritesProvider>
    </MotionConfig>
  );
};

export default App;
