import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CmsPayload,
  getDefaultCmsData,
  readCmsCache,
  fetchCmsFromStrapi,
  getStrapiBaseUrl,
} from '../services/cmsApi';

interface CmsContextValue extends CmsPayload {
  isLoading: boolean;
  isCmsConnected: boolean;
  refreshCms: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | undefined>(undefined);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cached = readCmsCache();
  const initialData = cached || getDefaultCmsData();
  const hasRemoteCms = Boolean(getStrapiBaseUrl());

  const [data, setData] = useState<CmsPayload>(initialData);
  const [isLoading, setIsLoading] = useState<boolean>(hasRemoteCms && !cached);
  const [isCmsConnected, setIsCmsConnected] = useState<boolean>(Boolean(cached));

  const refreshCms = useCallback(async () => {
    if (!getStrapiBaseUrl()) {
      setIsLoading(false);
      return;
    }
    const fresh = await fetchCmsFromStrapi();
    if (fresh) {
      setData(fresh);
      setIsCmsConnected(true);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (data.brandInfo?.fullName) {
      document.title = data.brandInfo.fullName;
    }
  }, [data.brandInfo?.fullName]);

  useEffect(() => {
    refreshCms();

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        refreshCms();
      }
    }, 3000);

    const onFocus = () => refreshCms();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') refreshCms();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [refreshCms]);

  return (
    <CmsContext.Provider
      value={{
        ...data,
        isLoading,
        isCmsConnected,
        refreshCms,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    const defaults = getDefaultCmsData();
    return {
      ...defaults,
      isLoading: false,
      isCmsConnected: false,
      refreshCms: async () => {},
    };
  }
  return ctx;
}
