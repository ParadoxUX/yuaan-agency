import { useCms } from '../context/CmsContext';
import { PageLoadingSkeleton } from '../components/Skeletons';
import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Phone,
  Mail,
  Heart,
  MapPin,
  Percent,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  DoorOpen,
  Layers,
  Trees,
  Images,
  X,
  ChevronLeft,
} from 'lucide-react';


import { useFavorites } from '../context/FavoritesContext';
import { SmartImage } from '../components/SmartImage';
import { OfficeMap } from '../components/OfficeMap';
import { PropertyCard } from '../components/PropertyCard';
import { ContactEmailForm } from '../components/ContactEmailForm';

export const PropertyDetailPage: React.FC = () => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
  if (isCmsLoading) return <PageLoadingSkeleton />;
const { id } = useParams<{ id: string }>();
  const { isFavorite, toggleFavorite } = useFavorites();
  const inquiryRef = useRef<HTMLDivElement>(null);

  const property = PROPERTIES.find((p) => p.id === id) || PROPERTIES[0];
  const realtor = FOUNDERS.find((f) => f.id === property.realtorId) || FOUNDERS[0];

  const [activePhoto, setActivePhoto] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const liked = isFavorite(property.id);

  const similarProperties = PROPERTIES.filter(
    (p) => p.id !== property.id && (p.category === property.category || p.dealType === property.dealType)
  ).slice(0, 4);

  const scrollToInquiry = () => {
    inquiryRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-5 sm:pt-6 pb-16">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Хлебные крошки" className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-brand-muted mb-5">
          <Link to="/" className="hover:text-brand-violet transition-colors">
            Главная
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-lilac" />
          <Link to="/catalog" className="hover:text-brand-violet transition-colors">
            Каталог
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-lilac" />
          <Link
            to={`/catalog?category=${encodeURIComponent(property.category)}`}
            className="hover:text-brand-violet transition-colors"
          >
            {property.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-brand-lilac" />
          <span className="text-brand-ink font-semibold line-clamp-1">{property.title}</span>
        </nav>

        {/* Заголовок объекта */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-lavender text-brand-deep">
                {property.dealType} • {property.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm text-brand-muted">
                <MapPin className="w-4 h-4 text-brand-violet shrink-0" />
                {property.district}, {property.address}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink leading-tight">
              {property.title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition-colors self-start ${
              liked
                ? 'bg-pink-50 border-pink-200 text-pink-600'
                : 'bg-white border-brand-lilac text-brand-ink hover:border-brand-violet'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-pink-500 text-pink-500' : ''}`} />
            <span>{liked ? 'В избранном' : 'Сохранить'}</span>
          </button>
        </div>

        {/* Основная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start mb-10 sm:mb-12">
          {/* Галерея */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-brand-lavender border border-brand-lilac shadow-card group">
              <SmartImage
                src={property.photos[activePhoto]}
                alt={property.title}
                priority
                className="w-full h-full object-cover cursor-pointer transition-transform duration-500 group-hover:scale-[1.02]"
                onClick={() => setLightboxOpen(true)}
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 inline-flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-white/95 hover:bg-white text-brand-ink font-bold text-xs sm:text-sm shadow-lg transition-all"
              >
                <Images className="w-4 h-4 text-brand-violet" />
                <span>Все фото ({property.photos.length})</span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              {property.photos.slice(0, 4).map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePhoto(idx)}
                  className={`relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[4/3] border-2 transition-all ${
                    activePhoto === idx
                      ? 'border-brand-violet ring-2 ring-brand-violet/25'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={photo}
                    alt={`${property.title} — фото ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Карточка цены и риелтора */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-7 border border-brand-lilac shadow-editorial space-y-5">
              <div>
                <div className="text-2xl sm:text-4xl font-extrabold text-brand-ink mb-3">
                  {property.priceLabel}
                </div>

                <div className="flex flex-wrap gap-2">
                  {property.mortgageReady && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-brand-lavender text-brand-deep">
                      <Percent className="w-3.5 h-3.5 text-brand-violet" />
                      Подходит под ипотеку
                    </span>
                  )}
                  {property.guardianshipReady && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-brand-pink text-brand-plum">
                      <ShieldCheck className="w-3.5 h-3.5 text-pink-600" />
                      Возможна опека
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3.5 sm:p-4 rounded-2xl bg-brand-bg border border-brand-lilac/70 text-sm">
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-4 h-4 text-brand-violet shrink-0" />
                  <div>
                    <div className="text-[11px] text-brand-muted">Площадь</div>
                    <div className="font-extrabold text-brand-ink">
                      {property.category === 'Участки'
                        ? `${property.landArea ?? 10} соток`
                        : `${property.area} м²`}
                    </div>
                  </div>
                </div>

                {property.category !== 'Участки' ? (
                  <div className="flex items-center gap-2">
                    <DoorOpen className="w-4 h-4 text-brand-violet shrink-0" />
                    <div>
                      <div className="text-[11px] text-brand-muted">Комнаты</div>
                      <div className="font-extrabold text-brand-ink">{property.rooms}-комн.</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Trees className="w-4 h-4 text-brand-violet shrink-0" />
                    <div>
                      <div className="text-[11px] text-brand-muted">Назначение</div>
                      <div className="font-extrabold text-brand-ink">ИЖС</div>
                    </div>
                  </div>
                )}

                {property.floor && (
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-brand-violet shrink-0" />
                    <div>
                      <div className="text-[11px] text-brand-muted">Этаж</div>
                      <div className="font-extrabold text-brand-ink">{property.floor}</div>
                    </div>
                  </div>
                )}

                {property.landArea && property.category === 'Жилые дома' && (
                  <div className="flex items-center gap-2">
                    <Trees className="w-4 h-4 text-brand-violet shrink-0" />
                    <div>
                      <div className="text-[11px] text-brand-muted">Участок</div>
                      <div className="font-extrabold text-brand-ink">{property.landArea} сот.</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-brand-lavender/80 to-brand-pink/50 border border-brand-lilac flex items-center gap-3.5">
                <SmartImage
                  src={realtor.photo}
                  alt={realtor.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover object-top border-2 border-white shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-violet">
                    Ведёт объект лично
                  </div>
                  <div className="font-extrabold text-sm sm:text-base text-brand-ink truncate">{realtor.name}</div>
                  <div className="text-xs text-brand-muted line-clamp-1">{realtor.role}</div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm shadow-lg shadow-brand-violet/25 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Узнать подробнее по почте</span>
                </button>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-brand-lavender hover:bg-brand-lilac text-brand-deep font-extrabold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Позвонить {BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Описание, инфраструктура, карта */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-14">
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-8 border border-brand-lilac shadow-card">
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-ink mb-3 sm:mb-4">Об объекте</h2>
              <p className="text-sm sm:text-base text-brand-ink/90 leading-relaxed mb-6">
                {property.description}
              </p>

              <h3 className="text-base sm:text-lg font-extrabold text-brand-ink mb-3">Почему стоит посмотреть</h3>
              <ul className="space-y-2.5">
                {(property.advantages || []).map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-brand-ink/90">
                    <CheckCircle2 className="w-5 h-5 text-brand-violet shrink-0 mt-0.5" />
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-8 border border-brand-lilac shadow-card">
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-ink mb-4">
                Инфраструктура и окружение
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(property.infrastructure || []).map((inf, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-2xl bg-brand-bg border border-brand-lilac/70 text-sm font-semibold text-brand-ink flex items-start gap-2.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-brand-violet mt-1.5 shrink-0" />
                    <span>{inf}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-ink mb-4">Расположение на карте</h2>
              <OfficeMap mode="property" property={property} heightClass="h-[320px] sm:h-[360px]" />
            </div>
          </div>

          <div ref={inquiryRef} className="lg:col-span-5">
            <ContactEmailForm
              compact
              title="Запросить документы и просмотр"
              subtitle={`Напишите нам по поводу объекта «${property.title}» — ответим на почту и договоримся об удобном времени.`}
              defaultSubject={`Вопрос по объекту: ${property.title} (${property.priceLabel})`}
            />
          </div>
        </div>

        {/* Похожие объекты */}
        {similarProperties.length > 0 && (
          <section className="pt-8 border-t border-brand-lilac/70">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mb-6">
              Похожие предложения
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {similarProperties.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Лайтбокс «Все фото» */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-brand-ink/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Закрыть галерею"
            className="fixed top-4 right-4 sm:top-5 sm:right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhoto((prev) => (prev === 0 ? property.photos.length - 1 : prev - 1));
            }}
            aria-label="Предыдущее фото"
            className="fixed left-3 sm:left-8 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full max-h-[82vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SmartImage
              src={property.photos[activePhoto]}
              alt={property.title}
              className="max-h-[72vh] w-auto rounded-2xl sm:rounded-3xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-sm font-bold text-white">
              Фото {activePhoto + 1} из {property.photos.length}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhoto((prev) => (prev === property.photos.length - 1 ? 0 : prev + 1));
            }}
            aria-label="Следующее фото"
            className="fixed right-3 sm:right-8 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
