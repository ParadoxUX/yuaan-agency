import React, { useState, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';

interface StorySlide {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  popupLeft: string;
  popupRight: string;
  image: string;
}

const FAMILY_STORY_SLIDES: StorySlide[] = [
  {
    id: 'stage-1',
    step: '01',
    title: 'Встреча и создание семьи',
    subtitle: 'Двое находят друг друга и мечтают о своём уютном уголке',
    popupLeft: 'Свадьба и начало пути',
    popupRight: 'Мечта о своём гнездышке',
    image:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'stage-2',
    step: '02',
    title: 'Первый малыш и первая квартира',
    subtitle: 'Появляется ребёнок — время покупать собственную светлую квартиру',
    popupLeft: 'Рождение первенца',
    popupRight: 'Первая своя квартира',
    image:
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'stage-3',
    step: '03',
    title: 'Второй ребёнок — расширяем метры',
    subtitle: 'Семья становится больше, переезжаем в просторную квартиру с детскими',
    popupLeft: 'Второй ребёнок в семье',
    popupRight: 'Расширение жилплощади',
    image:
      'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'stage-4',
    step: '04',
    title: 'Переезд в собственный дом',
    subtitle: 'Свой двор, сад и место для семейных вечеров на свежем воздухе',
    popupLeft: 'Свой уютный дом',
    popupRight: 'Простор для всей семьи',
    image:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'stage-5',
    step: '05',
    title: 'Полная чаша: дети, внуки и дом',
    subtitle: 'Большой тёплый дом, где за одним столом собираются все поколения',
    popupLeft: 'Дети и любимые внуки',
    popupRight: 'Дом — полная чаша',
    image:
      'https://images.unsplash.com/photo-1542037104857-ffbb0b9155fb?auto=format&fit=crop&w=900&q=80',
  },
];

export const FamilyStoryHeart: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % FAMILY_STORY_SLIDES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [playing]);

  const current = FAMILY_STORY_SLIDES[activeIdx];
  const nextSlide = FAMILY_STORY_SLIDES[(activeIdx + 1) % FAMILY_STORY_SLIDES.length];

  return (
    <div className="flex flex-col items-center justify-center pt-2 pb-5">
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id="yuaanHeartClip" clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0.16 C 0.44 0.04, 0.25 0.02, 0.14 0.12 C 0.02 0.23, 0.02 0.43, 0.14 0.58 C 0.26 0.73, 0.5 0.94, 0.5 0.94 C 0.5 0.94, 0.74 0.73, 0.86 0.58 C 0.98 0.43, 0.98 0.23, 0.86 0.12 C 0.75 0.02, 0.56 0.04, 0.5 0.16 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative flex items-center justify-center w-full max-w-4xl">
        {/* Левое всплывающее окошко кадра фильма */}
        <div
          key={`left-${current.id}`}
          className="hidden md:flex animate-popup-soft items-center gap-2.5 bg-[#FAF4FB]/95 border border-[#8E5B99]/70 rounded-full pl-2 pr-4 py-1.5 shadow-md z-20 mr-4 max-w-[235px]"
        >
          <img
            src={current.image}
            alt=""
            className="w-11 h-11 rounded-full object-cover border-2 border-[#BD1FD4]/40 shrink-0"
          />
          <div className="min-w-0">
            <div className="text-[10px] font-extrabold text-[#BD1FD4]">
              Глава {current.step}
            </div>
            <div className="text-xs font-bold text-[#2B172B] leading-tight">
              {current.popupLeft}
            </div>
          </div>
        </div>

        {/* Центральное сердце с плавным «фильмом» внутри */}
        <div className="relative w-64 h-60 sm:w-80 sm:h-72 flex items-center justify-center shrink-0">
          {/* Внешний мягкий контур сердца */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full drop-shadow-lg pointer-events-none"
          >
            <path
              d="M 50 15 C 44 2, 24 0, 12 11 C 0 22, 0 43, 12 59 C 25 75, 50 97, 50 97 C 50 97, 75 75, 88 59 C 100 43, 100 22, 88 11 C 76 0, 56 2, 50 15 Z"
              fill="#683167"
            />
          </svg>

          {/* Внутренний экран фильма в форме сердца */}
          <div
            style={{
              clipPath: 'url(#yuaanHeartClip)',
              WebkitClipPath: 'url(#yuaanHeartClip)',
            }}
            className="relative w-[92%] h-[92%] overflow-hidden bg-[#4E224E]"
          >
            {FAMILY_STORY_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIdx;
              return (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
                    isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                  }`}
                />
              );
            })}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3D1D3D]/60 via-transparent to-[#3D1D3D]/20 pointer-events-none" />
          </div>

          <span className="absolute top-3 right-5 sm:right-7 rotate-12 font-script text-sm sm:text-base text-white drop-shadow pointer-events-none z-20">
            Первый шаг в новую жизнь
          </span>
        </div>

        {/* Правое всплывающее окошко следующей сцены */}
        <div
          key={`right-${current.id}`}
          className="hidden md:flex animate-popup-soft items-center gap-2.5 bg-[#FAF4FB]/95 border border-[#8E5B99]/70 rounded-full pl-2 pr-4 py-1.5 shadow-md z-20 ml-4 max-w-[235px]"
        >
          <img
            src={nextSlide.image}
            alt=""
            className="w-11 h-11 rounded-full object-cover border-2 border-[#FFB76B] shrink-0"
          />
          <div className="min-w-0">
            <div className="text-[10px] font-extrabold text-[#6D316C]">
              История семьи
            </div>
            <div className="text-xs font-bold text-[#2B172B] leading-tight">
              {current.popupRight}
            </div>
          </div>
        </div>

        {/* Фирменная надпись СЕМЕЙНЫЙ РИЭЛТОР */}
        <div className="absolute inset-x-0 flex items-center justify-between sm:justify-center sm:gap-28 px-2 pointer-events-none select-none z-20">
          <span
            style={{ textShadow: '0 2px 12px rgba(78, 34, 78, 0.85)' }}
            className="font-script text-3xl sm:text-5xl font-bold text-white tracking-wider uppercase"
          >
            СЕМЕЙНЫЙ
          </span>
          <span
            style={{ textShadow: '0 2px 12px rgba(78, 34, 78, 0.85)' }}
            className="font-script text-3xl sm:text-5xl font-bold text-white tracking-wider uppercase"
          >
            РИЭЛТОР
          </span>
        </div>
      </div>

      {/* Всплывающая скруглённая плашка-титр текущего кадра фильма */}
      <div
        key={`caption-${current.id}`}
        className="animate-popup-soft mt-1 px-5 py-2 rounded-full bg-[#FAF4FB]/95 border border-[#8E5B99]/60 shadow-xs flex flex-wrap items-center justify-center gap-2.5 text-center max-w-xl"
      >
        <span className="px-2.5 py-0.5 rounded-full bg-[#BD1FD4] text-white text-[10px] font-extrabold">
          {current.step} / 05
        </span>
        <span className="text-xs sm:text-sm font-extrabold text-[#3D1D3D]">
          {current.title}
        </span>
        <span className="hidden sm:inline text-xs text-[#5C3A5C]">
          — {current.subtitle}
        </span>
      </div>

      {/* Точки переключения кадров фильма */}
      <div className="flex items-center gap-2 mt-2.5">
        {FAMILY_STORY_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={s.title}
            title={s.title}
            className={`h-2.5 rounded-full transition-all ${
              idx === activeIdx
                ? 'w-7 bg-[#BD1FD4]'
                : 'w-2.5 bg-[#8E5B99]/40 hover:bg-[#8E5B99]'
            }`}
          />
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Пауза' : 'Воспроизвести'}
          className="ml-1 w-6 h-6 rounded-full bg-white/90 border border-[#8E5B99]/50 text-[#6D316C] flex items-center justify-center"
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>
      </div>
    </div>
  );
};
