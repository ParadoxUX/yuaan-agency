import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ArticleTag, ClassicArticle } from '../data/agencyData';

const TAGS: ArticleTag[] = [
  'Наличный расчет',
  'Материнский капитал',
  'Ипотека',
  'Опека',
  'Жилищный капитал',
  'Консультация',
];

export const ArticlesPage: React.FC = () => {
  const { articles } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTag, setActiveTag] = useState<ArticleTag | ''>('');

  const selectedId = searchParams.get('id');
  const activeArticle: ClassicArticle | null = selectedId
    ? articles.find((a) => a.id === selectedId) || null
    : null;

  const filtered = activeTag
    ? articles.filter((a) => a.tag === activeTag)
    : articles;

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        Полезная информация
      </h1>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {TAGS.map((tag) => {
          const active = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(active ? '' : tag)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                active
                  ? 'bg-[#6D316C] border-[#6D316C] text-white'
                  : 'bg-white/75 border-[#8E5B99]/60 text-[#4E224E] hover:bg-white'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filtered.map((art) => (
          <article
            key={art.id}
            className="yuaan-card p-4 grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
          >
            <div className="md:col-span-4 aspect-[16/10] rounded-xl overflow-hidden bg-[#E7D4EA]">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-8 space-y-3">
              <span className="inline-block px-3 py-0.5 rounded-full bg-[#EBD9EE] text-[#6D316C] text-[11px] font-bold">
                {art.tag}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-[#2B172B]">
                {art.title}
              </h2>
              <p className="text-xs text-[#5C3A5C] leading-relaxed">{art.excerpt}</p>
              <button
                type="button"
                onClick={() => setSearchParams({ id: art.id })}
                className="px-8 py-2 rounded-xl btn-peach text-xs"
              >
                Подробнее
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSearchParams({})}
        >
          <div
            className="max-w-xl w-full bg-white rounded-3xl p-6 space-y-4 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#BD1FD4]">{activeArticle.tag}</span>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#2B172B] mt-1">
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {activeArticle.image && (
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-52 object-cover rounded-2xl"
              />
            )}
            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
              {activeArticle.content}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
