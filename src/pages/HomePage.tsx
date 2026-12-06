import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Send,
  MapPin,
  Quote,
  Sparkles,
  CheckCircle2,
  Heart,
} from 'lucide-react';
import { PropertyCategory, DealType } from '../data/properties';
import { useCms } from '../context/CmsContext';
import {
  SlideUpText,
  FadeInBlock,
  ParallaxMedia,
  StackedCardItem,
} from '../components/MotionPrimitives';
import {
  AnimatedKeysIcon,
  AnimatedHouseIcon,
  AnimatedDocsIcon,
  AnimatedHeartStarIcon,
  StarSparkle,
  OrganicFloralShape,
} from '../components/BrandIcons';
import { SmartImage } from '../components/SmartImage';
import { StoriesSection } from '../components/StoryViewer';
import { PropertyCard } from '../components/PropertyCard';
import { PropertyCardSkeleton, ServiceCardSkeleton } from '../components/Skeletons';
import { ContactEmailForm } from '../components/ContactEmailForm';
import { OfficeMap } from '../components/OfficeMap';

const CATEGORIES: PropertyCategory[] = ['Квартиры', 'Жилые дома', 'Участки', 'Общежития'];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { brandInfo, heroTexts, properties, founders, services, reviews, isLoading } = useCms();

  const [dealType, setDealType] = useState<DealType>('Купить');
  const [category, setCategory] = useState<string>('');
  const [priceFrom, setPriceFrom] = useState('');
  const [priceTo, setPriceTo] = useState('');
  const [rooms, setRooms] = useState('');
  const [areaFrom, setAreaFrom] = useState('');
  const [areaTo, setAreaTo] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (dealType) params.set('deal', dealType);
    if (category) params.set('category', category);
    if (priceFrom) params.set('priceFrom', priceFrom);
    if (priceTo) params.set('priceTo', priceTo);
    if (rooms) params.set('rooms', rooms);
    if (areaFrom) params.set('areaFrom', areaFrom);
    if (areaTo) params.set('areaTo', areaTo);
    navigate(`/catalog?${params.toString()}`);
  };

  const renderServiceIcon = (type: string) => {
    switch (type) {
      case 'documents':
        return <AnimatedDocsIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
      case 'mortgage':
        return <AnimatedKeysIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
      case 'guardianship':
        return <AnimatedHeartStarIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
      default:
        return <AnimatedHouseIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
    }
  };

  const featuredProperties = properties.slice(0, 8);
  const firstFounder = founders[0];
  const secondFounder = founders[1] || founders[0];

  return (
    <div>
      {/* 1. ЭМОЦИОНАЛЬНЫЙ HERO */}
      <section className="hero-gradient relative overflow-hidden pt-6 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-12 border-b border-brand-lilac/60">
        <OrganicFloralShape className="hidden sm:block pointer-events-none absolute -top-12 right-4 w-72 h-72 opacity-60" />
        <StarSparkle className="hidden sm:block pointer-events-none absolute top-14 left-8 w-5 h-5 text-brand-violet/35" />

        <div className="max-w-container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-8 sm:mb-10">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/90 backdrop-blur-sm border border-brand-lilac shadow-sm text-[11px] sm:text-sm font-bold text-brand-deep">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-violet shrink-0" />
                <span>{heroTexts.heroBadge}</span>
              </div>

              <SlideUpText
                as="h1"
                text={heroTexts.heroTitle}
                highlightWords={['свой', 'дом', 'заботой']}
                className="text-[28px] sm:text-5xl lg:text-[48px] font-extrabold text-brand-ink leading-[1.15] tracking-tight"
              />

              <FadeInBlock delay={0.14} className="space-y-3">
                <p className="text-sm sm:text-lg text-brand-ink/85 max-w-2xl leading-relaxed font-medium">
                  {heroTexts.heroSubtitle}
                </p>
                <p className="text-xs sm:text-base text-brand-muted max-w-2xl leading-relaxed">
                  {heroTexts.heroDescription}
                </p>
              </FadeInBlock>

              <FadeInBlock delay={0.22} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/catalog"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm sm:text-base shadow-lg shadow-brand-violet/25 transition-all"
                >
                  <span>Смотреть объекты</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={brandInfo.telegramHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-2xl bg-white hover:bg-brand-lavender text-brand-ink font-bold text-sm sm:text-base border border-brand-lilac transition-colors"
                >
                  <Send className="w-4 h-4 text-brand-violet" />
                  <span>Написать в Telegram</span>
                </a>
              </FadeInBlock>
            </div>

            {firstFounder && secondFounder && (
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-md lg:max-w-none space-y-3.5 sm:space-y-4">
                  <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
                    <div className="col-span-7">
                      <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden border-[3px] sm:border-4 border-white shadow-editorial aspect-[3/4] bg-brand-lavender">
                        <SmartImage
                          src={heroTexts.heroMainPhoto || firstFounder.photo}
                          alt={firstFounder.name}
                          priority
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/45 to-transparent p-3.5 sm:p-4 pt-8 text-white">
                          <div className="text-xs sm:text-base font-extrabold leading-tight">
                            {firstFounder.name}
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-brand-lilac mt-0.5">
                            Основательница «{brandInfo.name}»
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-span-5">
                      <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden border-[3px] sm:border-4 border-white shadow-editorial aspect-[3/4] bg-brand-pink">
                        <SmartImage
                          src={heroTexts.heroSecondPhoto || secondFounder.photo}
                          alt={secondFounder.name}
                          priority
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/45 to-transparent p-3 sm:p-3.5 pt-7 text-white">
                          <div className="text-[11px] sm:text-sm font-extrabold leading-tight">
                            {secondFounder.name}
                          </div>
                          <div className="text-[9px] sm:text-[10px] text-brand-pink mt-0.5">
                            Ипотека и подбор
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 border border-brand-lilac shadow-editorial flex items-start sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-brand-lavender text-brand-violet flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div className="text-xs leading-relaxed">
                        <span className="font-extrabold text-brand-ink block">
                          Бережно за руку через всю сделку
                        </span>
                        <span className="text-brand-muted block mt-0.5">
                          Переживаем за ваш переезд как за свой • {brandInfo.fullAddress}
                        </span>
                      </div>
                    </div>
                    <span className="text-[11px] font-extrabold text-brand-violet bg-brand-lavender px-3 py-1.5 rounded-xl shrink-0">
                      100% жильё
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Панель поиска */}
          <FadeInBlock delay={0.25}>
            <form
              onSubmit={handleHeroSearch}
              className="bg-white rounded-3xl p-4 sm:p-6 shadow-editorial border border-brand-lilac/90"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-brand-lavender">
                <div className="inline-flex p-1 rounded-2xl bg-brand-bg border border-brand-lilac/70 self-start">
                  {(['Купить', 'Снять'] as DealType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setDealType(type)}
                      className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                        dealType === type
                          ? 'bg-brand-violet text-white shadow-sm'
                          : 'text-brand-muted hover:text-brand-ink'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                  <button
                    type="button"
                    onClick={() => setCategory('')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                      category === ''
                        ? 'bg-brand-deep text-white'
                        : 'bg-brand-lavender/70 text-brand-deep hover:bg-brand-lilac'
                    }`}
                  >
                    Все объекты
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                        category === cat
                          ? 'bg-brand-deep text-white'
                          : 'bg-brand-lavender/70 text-brand-deep hover:bg-brand-lilac'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                <div className="lg:col-span-3">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1">
                    Категория жилья
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-3 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm font-semibold text-brand-ink focus:outline-none focus:border-brand-violet"
                  >
                    <option value="">Любая жилая категория</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1">
                    Цена, ₽
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      value={priceFrom}
                      onChange={(e) => setPriceFrom(e.target.value)}
                      placeholder="От"
                      className="w-full px-3 py-3 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                    />
                    <input
                      type="number"
                      min={0}
                      value={priceTo}
                      onChange={(e) => setPriceTo(e.target.value)}
                      placeholder="До"
                      className="w-full px-3 py-3 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                    />
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1">
                    Комнаты
                  </label>
                  <select
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm font-semibold text-brand-ink focus:outline-none focus:border-brand-violet"
                  >
                    <option value="">Любое</option>
                    <option value="1">1 комната</option>
                    <option value="2">2 комнаты</option>
                    <option value="3">3 комнаты</option>
                    <option value="4">4+ комнат</option>
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1">
                    Площадь, м²
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      min={0}
                      value={areaFrom}
                      onChange={(e) => setAreaFrom(e.target.value)}
                      placeholder="От"
                      className="w-full px-2.5 py-3 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                    />
                    <input
                      type="number"
                      min={0}
                      value={areaTo}
                      onChange={(e) => setAreaTo(e.target.value)}
                      placeholder="До"
                      className="w-full px-2.5 py-3 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2 lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm shadow-md shadow-brand-violet/25 transition-all"
                  >
                    <Search className="w-4 h-4" />
                    <span>Показать объекты</span>
                  </button>
                </div>
              </div>
            </form>
          </FadeInBlock>
        </div>
      </section>

      {/* 2. СЕКЦИЯ «СТОРИСЫ» */}
      <section className="py-6 sm:py-8 lg:py-10">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <FadeInBlock>
            <StoriesSection />
          </FadeInBlock>
        </div>
      </section>

      {/* 3. НОВЫЕ ОБЪЯВЛЕНИЯ + СКЕЛЕТОНЫ */}
      <section className="pt-4 pb-10 sm:pt-6 sm:pb-14">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
                Собственная проверенная база
              </span>
              <SlideUpText
                as="h2"
                text="Новые объявления жилой недвижимости"
                className="text-2xl sm:text-4xl font-extrabold text-brand-ink mb-2"
              />
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                Мы ищем для вас не просто стены и квадратные метры, а тёплое место, куда после долгого дня захочется возвращаться всей семьёй.
              </p>
            </div>

            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-brand-lavender text-brand-deep font-bold text-sm border border-brand-lilac transition-colors self-start sm:self-auto shrink-0"
            >
              <span>Весь каталог ({properties.length})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {isLoading
              ? Array.from({ length: 8 }).map((_, idx) => <PropertyCardSkeleton key={idx} />)
              : featuredProperties.map((property, index) => (
                  <FadeInBlock key={property.id} delay={(index % 4) * 0.05} className="h-full">
                    <PropertyCard property={property} />
                  </FadeInBlock>
                ))}
          </div>
        </div>
      </section>

      {/* 4. НАШИ УСЛУГИ */}
      <section className="py-14 sm:py-16 lg:py-24 bg-gradient-to-b from-brand-bg via-brand-lavender/45 to-brand-bg">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
                Мы рядом, мы разберёмся, мы поможем
              </span>
              <SlideUpText
                as="h2"
                text="Наши услуги — от чистых документов до ключей от дома"
                className="text-2xl sm:text-4xl font-extrabold text-brand-ink leading-tight mb-2.5"
              />
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                Даже если кажется, что в бумагах полный хаос, сроки горят и ситуация зашла в тупик — просто выдохните. Мы рядом, во всём разберёмся и спокойно доведём дело до счастливого финала.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm shadow-md shadow-brand-violet/20 transition-all self-start md:self-auto shrink-0"
            >
              <span>Все услуги подробно</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {isLoading
              ? Array.from({ length: 4 }).map((_, idx) => <ServiceCardSkeleton key={idx} />)
              : services.map((service, idx) => (
                  <StackedCardItem key={service.id} index={idx} total={services.length}>
                    <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-8 lg:p-10 border border-brand-lilac shadow-editorial flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
                      <div className="flex items-start gap-4 sm:gap-5">
                        <div className="shrink-0">{renderServiceIcon(service.iconType)}</div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-brand-lavender text-brand-violet">
                              Направление {service.number}
                            </span>
                            <span className="text-xs font-semibold text-brand-muted">
                              {service.timeline}
                            </span>
                          </div>
                          <h3 className="text-lg sm:text-2xl font-extrabold text-brand-ink mb-2">
                            {service.title}
                          </h3>
                          <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-xl">
                            {service.shortDesc}
                          </p>
                        </div>
                      </div>

                      <Link
                        to="/services"
                        className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-brand-lavender hover:bg-brand-violet text-brand-deep hover:text-white font-bold text-sm transition-colors shrink-0"
                      >
                        <span>Подробнее</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </StackedCardItem>
                ))}
          </div>
        </div>
      </section>

      {/* 5. НАША КОМАНДА */}
      {firstFounder && secondFounder && (
        <section className="py-14 sm:py-16 lg:py-24">
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-10 sm:mb-12">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
                Люди, которым доверяют семьи
              </span>
              <SlideUpText
                as="h2"
                text="Две основательницы, которые ведут каждую сделку лично"
                className="text-2xl sm:text-4xl font-extrabold text-brand-ink leading-tight mb-3"
              />
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                Для нас нет «чужих» сделок и холодных шаблонов. Мы искренне радуемся, когда в вашем новом доме впервые загорается свет, и остаёмся на связи даже после вручения ключей, если вдруг понадобится добрый совет.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
              <FadeInBlock className="lg:col-span-7">
                <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-7 border border-brand-lilac shadow-editorial">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] mb-5 sm:mb-6 bg-brand-lavender">
                    <ParallaxMedia offset={12} className="w-full h-full">
                      <SmartImage
                        src={firstFounder.photo}
                        alt={firstFounder.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </ParallaxMedia>
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/85 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 sm:bottom-7 sm:left-7 sm:right-7">
                      <span className="inline-block px-3 py-1 rounded-full bg-brand-violet text-white text-[11px] sm:text-xs font-bold mb-1.5">
                        Философия {brandInfo.name}
                      </span>
                      <p className="text-base sm:text-2xl font-extrabold text-white leading-snug">
                        «Помогаем найти не просто дом, а своё место, где спокойно и тепло всей семье»
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl sm:text-3xl font-extrabold text-brand-ink">
                        {firstFounder.name}
                      </h3>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-lavender text-brand-deep">
                        {firstFounder.experience}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-brand-violet">
                      {firstFounder.role}
                    </div>
                    <blockquote className="p-4 rounded-2xl bg-brand-bg border-l-4 border-brand-violet text-sm sm:text-base italic text-brand-ink/90 leading-relaxed">
                      «{firstFounder.quote}»
                    </blockquote>
                  </div>
                </div>
              </FadeInBlock>

              <FadeInBlock delay={0.12} className="lg:col-span-5 lg:mt-10">
                <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-7 border border-brand-lilac shadow-editorial">
                  <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/4] mb-5 sm:mb-6 bg-brand-pink">
                    <ParallaxMedia offset={12} className="w-full h-full">
                      <SmartImage
                        src={secondFounder.photo}
                        alt={secondFounder.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </ParallaxMedia>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-brand-ink">
                        {secondFounder.name}
                      </h3>
                      <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-pink text-brand-plum">
                        {secondFounder.experience}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-brand-violet">
                      {secondFounder.role}
                    </div>
                    <blockquote className="p-4 rounded-2xl bg-brand-bg border-l-4 border-pink-400 text-sm italic text-brand-ink/90 leading-relaxed">
                      «{secondFounder.quote}»
                    </blockquote>

                    <div className="pt-2">
                      <Link
                        to="/about"
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-brand-violet hover:text-brand-deep transition-colors"
                      >
                        <span>Подробнее об агентстве и нашем подходе</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeInBlock>
            </div>
          </div>
        </section>
      )}

      {/* 6. ОТЗЫВЫ */}
      {reviews.length > 0 && (
        <section className="py-14 sm:py-16 lg:py-24 bg-gradient-to-b from-brand-lavender/40 via-brand-pink/25 to-brand-bg">
          <div className="max-w-container mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
                  Истории переездов и решённых вопросов
                </span>
                <SlideUpText
                  as="h2"
                  text="Самое ценное — ваше доверие и спокойствие"
                  className="text-2xl sm:text-4xl font-extrabold text-brand-ink"
                />
              </div>
              <p className="text-xs text-brand-muted max-w-sm bg-white/85 px-4 py-2.5 rounded-2xl border border-brand-lilac/70 leading-relaxed">
                * Реальные и типовые семейные ситуации, с которыми клиенты обращаются в агентство «{brandInfo.name}».
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
              {reviews.slice(0, 4).map((rev, idx) => {
                const spanClass = idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
                const cardStyle =
                  idx === 1
                    ? 'bg-gradient-to-br from-brand-pink/70 to-white border-pink-200/80'
                    : idx === 2
                    ? 'bg-gradient-to-br from-brand-lavender to-white border-brand-lilac'
                    : 'bg-white border-brand-lilac';

                return (
                  <FadeInBlock key={rev.id} delay={idx * 0.06} className={spanClass}>
                    <div
                      className={`h-full rounded-3xl sm:rounded-4xl p-6 sm:p-8 border shadow-card flex flex-col justify-between ${cardStyle}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-brand-violet text-white">
                            {rev.tag}
                          </span>
                          <Quote className="w-6 h-6 text-brand-lilac" />
                        </div>
                        <p className="text-sm sm:text-base text-brand-ink leading-relaxed mb-5">
                          «{rev.text}»
                        </p>
                      </div>
                      <div className="pt-4 border-t border-brand-lavender flex items-center justify-between gap-2">
                        <div>
                          <div className="font-extrabold text-sm sm:text-base text-brand-ink">
                            {rev.author}
                          </div>
                          <div className="text-xs text-brand-violet font-semibold">
                            {rev.situation}
                          </div>
                        </div>
                        <span className="text-xs text-brand-muted shrink-0">{rev.date}</span>
                      </div>
                    </div>
                  </FadeInBlock>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. ФОРМА ПО ПОЧТЕ + КАРТА ОФИСА */}
      <section id="email-form" className="pt-10 sm:pt-12 lg:pt-16">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <FadeInBlock className="lg:col-span-6">
              <ContactEmailForm
                compact
                title="Не оставайтесь со своими тревогами один на один — напишите нам"
                subtitle="Даже если вы пока не знаете, с чего начать: просто опишите вашу ситуацию. Мы рядом, поддержим, всё разложим по полочкам и подскажем самый спокойный путь."
              />
            </FadeInBlock>

            <FadeInBlock delay={0.1} className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-6 border border-brand-lilac shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-brand-violet inline-flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
                      <span>Заходите на чашку чая без спешки</span>
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-brand-ink flex items-center gap-2 mt-1">
                      <MapPin className="w-5 h-5 text-brand-violet shrink-0" />
                      <span>{brandInfo.fullAddress}</span>
                    </h3>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-brand-lavender text-brand-deep text-xs font-bold">
                    {brandInfo.landmark}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-brand-muted mb-3">{brandInfo.workingHours}</p>
                <div className="flex flex-wrap gap-3 text-sm font-bold">
                  <a
                    href={brandInfo.phoneHref}
                    className="inline-flex items-center gap-1.5 text-brand-violet hover:underline"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{brandInfo.phoneDisplay}</span>
                  </a>
                  <span className="text-brand-lilac">•</span>
                  <a
                    href={brandInfo.telegramHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-deep hover:underline"
                  >
                    <Send className="w-4 h-4" />
                    <span>{brandInfo.telegramHandle}</span>
                  </a>
                </div>
              </div>

              <OfficeMap mode="office" heightClass="h-[340px] sm:h-[370px]" />
            </FadeInBlock>
          </div>
        </div>
      </section>
    </div>
  );
};
