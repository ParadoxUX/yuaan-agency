import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Eye, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MortgageCalculatorModal } from '../components/MortgageCalculatorModal';

export const PropertyDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { properties, contacts, incrementPropertyView, incrementPropertyCall } = useCms();

  const property = properties.find((p) => p.id === id) || properties[0];
  const [photoIdx, setPhotoIdx] = useState(0);
  const [calcOpen, setCalcOpen] = useState(false);

  useEffect(() => {
    setPhotoIdx(0);
    if (property?.id) {
      incrementPropertyView(property.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [property?.id]);

  if (!property) return null;

  const images = property.images.length > 0 ? property.images : [''];
  const similar = properties
    .filter((p) => p.id !== property.id && p.deal === property.deal)
    .slice(0, 3);

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-5 space-y-8">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-[#6D316C]">
        <Link to="/" className="underline hover:text-[#BD1FD4]">
          Главная
        </Link>
        <span>›</span>
        <Link
          to={`/catalog?deal=${property.deal}`}
          className="underline hover:text-[#BD1FD4]"
        >
          {property.deal === 'rent' ? 'Снять' : 'Купить'}
        </Link>
        <span>›</span>
        <span className="text-[#5C3A5C] truncate max-w-xs sm:max-w-md">
          {property.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 space-y-3">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#E7D4EA] border border-[#8E5B99]/50">
            {images[photoIdx] ? (
              <img
                src={images[photoIdx]}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#BD1FD4] text-white font-black text-2xl">
                {contacts.brandShort}
              </div>
            )}
          </div>

          {images.length > 1 && (
            <div className="relative flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPhotoIdx((i) => (i - 1 + images.length) % images.length)
                }
                aria-label="Предыдущее фото"
                className="w-7 h-7 rounded-full bg-[#B497D6] text-white flex items-center justify-center shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-4 gap-2 flex-1">
                {images.slice(0, 4).map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPhotoIdx(idx)}
                    className={`h-14 rounded-xl overflow-hidden border-2 ${
                      photoIdx === idx ? 'border-[#BD1FD4]' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setPhotoIdx((i) => (i + 1) % images.length)}
                aria-label="Следующее фото"
                className="w-7 h-7 rounded-full bg-[#B497D6] text-white flex items-center justify-center shrink-0"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="md:col-span-7 space-y-5">
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#2B172B] leading-snug">
            {property.title}
          </h1>

          <div className="text-2xl sm:text-3xl font-black text-[#2B172B]">
            {property.price.toLocaleString('ru-RU')} ₽
          </div>

          <div className="flex items-center gap-8 text-xs text-[#5C3A5C]">
            <div>
              <div>Просмотров</div>
              <div className="flex items-center gap-1.5 font-extrabold text-sm text-[#2B172B] mt-0.5">
                <Eye className="w-4 h-4 text-[#6D316C]" />
                <span>{property.views}</span>
              </div>
            </div>
            <div>
              <div>Звонков</div>
              <div className="flex items-center gap-1.5 font-extrabold text-sm text-[#2B172B] mt-0.5">
                <Phone className="w-4 h-4 text-[#6D316C]" />
                <span>{property.calls}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md pt-1">
            <a
              href={contacts.phone1Href}
              onClick={() => incrementPropertyCall(property.id)}
              className="py-3 rounded-xl btn-peach text-center text-xs sm:text-sm"
            >
              Позвонить
            </a>
            <a
              href={contacts.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="py-3 rounded-xl btn-telegram text-center text-xs sm:text-sm"
            >
              Написать в Telegram
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-3 max-w-2xl">
        <h2 className="text-lg font-extrabold text-[#4E224E]">Описание</h2>
        <p className="text-xs sm:text-sm text-[#2B172B] leading-relaxed">
          {property.description}
        </p>
        <div className="flex items-center gap-6 text-base sm:text-lg font-extrabold text-[#2B172B] pt-2">
          <span>{property.area} м²</span>
          <span>{property.rooms} комнат</span>
          <span>{property.floor} этаж</span>
        </div>
      </div>

      <div className="yuaan-card p-5 sm:px-8 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#BD1FD4] text-white font-black text-xs flex items-center justify-center shrink-0">
            {contacts.brandShort}
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#2B172B] max-w-md leading-snug">
            Через нашу компанию вы можете подать заявку на одобрение ипотеки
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

      {similar.length > 0 && (
        <section className="space-y-4 pt-2">
          <h2 className="font-script text-3xl sm:text-4xl font-bold text-center text-[#3D1D3D]">
            Похожие объявления
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
            {similar.map((item) => (
              <div
                key={item.id}
                className="yuaan-card p-3 flex flex-col justify-between gap-3"
              >
                <div>
                  <Link
                    to={`/property/${item.id}`}
                    className="block aspect-[4/3] rounded-xl overflow-hidden bg-[#E7D4EA] mb-2.5"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <Link
                    to={`/property/${item.id}`}
                    className="block font-extrabold text-xs text-[#2B172B] line-clamp-2"
                  >
                    {item.title}
                  </Link>
                  <p className="text-[11px] text-[#5C3A5C] mt-1 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-base font-black text-[#2B172B]">
                    {item.price.toLocaleString('ru-RU')} ₽
                  </div>
                  <Link
                    to={`/property/${item.id}`}
                    className="block w-full py-2 rounded-xl btn-peach text-center text-xs"
                  >
                    Подробнее
                  </Link>
                </div>
              </div>
            ))}

            <div className="flex justify-center">
              <Link
                to={`/catalog?deal=${property.deal}`}
                className="w-24 h-24 rounded-full bg-[#B497D6] hover:bg-[#9D7BC7] text-white font-extrabold text-xs flex items-center justify-center shadow-sm transition-colors"
              >
                ещё →
              </Link>
            </div>
          </div>
        </section>
      )}

      <MortgageCalculatorModal
        open={calcOpen}
        onClose={() => setCalcOpen(false)}
        initialPrice={property.price}
      />
    </div>
  );
};
