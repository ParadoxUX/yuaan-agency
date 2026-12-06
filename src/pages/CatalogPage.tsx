import { useCms } from '../context/CmsContext';
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  LayoutGrid,
  List,
  Map as MapIcon,
  SlidersHorizontal,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Heart,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { PropertyCategory } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { OfficeMap } from '../components/OfficeMap';
import { SlideUpText } from '../components/MotionPrimitives';
import { useFavorites } from '../context/FavoritesContext';

const CATEGORIES: PropertyCategory[] = ['Квартиры', 'Жилые дома', 'Участки', 'Общежития'];
const ITEMS_PER_PAGE = 9;

export const CatalogPage: React.FC = () => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useFavorites();

  const [dealType, setDealType] = useState<string>(searchParams.get('deal') || '');
  const [category, setCategory] = useState<string>(searchParams.get('category') || '');
  const [priceFrom, setPriceFrom] = useState<string>(searchParams.get('priceFrom') || '');
  const [priceTo, setPriceTo] = useState<string>(searchParams.get('priceTo') || '');
  const [rooms, setRooms] = useState<string>(searchParams.get('rooms') || '');
  const [areaFrom, setAreaFrom] = useState<string>(searchParams.get('areaFrom') || '');
  const [areaTo, setAreaTo] = useState<string>(searchParams.get('areaTo') || '');
  const [district, setDistrict] = useState<string>(searchParams.get('district') || '');
  const [mortgageOnly, setMortgageOnly] = useState<boolean>(searchParams.get('mortgage') === '1');
  const [guardianshipOnly, setGuardianshipOnly] = useState<boolean>(
    searchParams.get('guardianship') === '1'
  );
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(
    searchParams.get('favorites') === '1'
  );

  // На мобильных дополнительные фильтры свёрнуты, чтобы сразу показывать выдачу
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  const [sortBy, setSortBy] = useState<'newest' | 'cheap' | 'expensive'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'map'>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    setDealType(searchParams.get('deal') || '');
    setCategory(searchParams.get('category') || '');
    setPriceFrom(searchParams.get('priceFrom') || '');
    setPriceTo(searchParams.get('priceTo') || '');
    setRooms(searchParams.get('rooms') || '');
    setAreaFrom(searchParams.get('areaFrom') || '');
    setAreaTo(searchParams.get('areaTo') || '');
    setFavoritesOnly(searchParams.get('favorites') === '1');
    setCurrentPage(1);
  }, [searchParams]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (priceFrom) count++;
    if (priceTo) count++;
    if (rooms) count++;
    if (areaFrom) count++;
    if (areaTo) count++;
    if (district) count++;
    if (mortgageOnly) count++;
    if (guardianshipOnly) count++;
    return count;
  }, [priceFrom, priceTo, rooms, areaFrom, areaTo, district, mortgageOnly, guardianshipOnly]);

  const districts = useMemo(() => {
    return Array.from(new Set(PROPERTIES.map((p) => p.district)));
  }, []);

  const filteredProperties = useMemo(() => {
    const result = PROPERTIES.filter((item) => {
      if (dealType && item.dealType !== dealType) return false;
      if (category && item.category !== category) return false;
      if (priceFrom && item.price < Number(priceFrom)) return false;
      if (priceTo && item.price > Number(priceTo)) return false;
      if (rooms) {
        if (rooms === '4') {
          if (item.rooms < 4) return false;
        } else if (item.rooms !== Number(rooms)) {
          return false;
        }
      }
      if (areaFrom && item.area < Number(areaFrom)) return false;
      if (areaTo && item.area > Number(areaTo)) return false;
      if (district && item.district !== district) return false;
      if (mortgageOnly && !item.mortgageReady) return false;
      if (guardianshipOnly && !item.guardianshipReady) return false;
      if (favoritesOnly && !favorites.includes(item.id)) return false;
      return true;
    });

    if (sortBy === 'cheap') {
      return [...result].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'expensive') {
      return [...result].sort((a, b) => b.price - a.price);
    }
    return [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }, [
    dealType,
    category,
    priceFrom,
    priceTo,
    rooms,
    areaFrom,
    areaTo,
    district,
    mortgageOnly,
    guardianshipOnly,
    favoritesOnly,
    favorites,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / ITEMS_PER_PAGE));
  const paginatedProperties = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProperties.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProperties, currentPage]);

  const resetFilters = () => {
    setDealType('');
    setCategory('');
    setPriceFrom('');
    setPriceTo('');
    setRooms('');
    setAreaFrom('');
    setAreaTo('');
    setDistrict('');
    setMortgageOnly(false);
    setGuardianshipOnly(false);
    setFavoritesOnly(false);
    setCurrentPage(1);
    setSearchParams({});
  };

  return (
    <div className="pt-6 sm:pt-8 pb-16">
      <div className="max-w-container mx-auto px-4 sm:px-6">
        <div className="mb-6 sm:mb-8">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
            Только частная жилая недвижимость • База ЮАН
          </span>
          <SlideUpText
            as="h1"
            text="Каталог проверенных квартир, домов и участков"
            className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-brand-ink leading-tight"
          />
        </div>

        {/* Панель фильтров */}
        <div className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-7 border border-brand-lilac shadow-editorial mb-6 sm:mb-8">
          {/* Верхний ряд: Купить/Снять + Категории */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 lg:pb-5 lg:mb-5 lg:border-b border-brand-lavender">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex p-1 rounded-2xl bg-brand-bg border border-brand-lilac/70">
                  {(['', 'Купить', 'Снять'] as const).map((type) => (
                    <button
                      key={type || 'all'}
                      type="button"
                      onClick={() => {
                        setDealType(type);
                        setCurrentPage(1);
                      }}
                      className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                        dealType === type
                          ? 'bg-brand-violet text-white shadow-sm'
                          : 'text-brand-muted hover:text-brand-ink'
                      }`}
                    >
                      {type || 'Все'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setFavoritesOnly((v) => !v);
                    setCurrentPage(1);
                  }}
                  className={`lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    favoritesOnly
                      ? 'bg-pink-500 text-white border-pink-500'
                      : 'bg-brand-pink/50 text-brand-plum border-pink-200'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-white' : ''}`} />
                  <span>{favorites.length}</span>
                </button>
              </div>

              {/* Свайпаемые категории на мобильных */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                <button
                  type="button"
                  onClick={() => {
                    setCategory('');
                    setCurrentPage(1);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                    category === ''
                      ? 'bg-brand-deep text-white'
                      : 'bg-brand-lavender/70 text-brand-deep hover:bg-brand-lilac'
                  }`}
                >
                  Все категории
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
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

            <button
              type="button"
              onClick={() => {
                setFavoritesOnly((v) => !v);
                setCurrentPage(1);
              }}
              className={`hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                favoritesOnly
                  ? 'bg-pink-500 text-white border-pink-500'
                  : 'bg-brand-pink/50 text-brand-plum border-pink-200 hover:bg-brand-pink'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favoritesOnly ? 'fill-white' : ''}`} />
              <span>Избранное ({favorites.length})</span>
            </button>
          </div>

          {/* Кнопка раскрытия детальных фильтров на мобильных */}
          <div className="lg:hidden pt-3 border-t border-brand-lavender">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-xs font-extrabold text-brand-ink"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-violet" />
                <span>Цена, комнаты, площадь, ипотека / опека</span>
                {activeFiltersCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-brand-violet text-white text-[10px]">
                    {activeFiltersCount}
                  </span>
                )}
              </span>
              {mobileFiltersOpen ? (
                <ChevronUp className="w-4 h-4 text-brand-violet" />
              ) : (
                <ChevronDown className="w-4 h-4 text-brand-violet" />
              )}
            </button>
          </div>

          {/* Детальные фильтры (всегда открыты на десктопе, раскрываются на телефоне) */}
          <div className={`${mobileFiltersOpen ? 'block mt-4' : 'hidden'} lg:block`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 mb-5">
              <div className="lg:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Цена, ₽
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={0}
                    value={priceFrom}
                    onChange={(e) => {
                      setPriceFrom(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="От"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                  />
                  <input
                    type="number"
                    min={0}
                    value={priceTo}
                    onChange={(e) => {
                      setPriceTo(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="До"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                  />
                </div>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Количество комнат
                </label>
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { val: '', label: 'Все' },
                    { val: '1', label: '1' },
                    { val: '2', label: '2' },
                    { val: '3', label: '3' },
                    { val: '4', label: '4+' },
                  ].map((r) => (
                    <button
                      key={r.val || 'all'}
                      type="button"
                      onClick={() => {
                        setRooms(r.val);
                        setCurrentPage(1);
                      }}
                      className={`py-2.5 rounded-xl text-xs font-extrabold border transition-colors ${
                        rooms === r.val
                          ? 'bg-brand-violet text-white border-brand-violet'
                          : 'bg-brand-bg text-brand-ink border-brand-lilac hover:border-brand-violet'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Площадь, м²
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={0}
                    value={areaFrom}
                    onChange={(e) => {
                      setAreaFrom(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="От"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                  />
                  <input
                    type="number"
                    min={0}
                    value={areaTo}
                    onChange={(e) => {
                      setAreaTo(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="До"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm text-brand-ink focus:outline-none focus:border-brand-violet"
                  />
                </div>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-muted mb-1.5">
                  Район
                </label>
                <select
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-base sm:text-sm font-semibold text-brand-ink focus:outline-none focus:border-brand-violet"
                >
                  <option value="">Все районы</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-brand-lavender">
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={mortgageOnly}
                    onChange={(e) => {
                      setMortgageOnly(e.target.checked);
                      setCurrentPage(1);
                    }}
                    className="w-4 h-4 rounded accent-brand-violet"
                  />
                  <span className="text-sm font-bold text-brand-ink">Подходит под ипотеку</span>
                </label>

                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={guardianshipOnly}
                    onChange={(e) => {
                      setGuardianshipOnly(e.target.checked);
                      setCurrentPage(1);
                    }}
                    className="w-4 h-4 rounded accent-brand-violet"
                  />
                  <span className="text-sm font-bold text-brand-ink">
                    Возможна опека / маткапитал
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-muted hover:text-brand-violet transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Сбросить фильтры</span>
              </button>
            </div>
          </div>
        </div>

        {/* Панель управления выдачей */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 text-sm font-bold text-brand-ink">
            <span>
              Найдено: <span className="text-brand-violet">{filteredProperties.length}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'cheap' | 'expensive')}
              aria-label="Сортировка"
              className="px-3.5 py-2.5 rounded-2xl bg-white border border-brand-lilac text-xs sm:text-sm font-bold text-brand-ink focus:outline-none focus:border-brand-violet"
            >
              <option value="newest">Сначала новые</option>
              <option value="cheap">Дешевле</option>
              <option value="expensive">Дороже</option>
            </select>

            <div className="inline-flex p-1 rounded-2xl bg-white border border-brand-lilac">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-brand-violet text-white'
                    : 'text-brand-muted hover:text-brand-ink'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span className="hidden sm:inline">Плиткой</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  viewMode === 'list'
                    ? 'bg-brand-violet text-white'
                    : 'text-brand-muted hover:text-brand-ink'
                }`}
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">Списком</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  viewMode === 'map'
                    ? 'bg-brand-violet text-white'
                    : 'text-brand-muted hover:text-brand-ink'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                <span>На карте</span>
              </button>
            </div>
          </div>
        </div>

        {/* Выдача */}
        {filteredProperties.length === 0 ? (
          <div className="bg-white rounded-3xl sm:rounded-4xl p-8 sm:p-12 border border-brand-lilac text-center">
            <h3 className="text-lg sm:text-xl font-extrabold text-brand-ink mb-2">
              По выбранным параметрам объектов не найдено
            </h3>
            <p className="text-sm text-brand-muted max-w-md mx-auto mb-6">
              Попробуйте смягчить условия поиска или напишите нам на почту — мы подберём подходящий вариант из закрытых заявок собственников.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 rounded-2xl bg-brand-violet text-white font-bold text-sm"
            >
              Показать все объекты
            </button>
          </div>
        ) : viewMode === 'map' ? (
          <OfficeMap mode="catalog" properties={filteredProperties} heightClass="h-[440px] sm:h-[560px]" />
        ) : viewMode === 'list' ? (
          <div className="space-y-5">
            {paginatedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} layout="list" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {paginatedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} layout="grid" />
            ))}
          </div>
        )}

        {/* Пагинация */}
        {viewMode !== 'map' && totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-10 h-10 rounded-2xl bg-white border border-brand-lilac flex items-center justify-center text-brand-ink disabled:opacity-40 hover:border-brand-violet transition-colors"
              aria-label="Предыдущая страница"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-2xl font-extrabold text-sm transition-all ${
                  currentPage === page
                    ? 'bg-brand-violet text-white shadow-md shadow-brand-violet/25'
                    : 'bg-white border border-brand-lilac text-brand-ink hover:border-brand-violet'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-10 h-10 rounded-2xl bg-white border border-brand-lilac flex items-center justify-center text-brand-ink disabled:opacity-40 hover:border-brand-violet transition-colors"
              aria-label="Следующая страница"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
