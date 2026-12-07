import React, { useState } from 'react';
import { Plus, Trash2, Check, RotateCcw } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import {
  ClassicProperty,
  ClassicArticle,
  ClassicNews,
  ClassicService,
  ClassicReview,
  DealType,
  PropertyCategory,
  ArticleTag,
} from '../data/agencyData';

type Tab = 'properties' | 'articles' | 'news' | 'services_reviews' | 'contacts';

const CATEGORIES: PropertyCategory[] = ['Квартира', 'Комната', 'Дом', 'Участок', 'Дача'];
const ARTICLE_TAGS: ArticleTag[] = [
  'Наличный расчет',
  'Материнский капитал',
  'Ипотека',
  'Опека',
  'Жилищный капитал',
  'Консультация',
];

export const AdminPage: React.FC = () => {
  const {
    properties,
    articles,
    news,
    services,
    reviews,
    contacts,
    saveProperties,
    saveArticles,
    saveNews,
    saveServices,
    saveReviews,
    saveContacts,
    resetAllDemo,
  } = useCms();

  const [tab, setTab] = useState<Tab>('properties');
  const [savedNotice, setSavedNotice] = useState('');

  const [propDeal, setPropDeal] = useState<DealType>('buy');
  const [propCat, setPropCat] = useState<PropertyCategory>('Квартира');
  const [propTitle, setPropTitle] = useState('');
  const [propPrice, setPropPrice] = useState('');
  const [propArea, setPropArea] = useState('');
  const [propRooms, setPropRooms] = useState('1');
  const [propFloor, setPropFloor] = useState('2');
  const [propDesc, setPropDesc] = useState('');
  const [propPhoto, setPropPhoto] = useState('');

  const [artTag, setArtTag] = useState<ArticleTag>('Ипотека');
  const [artTitle, setArtTitle] = useState('');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artImage, setArtImage] = useState('');

  const [newsTitle, setNewsTitle] = useState('');
  const [newsExcerpt, setNewsExcerpt] = useState('');
  const [newsContent, setNewsContent] = useState('');

  const [revAuthor, setRevAuthor] = useState('');
  const [revDealInfo, setRevDealInfo] = useState('');
  const [revText, setRevText] = useState('');

  const [contactForm, setContactForm] = useState(contacts);

  const flash = (msg: string) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleFileUpload = (file: File | undefined, cb: (dataUrl: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') cb(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propTitle.trim() || !propPrice) return;
    const next: ClassicProperty = {
      id: `prop-${Date.now()}`,
      deal: propDeal,
      category: propCat,
      title: propTitle.trim(),
      description: propDesc.trim() || 'Подробности по телефону или в Telegram.',
      price: Number(propPrice),
      area: Number(propArea) || 35,
      rooms: Number(propRooms) || 1,
      floor: Number(propFloor) || 1,
      totalFloors: 5,
      address: 'г. Маркс',
      images: propPhoto.trim()
        ? [propPhoto.trim()]
        : ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80'],
      views: 1,
      calls: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    saveProperties([next, ...properties]);
    setPropTitle('');
    setPropPrice('');
    setPropArea('');
    setPropDesc('');
    setPropPhoto('');
    flash('Объявление добавлено');
  };

  const handleAddArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim()) return;
    const next: ClassicArticle = {
      id: `art-${Date.now()}`,
      tag: artTag,
      title: artTitle.trim(),
      excerpt: artExcerpt.trim() || artTitle.trim(),
      content: artContent.trim() || artExcerpt.trim(),
      image:
        artImage.trim() ||
        'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80',
      date: new Date().toLocaleDateString('ru-RU'),
    };
    saveArticles([next, ...articles]);
    setArtTitle('');
    setArtExcerpt('');
    setArtContent('');
    setArtImage('');
    flash('Статья добавлена в «Полезную информацию»');
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim()) return;
    const next: ClassicNews = {
      id: `news-${Date.now()}`,
      title: newsTitle.trim(),
      excerpt: newsExcerpt.trim() || newsTitle.trim(),
      content: newsContent.trim() || newsExcerpt.trim(),
      date: new Date().toLocaleDateString('ru-RU'),
    };
    saveNews([next, ...news]);
    setNewsTitle('');
    setNewsExcerpt('');
    setNewsContent('');
    flash('Новость опубликована');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revText.trim()) return;
    const next: ClassicReview = {
      id: `rev-${Date.now()}`,
      author: revAuthor.trim(),
      dealInfo: revDealInfo.trim() || 'Сделка с недвижимостью',
      text: revText.trim(),
      date: new Date().toLocaleDateString('ru-RU'),
    };
    saveReviews([next, ...reviews]);
    setRevAuthor('');
    setRevDealInfo('');
    setRevText('');
    flash('Отзыв добавлен');
  };

  return (
    <div className="max-w-[1140px] mx-auto px-3 sm:px-6 pt-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#3D1D3D]">
            Управление сайтом «ЮАН»
          </h1>
          <p className="text-xs text-[#5C3A5C]">
            Здесь собраны только те разделы, которые меняются в работе агентства
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetAllDemo();
            flash('Данные сброшены к исходным');
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#8E5B99] bg-white text-xs font-bold text-[#4E224E]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Сбросить демо-данные</span>
        </button>
      </div>

      {savedNotice && (
        <div className="p-3 rounded-xl bg-[#EEF7F0] border border-[#36A845] text-[#21A038] text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { id: 'properties', label: `Объявления (${properties.length})` },
          { id: 'articles', label: `Полезная информация (${articles.length})` },
          { id: 'news', label: `Новости (${news.length})` },
          { id: 'services_reviews', label: 'Услуги и Отзывы' },
          { id: 'contacts', label: 'Контакты и соцсети' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as Tab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
              tab === t.id
                ? 'bg-[#6D316C] border-[#6D316C] text-white'
                : 'bg-white border-[#8E5B99]/50 text-[#3D1D3D]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'properties' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddProperty} className="lg:col-span-5 yuaan-card p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#3D1D3D]">Новое объявление</h2>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={propDeal}
                onChange={(e) => setPropDeal(e.target.value as DealType)}
                className="px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs font-bold"
              >
                <option value="buy">Купить (Продажа)</option>
                <option value="rent">Снять (Аренда)</option>
              </select>

              <select
                value={propCat}
                onChange={(e) => setPropCat(e.target.value as PropertyCategory)}
                className="px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs font-bold"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <input
              type="text"
              required
              placeholder="Заголовок (например: Продам 2-к квартиру...)"
              value={propTitle}
              onChange={(e) => setPropTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                required
                placeholder="Цена, ₽"
                value={propPrice}
                onChange={(e) => setPropPrice(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
              <input
                type="number"
                placeholder="Площадь, м²"
                value={propArea}
                onChange={(e) => setPropArea(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Комнат"
                value={propRooms}
                onChange={(e) => setPropRooms(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
              <input
                type="number"
                placeholder="Этаж"
                value={propFloor}
                onChange={(e) => setPropFloor(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>

            <textarea
              rows={3}
              placeholder="Описание объекта"
              value={propDesc}
              onChange={(e) => setPropDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />

            <div className="space-y-1.5">
              <input
                type="text"
                placeholder="Ссылка на фото или загрузите файл ниже"
                value={propPhoto}
                onChange={(e) => setPropPhoto(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e.target.files?.[0], setPropPhoto)}
                className="text-xs text-[#5C3A5C]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl btn-peach text-xs flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Опубликовать объявление</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5">
            {properties.map((item) => (
              <div
                key={item.id}
                className="yuaan-card p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#6D316C]">
                    {item.deal === 'buy' ? 'Купить' : 'Снять'} • {item.category} •{' '}
                    {item.price.toLocaleString('ru-RU')} ₽
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#2B172B] truncate">
                    {item.title}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    saveProperties(properties.filter((p) => p.id !== item.id));
                    flash('Объявление удалено');
                  }}
                  aria-label="Удалить"
                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddArticle} className="lg:col-span-5 yuaan-card p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#3D1D3D]">Новая статья</h2>
            <select
              value={artTag}
              onChange={(e) => setArtTag(e.target.value as ArticleTag)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs font-bold"
            >
              {ARTICLE_TAGS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Заголовок статьи"
              value={artTitle}
              onChange={(e) => setArtTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <textarea
              rows={2}
              placeholder="Краткий анонс"
              value={artExcerpt}
              onChange={(e) => setArtExcerpt(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <textarea
              rows={4}
              placeholder="Полный текст статьи"
              value={artContent}
              onChange={(e) => setArtContent(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <input
              type="text"
              placeholder="Ссылка на обложку (необязательно)"
              value={artImage}
              onChange={(e) => setArtImage(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl btn-peach text-xs">
              Добавить статью
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5">
            {articles.map((art) => (
              <div
                key={art.id}
                className="yuaan-card p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#6D316C]">{art.tag}</div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#2B172B] truncate">
                    {art.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    saveArticles(articles.filter((a) => a.id !== art.id));
                    flash('Статья удалена');
                  }}
                  className="p-2 rounded-xl bg-red-50 text-red-600 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'news' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddNews} className="lg:col-span-5 yuaan-card p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#3D1D3D]">Добавить новость</h2>
            <input
              type="text"
              required
              placeholder="Заголовок новости"
              value={newsTitle}
              onChange={(e) => setNewsTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <textarea
              rows={2}
              placeholder="Краткий текст"
              value={newsExcerpt}
              onChange={(e) => setNewsExcerpt(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <textarea
              rows={4}
              placeholder="Подробный текст новости"
              value={newsContent}
              onChange={(e) => setNewsContent(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl btn-peach text-xs">
              Опубликовать новость
            </button>
          </form>

          <div className="lg:col-span-7 space-y-2.5">
            {news.map((item) => (
              <div
                key={item.id}
                className="yuaan-card p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#8E5B99]">{item.date}</div>
                  <div className="text-xs sm:text-sm font-extrabold text-[#2B172B] truncate">
                    {item.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    saveNews(news.filter((n) => n.id !== item.id));
                    flash('Новость удалена');
                  }}
                  className="p-2 rounded-xl bg-red-50 text-red-600 shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'services_reviews' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-base font-extrabold text-[#3D1D3D]">Услуги агентства</h2>
            {services.map((srv: ClassicService, idx: number) => (
              <div key={srv.id} className="yuaan-card p-4 space-y-2">
                <input
                  type="text"
                  value={srv.title}
                  onChange={(e) => {
                    const copy = [...services];
                    copy[idx] = { ...srv, title: e.target.value };
                    saveServices(copy);
                  }}
                  className="w-full px-3 py-1.5 rounded-xl border border-[#8E5B99]/60 bg-white text-xs font-bold"
                />
                <textarea
                  rows={2}
                  value={srv.description}
                  onChange={(e) => {
                    const copy = [...services];
                    copy[idx] = { ...srv, description: e.target.value };
                    saveServices(copy);
                  }}
                  className="w-full px-3 py-1.5 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <form onSubmit={handleAddReview} className="yuaan-card p-4 space-y-2.5">
              <h2 className="text-base font-extrabold text-[#3D1D3D]">Добавить отзыв клиента</h2>
              <input
                type="text"
                required
                placeholder="Имя клиента / семьи"
                value={revAuthor}
                onChange={(e) => setRevAuthor(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
              <input
                type="text"
                placeholder="Какая сделка была (например: Покупка квартиры)"
                value={revDealInfo}
                onChange={(e) => setRevDealInfo(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
              <textarea
                rows={3}
                required
                placeholder="Текст отзыва"
                value={revText}
                onChange={(e) => setRevText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
              <button type="submit" className="w-full py-2.5 rounded-xl btn-peach text-xs">
                Опубликовать отзыв
              </button>
            </form>

            <div className="space-y-2">
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="yuaan-card p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#2B172B]">{r.author}</div>
                    <div className="text-[11px] text-[#5C3A5C] truncate">{r.text}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      saveReviews(reviews.filter((x) => x.id !== r.id));
                      flash('Отзыв удалён');
                    }}
                    className="p-2 rounded-xl bg-red-50 text-red-600 shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'contacts' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const clean1 = contactForm.phone1.replace(/[^\d+]/g, '');
            const clean2 = contactForm.phone2.replace(/[^\d+]/g, '');
            saveContacts({
              ...contactForm,
              phone1Href: `tel:${clean1}`,
              phone2Href: `tel:${clean2}`,
            });
            flash('Контакты обновлены');
          }}
          className="yuaan-card p-6 max-w-2xl space-y-3"
        >
          <h2 className="text-base font-extrabold text-[#3D1D3D]">
            Телефоны, адрес и ссылки агентства
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1">Телефон 1</label>
              <input
                type="text"
                value={contactForm.phone1}
                onChange={(e) => setContactForm({ ...contactForm, phone1: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">Телефон 2</label>
              <input
                type="text"
                value={contactForm.phone2}
                onChange={(e) => setContactForm({ ...contactForm, phone2: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1">График работы</label>
              <input
                type="text"
                value={contactForm.workingHours}
                onChange={(e) =>
                  setContactForm({ ...contactForm, workingHours: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">Электронная почта</label>
              <input
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold mb-1">Адрес офиса</label>
            <input
              type="text"
              value={contactForm.address}
              onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1">Ник Telegram-канала</label>
              <input
                type="text"
                value={contactForm.telegramHandle}
                onChange={(e) =>
                  setContactForm({ ...contactForm, telegramHandle: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">Ссылка на Telegram</label>
              <input
                type="text"
                value={contactForm.telegramUrl}
                onChange={(e) =>
                  setContactForm({ ...contactForm, telegramUrl: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl border border-[#8E5B99]/60 bg-white text-xs"
              />
            </div>
          </div>

          <button type="submit" className="px-8 py-2.5 rounded-xl btn-peach text-xs sm:text-sm">
            Сохранить контакты
          </button>
        </form>
      )}
    </div>
  );
};
