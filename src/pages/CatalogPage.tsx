import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Home } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { DealType, PropertyCategory } from '../data/agencyData';
import { SearchFilterBox, FilterState } from '../components/SearchFilterBox';
import { MortgageCalculatorModal } from '../components/MortgageCalculatorModal';

export const CatalogPage: React.FC = () => {
  const { properties, contacts, incrementPropertyCall } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();
  const [visibleCount, setVisibleCount] = useState(5);
  const [calcOpen, setCalcOpen] = useState(false);

  const initialFilter: FilterState = {
    deal: searchParams.get('deal') === 'rent' ? 'rent' : 'buy',
    category: (searchParams.get('category') as PropertyCategory) || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    rooms: searchParams.get('rooms') ? Number(searchParams.get('rooms')) : null,
    floor: searchParams.get('floor') ? Number(searchParams.get('floor')) : null,
    minArea: searchParams.get('minArea') || '',
    maxArea: searchParams.get('maxArea') || '',
  };

  const [filter, setFilter] = useState<FilterState>(initialFilter);

  useEffect(() => {
    setFilter({
      deal: searchParams.get('deal') === 'rent' ? 'rent' : 'buy',
      category: (searchParams.get('category') as PropertyCategory) || '',
      minPrice: searchParams.get('minPrice') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      rooms: searchParams.get('rooms') ? Number(searchParams.get('rooms')) : null,
      floor: searchParams.get('floor') ? Number(searchParams.get('floor')) : null,
      minArea: searchParams.get('minArea') || '',
      maxArea: searchParams.get('maxArea') || '',
    });
    setVisibleCount(5);
  }, [searchParams]);

  const applyFilterToUrl = (next: FilterState) => {
    const params = new URLSearchParams();
    params.set('deal', next.deal);
    if (next.category) params.set('category', next.category);
    if (next.minPrice) params.set('minPrice', next.minPrice);
    if (next.maxPrice) params.set('maxPrice', next.maxPrice);
    if (next.rooms) params.set('rooms', String(next.rooms));
    if (next.floor) params.set('floor', String(next.floor));
    if (next.minArea) params.set('minArea', next.minArea);
    if (next.maxArea) params.set('maxArea', next.maxArea);
    setSearchParams(params);
  };

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (p.deal !== filter.deal) return false;
      if (filter.category && p.category !== filter.category) return false;
      if (filter.minPrice && p.price < Number(filter.minPrice)) return false;
      if (filter.maxPrice && p.price > Number(filter.maxPrice)) return false;
      if (filter.rooms) {
        if (filter.rooms === 4 && p.rooms < 4) return false;
        if (filter.rooms < 4 && p.rooms !== filter.rooms) return false;
      }
      if (filter.floor) {
        if (filter.floor === 5 && p.floor < 5) return false;
        if (filter.floor < 5 && p.floor !== filter.floor) return false;
      }
      if (filter.minArea && p.area < Number(filter.minArea)) return false;
      if (filter.maxArea && p.area > Number(filter.maxArea)) return false;
      return true;
    });
  }, [properties, filter]);

  const shown = filtered.slice(0, visibleCount);
  const pageTitle = filter.deal === 'rent' ? 'Снять' : 'Купить';

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        {pageTitle}
      </h1>

      <SearchFilterBox
        variant="catalog"
        value={filter}
        onChange={(next) => {
          setFilter(next);
          if (next.deal !== (filter.deal as DealType)) {
            applyFilterToUrl(next);
          }
        }}
        onSubmit={applyFilterToUrl}
      />

      {shown.length === 0 ? (
        <div className="yuaan-card p-8 text-center space-y-3">
          <div className="text-base font-extrabold text-[#3D1D3D]">
            По выбранным параметрам объектов пока нет
          </div>
          <p className="text-xs text-[#5C3A5C]">
            Попробуйте очистить фильтры или напишите нам в Telegram — подберём варианты из закрытой базы.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {shown.map((item) => {
            const mainImg = item.images[0];
            const thumb1 = item.images[1] || item.images[0];
            const thumb2 = item.images[2] || item.images[0];
            const extraCount = Math.max(0, item.images.length - 2);

            return (
              <article
                key={item.id}
                className="yuaan-card p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch"
              >
                <Link
                  to={`/property/${item.id}`}
                  className="md:col-span-3 flex flex-col gap-2"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#E7D4EA]">
                    {mainImg ? (
                      <img
                        src={mainImg}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-black text-white bg-[#BD1FD4]">
                        {contacts.brandShort}
                      </div>
                    )}
                  </div>
                  {item.images.length > 1 && (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-14 rounded-lg overflow-hidden bg-[#E7D4EA]">
                        <img src={thumb1} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="relative h-14 rounded-lg overflow-hidden bg-[#E7D4EA]">
                        <img src={thumb2} alt="" className="w-full h-full object-cover" />
                        {extraCount > 0 && (
                          <div className="absolute inset-0 bg-[#2B172B]/65 text-white text-xs font-extrabold flex items-center justify-center">
                            ещё +{extraCount}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Link>

                <div className="md:col-span-6 flex flex-col justify-between gap-3">
                  <div>
                    <Link
                      to={`/property/${item.id}`}
                      className="text-base sm:text-lg font-extrabold text-[#2B172B] hover:text-[#BD1FD4] leading-snug"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs text-[#5C3A5C] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm font-extrabold text-[#2B172B] pt-2">
                    <span>{item.area} м²</span>
                    <span>{item.rooms} ком.</span>
                    <span>{item.floor} этаж</span>
                  </div>
                </div>

                <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-[#8E5B99]/25">
                  <div className="text-xl sm:text-2xl font-black text-[#2B172B]">
                    {item.price.toLocaleString('ru-RU')} ₽
                  </div>

                  <div className="w-full space-y-2">
                    <a
                      href={contacts.phone1Href}
                      onClick={() => incrementPropertyCall(item.id)}
                      className="block w-full py-2.5 rounded-xl btn-peach text-center text-xs"
                    >
                      Позвонить
                    </a>
                    <a
                      href={contacts.telegramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="block w-full py-2.5 rounded-xl btn-telegram text-center text-xs"
                    >
                      Написать в Telegram
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 5)}
            className="px-10 py-3 rounded-xl btn-peach text-xs sm:text-sm"
          >
            Показать ещё
          </button>
        </div>
      )}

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
          className="w-full sm:w-auto px-7 py-3 rounded-xl btn-peach text-xs sm:text-sm"
        >
          Ипотечный калькулятор
        </button>
      </div>

      <MortgageCalculatorModal open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
};
