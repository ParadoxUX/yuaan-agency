import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const NewsPage: React.FC = () => {
  const { news } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedId = searchParams.get('id');
  const activeNews = selectedId ? news.find((n) => n.id === selectedId) || null : null;

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <h1 className="font-script text-4xl sm:text-5xl font-bold text-center text-[#3D1D3D]">
        Новости
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {news.map((item) => (
          <article
            key={item.id}
            className="yuaan-card p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="text-xs font-bold text-[#8E5B99] mb-1">{item.date}</div>
              <h2 className="text-base font-extrabold text-[#2B172B] leading-snug">
                {item.title}
              </h2>
              <p className="text-xs text-[#5C3A5C] mt-2 leading-relaxed">{item.excerpt}</p>
            </div>

            <button
              type="button"
              onClick={() => setSearchParams({ id: item.id })}
              className="w-full py-2.5 rounded-xl btn-peach text-xs"
            >
              Подробнее
            </button>
          </article>
        ))}
      </div>

      {activeNews && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSearchParams({})}
        >
          <div
            className="max-w-lg w-full bg-white rounded-3xl p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-[#8E5B99]">{activeNews.date}</div>
                <h3 className="text-lg font-extrabold text-[#2B172B] mt-1">
                  {activeNews.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSearchParams({})}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
              {activeNews.content}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
