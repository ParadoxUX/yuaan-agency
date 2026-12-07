import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ClassicProperty,
  ClassicArticle,
  ClassicNews,
  ClassicService,
  ClassicReview,
  AgencyContacts,
  INITIAL_PROPERTIES,
  INITIAL_ARTICLES,
  INITIAL_NEWS,
  INITIAL_SERVICES,
  INITIAL_REVIEWS,
  INITIAL_CONTACTS,
} from '../data/agencyData';

const STORAGE_KEY = 'yuaan_classic_cms_v1';

interface CmsContextValue {
  properties: ClassicProperty[];
  articles: ClassicArticle[];
  news: ClassicNews[];
  services: ClassicService[];
  reviews: ClassicReview[];
  contacts: AgencyContacts;
  saveProperties: (items: ClassicProperty[]) => void;
  saveArticles: (items: ClassicArticle[]) => void;
  saveNews: (items: ClassicNews[]) => void;
  saveServices: (items: ClassicService[]) => void;
  saveReviews: (items: ClassicReview[]) => void;
  saveContacts: (next: AgencyContacts) => void;
  incrementPropertyView: (id: string) => void;
  incrementPropertyCall: (id: string) => void;
  resetAllDemo: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<ClassicProperty[]>(INITIAL_PROPERTIES);
  const [articles, setArticles] = useState<ClassicArticle[]>(INITIAL_ARTICLES);
  const [news, setNews] = useState<ClassicNews[]>(INITIAL_NEWS);
  const [services, setServices] = useState<ClassicService[]>(INITIAL_SERVICES);
  const [reviews, setReviews] = useState<ClassicReview[]>(INITIAL_REVIEWS);
  const [contacts, setContacts] = useState<AgencyContacts>(INITIAL_CONTACTS);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.properties)) setProperties(parsed.properties);
      if (Array.isArray(parsed.articles)) setArticles(parsed.articles);
      if (Array.isArray(parsed.news)) setNews(parsed.news);
      if (Array.isArray(parsed.services)) setServices(parsed.services);
      if (Array.isArray(parsed.reviews)) setReviews(parsed.reviews);
      if (parsed.contacts) setContacts({ ...INITIAL_CONTACTS, ...parsed.contacts });
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const persist = (next: {
    properties?: ClassicProperty[];
    articles?: ClassicArticle[];
    news?: ClassicNews[];
    services?: ClassicService[];
    reviews?: ClassicReview[];
    contacts?: AgencyContacts;
  }) => {
    const payload = {
      properties: next.properties ?? properties,
      articles: next.articles ?? articles,
      news: next.news ?? news,
      services: next.services ?? services,
      reviews: next.reviews ?? reviews,
      contacts: next.contacts ?? contacts,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota error
    }
  };

  const saveProperties = (items: ClassicProperty[]) => {
    setProperties(items);
    persist({ properties: items });
  };

  const saveArticles = (items: ClassicArticle[]) => {
    setArticles(items);
    persist({ articles: items });
  };

  const saveNews = (items: ClassicNews[]) => {
    setNews(items);
    persist({ news: items });
  };

  const saveServices = (items: ClassicService[]) => {
    setServices(items);
    persist({ services: items });
  };

  const saveReviews = (items: ClassicReview[]) => {
    setReviews(items);
    persist({ reviews: items });
  };

  const saveContacts = (next: AgencyContacts) => {
    setContacts(next);
    persist({ contacts: next });
  };

  const incrementPropertyView = (id: string) => {
    setProperties((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, views: p.views + 1 } : p));
      persist({ properties: updated });
      return updated;
    });
  };

  const incrementPropertyCall = (id: string) => {
    setProperties((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, calls: p.calls + 1 } : p));
      persist({ properties: updated });
      return updated;
    });
  };

  const resetAllDemo = () => {
    setProperties(INITIAL_PROPERTIES);
    setArticles(INITIAL_ARTICLES);
    setNews(INITIAL_NEWS);
    setServices(INITIAL_SERVICES);
    setReviews(INITIAL_REVIEWS);
    setContacts(INITIAL_CONTACTS);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <CmsContext.Provider
      value={{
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
        incrementPropertyView,
        incrementPropertyCall,
        resetAllDemo,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export const useCms = () => {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used within CmsProvider');
  return ctx;
};
