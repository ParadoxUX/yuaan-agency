import { useCms } from "../context/CmsContext";
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';
import { StoryItem } from '../data/agencyData';
import { SmartImage } from './SmartImage';
import { StoriesSkeleton } from './Skeletons';

export const StoriesSection: React.FC = () => {
  const { stories, isLoading, brandInfo: BRAND_INFO } = useCms();
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const activeStory: StoryItem | null =
    activeStoryIndex !== null ? stories[activeStoryIndex] || null : null;
  const currentSlide = activeStory ? activeStory.slides[activeSlideIndex] : null;

  const openStory = (idx: number) => {
    setActiveStoryIndex(idx);
    setActiveSlideIndex(0);
  };

  const closeStory = () => {
    setActiveStoryIndex(null);
    setActiveSlideIndex(0);
  };

  const goNext = () => {
    if (activeStoryIndex === null || !activeStory) return;
    if (activeSlideIndex < activeStory.slides.length - 1) {
      setActiveSlideIndex((s) => s + 1);
    } else if (activeStoryIndex < stories.length - 1) {
      setActiveStoryIndex((i) => (i !== null ? i + 1 : 0));
      setActiveSlideIndex(0);
    } else {
      closeStory();
    }
  };

  const goPrev = () => {
    if (activeStoryIndex === null) return;
    if (activeSlideIndex > 0) {
      setActiveSlideIndex((s) => s - 1);
    } else if (activeStoryIndex > 0) {
      const prevIdx = activeStoryIndex - 1;
      setActiveStoryIndex(prevIdx);
      setActiveSlideIndex(stories[prevIdx].slides.length - 1);
    }
  };

  useEffect(() => {
    if (activeStoryIndex === null) return;
    const timer = setTimeout(goNext, 6500);
    return () => clearTimeout(timer);
  }, [activeStoryIndex, activeSlideIndex]);

  if (isLoading) {
    return <StoriesSkeleton />;
  }

  return (
    <div className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-6 border border-brand-lilac/90 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-violet shrink-0" />
          <h2 className="text-base sm:text-lg font-extrabold text-brand-ink">
            Живые истории из жизни «{BRAND_INFO.name}»
          </h2>
        </div>
        <span className="text-xs text-brand-muted">
          Нажмите на кружок, чтобы посмотреть реальные истории семей
        </span>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-5 justify-items-center">
        {stories.map((story, idx) => (
          <button
            key={story.id}
            type="button"
            onClick={() => openStory(idx)}
            className="flex flex-col items-center gap-2 group w-full max-w-[116px] text-center"
          >
            <div className="story-ring p-[3px] rounded-full transition-transform duration-300 group-hover:scale-105">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-[3px] border-white bg-brand-lavender">
                <SmartImage
                  src={story.cover}
                  alt={story.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <span className="text-xs font-bold text-brand-ink group-hover:text-brand-violet transition-colors leading-tight">
              {story.title}
            </span>
          </button>
        ))}
      </div>

      {activeStory && currentSlide && (
        <div
          className="fixed inset-0 z-50 bg-brand-ink/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={closeStory}
        >
          <div
            className="relative w-full max-w-md aspect-[9/16] max-h-[88vh] rounded-3xl sm:rounded-4xl overflow-hidden bg-brand-ink shadow-2xl border border-white/15 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <SmartImage
              src={currentSlide.image}
              alt={currentSlide.title}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black/90" />

            <div className="relative z-10 p-4 space-y-3">
              <div className="flex gap-1.5">
                {activeStory.slides.map((_, sIdx) => (
                  <div key={sIdx} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                    <div
                      className={`h-full bg-white transition-all duration-300 ${
                        sIdx <= activeSlideIndex ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white">
                    <SmartImage
                      src={activeStory.cover}
                      alt={activeStory.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-white">{activeStory.title}</div>
                    <div className="text-[11px] text-brand-lilac">{currentSlide.badge}</div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeStory}
                  aria-label="Закрыть историю"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Назад"
              className="absolute inset-y-20 left-0 w-1/3 z-10 flex items-center justify-start pl-2 text-white/70 hover:text-white"
            >
              <ChevronLeft className="w-7 h-7 drop-shadow" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Вперёд"
              className="absolute inset-y-20 right-0 w-1/3 z-10 flex items-center justify-end pr-2 text-white/70 hover:text-white"
            >
              <ChevronRight className="w-7 h-7 drop-shadow" />
            </button>

            <div className="relative z-20 p-6 space-y-3 text-white">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-violet text-[11px] font-bold">
                {currentSlide.badge}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                {currentSlide.title}
              </h3>
              <p className="text-sm text-white/90 leading-relaxed">{currentSlide.text}</p>
              {currentSlide.ctaLink && (
                <div className="pt-1">
                  <Link
                    to={currentSlide.ctaLink}
                    onClick={closeStory}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white text-brand-ink font-extrabold text-xs sm:text-sm hover:bg-brand-lavender transition-colors"
                  >
                    <span>{currentSlide.ctaText || 'Подробнее'}</span>
                    <ArrowRight className="w-4 h-4 text-brand-violet" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
