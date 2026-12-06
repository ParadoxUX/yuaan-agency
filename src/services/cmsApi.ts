import {
  BRAND_INFO,
  FOUNDERS,
  STORIES,
  SERVICES,
  REVIEWS,
  Founder,
  StoryItem,
  ServiceItem,
  ReviewItem,
} from '../data/agencyData';
import { PROPERTIES, Property, PropertyCategory, DealType } from '../data/properties';

export interface HeroTexts {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroMainPhoto?: string;
  heroSecondPhoto?: string;
}

export interface CmsPayload {
  brandInfo: typeof BRAND_INFO;
  heroTexts: HeroTexts;
  properties: Property[];
  stories: StoryItem[];
  founders: Founder[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  updatedAt: number;
}

const CACHE_KEY = 'yuaan_cms_cache_v3';

export const DEFAULT_HERO_TEXTS: HeroTexts = {
  heroBadge: 'Бутиковое агентство недвижимости • г. Маркс, пр. Ленина, 101Б',
  heroTitle: 'Помогаем найти свой дом и оформить документы с нуля — с заботой о каждой семье',
  heroSubtitle:
    'Не просто заработок, а искреннее желание помочь людям обрести свой тёплый, надёжный угол. Мы рядом, мы во всём разберёмся и не оставим вас один на один со сложными бумагами.',
  heroDescription:
    'Подбираем только проверенные квартиры, жилые дома, участки и комнаты в общежитиях, бережно ведём ипотеку и сделки с опекой — от первого волнующего звонка до заветных ключей в ваших руках.',
};

export function getStrapiBaseUrl(): string {
  const envUrl = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_STRAPI_URL;
  if (envUrl && envUrl.trim()) {
    return envUrl.trim().replace(/\/+$/, '');
  }
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ) {
    return 'http://localhost:1337';
  }
  return '';
}

function resolveMediaUrl(raw: unknown, baseUrl: string): string {
  if (!raw) return '';
  if (typeof raw === 'string') {
    if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
    return baseUrl ? `${baseUrl}${raw.startsWith('/') ? '' : '/'}${raw}` : raw;
  }
  if (typeof raw === 'object' && raw !== null) {
    const obj = raw as Record<string, unknown>;
    if (typeof obj.url === 'string') {
      return resolveMediaUrl(obj.url, baseUrl);
    }
    if (obj.data && typeof obj.data === 'object') {
      const dataObj = obj.data as Record<string, unknown>;
      const attrs = (dataObj.attributes as Record<string, unknown>) || dataObj;
      if (typeof attrs.url === 'string') {
        return resolveMediaUrl(attrs.url, baseUrl);
      }
    }
  }
  return '';
}

function unwrapItem<T extends Record<string, unknown>>(raw: unknown): T {
  if (!raw || typeof raw !== 'object') return {} as T;
  const obj = raw as Record<string, unknown>;
  if (obj.attributes && typeof obj.attributes === 'object') {
    return {
      id: obj.id ?? obj.documentId,
      ...(obj.attributes as Record<string, unknown>),
    } as unknown as T;
  }
  return obj as T;
}

function unwrapList<T extends Record<string, unknown>>(payload: unknown): T[] {
  if (!payload || typeof payload !== 'object') return [];
  const root = payload as Record<string, unknown>;
  if (Array.isArray(root.data)) {
    return root.data.map((entry) => unwrapItem<T>(entry));
  }
  if (Array.isArray(payload)) {
    return payload.map((entry) => unwrapItem<T>(entry));
  }
  return [];
}

function extractTextList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((entry) => {
      if (typeof entry === 'string') return entry.trim();
      if (entry && typeof entry === 'object' && typeof (entry as any).text === 'string') {
        return (entry as any).text.trim();
      }
      return '';
    })
    .filter(Boolean);
}

function parseTupleCoords(raw: unknown): [number, number] | undefined {
  if (Array.isArray(raw) && raw.length >= 2) {
    const lat = Number(raw[0]);
    const lon = Number(raw[1]);
    if (!Number.isNaN(lat) && !Number.isNaN(lon)) return [lat, lon];
  }
  if (typeof raw === "string" && raw.trim()) {
    const match = raw.trim().match(/(-?\d{1,2}\.\d+)\s*[,;\s]+\s*(-?\d{1,3}\.\d+)/);
    if (match) {
      const lat = Number(match[1]);
      const lon = Number(match[2]);
      if (!Number.isNaN(lat) && !Number.isNaN(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
        return [lat, lon];
      }
    }
  }
  return undefined;
}

function preserveTemplateArrays<T extends Record<string, any>>(target: T, template: T): T {
  const result: Record<string, any> = { ...template, ...target };
  for (const [key, val] of Object.entries(template)) {
    if (key !== "coordinates" && Array.isArray(val) && !Array.isArray(result[key])) {
      result[key] = val;
    }
  }
  return result as T;
}

function mapDestinationToRoute(dest?: string): string | undefined {
  switch (dest) {
    case 'Каталог объектов':
      return '/catalog';
    case 'Наши услуги':
      return '/services';
    case 'О компании':
      return '/about';
    case 'Контакты и заявка':
      return '/contacts';
    default:
      return undefined;
  }
}

function mapIconLabelToType(label?: string): ServiceItem['iconType'] {
  switch (label) {
    case 'Ипотека и банки':
      return 'mortgage';
    case 'Опека и маткапитал':
      return 'guardianship';
    case 'Подбор дома или квартиры':
      return 'house';
    default:
      return 'documents';
  }
}

function formatPriceLabel(price: number, dealType: DealType, customLabel?: string): string {
  if (customLabel && customLabel.trim() && customLabel !== 'null' && customLabel !== 'undefined') {
    return customLabel;
  }
  const formatted = new Intl.NumberFormat('ru-RU').format(price || 0);
  return dealType === 'Снять' ? `${formatted} ₽/мес.` : `${formatted} ₽`;
}

export function getDefaultCmsData(): CmsPayload {
  return {
    brandInfo: BRAND_INFO,
    heroTexts: DEFAULT_HERO_TEXTS,
    properties: PROPERTIES,
    stories: STORIES,
    founders: FOUNDERS,
    services: SERVICES,
    reviews: REVIEWS,
    updatedAt: 0,
  };
}

export function readCmsCache(): CmsPayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CmsPayload;
    if (parsed && Array.isArray(parsed.properties) && parsed.brandInfo) {
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCmsCache(data: CmsPayload): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {
    // ignore quota errors
  }
}

async function fetchJsonNoCache(url: string, timeoutMs = 5000): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const separator = url.includes('?') ? '&' : '?';
  try {
    const res = await fetch(`${url}${separator}_ts=${Date.now()}`, {
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchCmsFromStrapi(): Promise<CmsPayload | null> {
  const baseUrl = getStrapiBaseUrl();
  if (!baseUrl) return null;

  try {
    const [settingsRes, propsRes, storiesRes, foundersRes, servicesRes, reviewsRes] =
      await Promise.allSettled([
        fetchJsonNoCache(`${baseUrl}/api/site-setting?populate=*`),
        fetchJsonNoCache(`${baseUrl}/api/properties?populate=*&pagination[pageSize]=100&sort=createdAt:desc`),
        fetchJsonNoCache(`${baseUrl}/api/stories?populate[cover]=true&populate[slides][populate][image]=true&sort=sortOrder:asc`),
        fetchJsonNoCache(`${baseUrl}/api/founders?populate=*&sort=sortOrder:asc`),
        fetchJsonNoCache(`${baseUrl}/api/services?populate=*&sort=number:asc`),
        fetchJsonNoCache(`${baseUrl}/api/reviews?populate=*&sort=createdAt:desc`),
      ]);

    const defaults = getDefaultCmsData();

    let brandInfo = { ...defaults.brandInfo };
    let heroTexts: HeroTexts = { ...defaults.heroTexts };
    if (settingsRes.status === 'fulfilled' && settingsRes.value) {
      const root = settingsRes.value as Record<string, unknown>;
      const s = unwrapItem<Record<string, unknown>>(root.data || root);
      if (s && Object.keys(s).length > 0) {
        const phoneDisplay = String(s.phoneDisplay || brandInfo.phoneDisplay);
        const cleanDigits = phoneDisplay.replace(/[^\d+]/g, '');
        const telegramHandle = String(s.telegramHandle || brandInfo.telegramHandle);
        const tgUser = telegramHandle.replace(/^@/, '');

        brandInfo = {
          ...brandInfo,
          name: String(s.name || brandInfo.name),
          fullName: String(s.fullName || brandInfo.fullName),
          tagline: String(s.tagline || brandInfo.tagline),
          phoneDisplay,
          phoneHref: cleanDigits ? `tel:${cleanDigits}` : brandInfo.phoneHref,
          telegramHandle,
          telegramHref: String(s.telegramUrl || (tgUser ? `https://t.me/${tgUser}` : brandInfo.telegramHref)),
          email: String(s.email || brandInfo.email),
          city: String(s.city || brandInfo.city),
          address: String(s.address || brandInfo.address),
          fullAddress: `${s.city || brandInfo.city}, ${s.address || brandInfo.address}`,
          landmark: String(s.landmark || brandInfo.landmark),
          ...(s.officeCoordinates ? { officeCoordinates: String(s.officeCoordinates) } : {}),
          workingHours: String(s.workingHours || brandInfo.workingHours),
        };

        heroTexts = {
          heroBadge: String(s.heroBadge || heroTexts.heroBadge),
          heroTitle: String(s.heroTitle || heroTexts.heroTitle),
          heroSubtitle: String(s.heroSubtitle || heroTexts.heroSubtitle),
          heroDescription: String(s.heroDescription || heroTexts.heroDescription),
          heroMainPhoto: resolveMediaUrl(s.heroMainPhoto, baseUrl) || undefined,
          heroSecondPhoto: resolveMediaUrl(s.heroSecondPhoto, baseUrl) || undefined,
        };
      }
    }

    let properties = defaults.properties;
    if (propsRes.status === 'fulfilled') {
      const list = unwrapList<Record<string, unknown>>(propsRes.value);
      if (list.length > 0) {
        properties = list.map((item, idx) => {
          const template = defaults.properties[idx % defaults.properties.length] || defaults.properties[0];
          const dealType = (item.dealType === 'Снять' ? 'Снять' : 'Купить') as DealType;
          const price = Number(item.price || 0);
          const rawPhotos = item.photos as { data?: unknown[] } | unknown[] | undefined;
          const mediaList = Array.isArray(rawPhotos)
            ? rawPhotos
            : rawPhotos && Array.isArray(rawPhotos.data)
            ? rawPhotos.data
            : [];
          const uploadedUrls = mediaList.map((m) => resolveMediaUrl(m, baseUrl)).filter(Boolean);
          const seedPhotos = Array.isArray(item.seedPhotos)
            ? (item.seedPhotos as string[]).filter(Boolean)
            : [];
          const photos =
            uploadedUrls.length > 0
              ? uploadedUrls
              : seedPhotos.length > 0
              ? seedPhotos
              : template.photos;
          const extractedFeatures = extractTextList(item.features);

          const mappedProperty: Record<string, any> = { ...template };
          if (extractedFeatures.length > 0) {
            const arrayKey = ['features', 'highlights', 'amenities', 'advantages', 'tags'].find(
              (k) => Array.isArray((template as Record<string, any>)[k])
            );
            if (arrayKey) mappedProperty[arrayKey] = extractedFeatures;
          }
          return preserveTemplateArrays<Property>(
            {
              ...template,
              id: String(item.documentId || item.id || `cms-prop-${idx}`),
              title: String(item.title || template.title || 'Жилой объект'),
              price,
              priceLabel: formatPriceLabel(price, dealType, String(item.priceLabel || '')),
              dealType,
              category: (item.category || template.category || 'Квартиры') as PropertyCategory,
              district: String(item.district || template.district || 'г. Маркс'),
              address: String(item.address || template.address || ''),
              area: Number(item.area || template.area || 0),
              landArea: item.landArea ? Number(item.landArea) : undefined,
              rooms: Number(item.rooms || template.rooms || 1),
              floor: item.floor ? String(item.floor) : template.floor,
              description: String(item.description || template.description || ''),
              photos: photos && photos.length > 0 ? photos : template.photos || [],
              mortgageReady: Boolean(item.mortgageReady),
              guardianshipReady: Boolean(item.guardianshipReady),
              isNew: item.isNew !== false,
              coordinates: parseTupleCoords(item.coordinates) as unknown as [number, number],
            },
            template
          );
        });
      }
    }

    let stories = defaults.stories;
    if (storiesRes.status === 'fulfilled') {
      const list = unwrapList<Record<string, unknown>>(storiesRes.value);
      if (list.length > 0) {
        stories = list.map((item, idx) => {
          const template = defaults.stories[idx % defaults.stories.length] || defaults.stories[0];
          const cover =
            resolveMediaUrl(item.cover, baseUrl) ||
            String(item.seedCoverUrl || template.cover);
          const rawSlides = Array.isArray(item.slides)
            ? (item.slides as Record<string, unknown>[])
            : [];
          const slides =
            rawSlides.length > 0
              ? rawSlides.map((sl) => ({
                  image: resolveMediaUrl(sl.image, baseUrl) || String(sl.seedImageUrl || cover),
                  badge: String(sl.badge || 'ЮАН'),
                  title: String(sl.title || item.title || ''),
                  text: String(sl.text || ''),
                  ctaText: sl.ctaText ? String(sl.ctaText) : undefined,
                  ctaLink: mapDestinationToRoute(String(sl.ctaDestination || '')),
                }))
              : [
                  {
                    image: cover,
                    badge: 'ЮАН',
                    title: String(item.title || ''),
                    text: '',
                  },
                ];

          return {
            id: String(item.documentId || item.id || `story-${idx}`),
            title: String(item.title || 'История'),
            cover,
            slides,
          };
        });
      }
    }

    let founders = defaults.founders;
    if (foundersRes.status === 'fulfilled') {
      const list = unwrapList<Record<string, unknown>>(foundersRes.value);
      if (list.length > 0) {
        founders = list.map((item, idx) => {
          const template = defaults.founders[idx % defaults.founders.length] || defaults.founders[0];
          const specs = extractTextList(item.specialization);
          return preserveTemplateArrays<Founder>(
            {
              ...template,
              id: String(item.documentId || item.id || `founder-${idx}`),
              name: String(item.name || template.name),
              role: String(item.role || template.role),
              experience: String(item.experience || template.experience),
              quote: String(item.quote || template.quote),
              bio: String(item.bio || template.bio),
              specialization: specs.length > 0 ? specs : template.specialization || [],
              photo:
                resolveMediaUrl(item.photo, baseUrl) ||
                String(item.seedPhotoUrl || template.photo),
            },
            template
          );
        });
      }
    }

    let services = defaults.services;
    if (servicesRes.status === 'fulfilled') {
      const list = unwrapList<Record<string, unknown>>(servicesRes.value);
      if (list.length > 0) {
        services = list.map((item, idx) => {
          const template = defaults.services[idx % defaults.services.length] || defaults.services[0];
          const checks = extractTextList(item.checklist);
          return preserveTemplateArrays<ServiceItem>(
            {
              ...template,
              id: String(item.documentId || item.id || `service-${idx}`),
              slug: template.slug || `service-${idx + 1}`,
              number: String(item.number || template.number || `0${idx + 1}`),
              title: String(item.title || template.title),
              shortDesc: String(item.shortDesc || template.shortDesc),
              fullDesc: String(item.fullDesc || item.shortDesc || template.fullDesc),
              iconType: mapIconLabelToType(String(item.iconLabel || '')),
              accent: template.accent || 'from-violet-600 to-purple-700',
              timeline: String(item.timeline || template.timeline || 'от 3 рабочих дней'),
              checklist: checks.length > 0 ? checks : template.checklist || [],
              photo:
                resolveMediaUrl(item.photo, baseUrl) ||
                String(item.seedPhotoUrl || template.photo),
            },
            template
          );
        });
      }
    }

    let reviews = defaults.reviews;
    if (reviewsRes.status === 'fulfilled') {
      const list = unwrapList<Record<string, unknown>>(reviewsRes.value);
      if (list.length > 0) {
        reviews = list.map((item, idx) => {
          const template = defaults.reviews[idx % defaults.reviews.length] || defaults.reviews[0];
          return preserveTemplateArrays<ReviewItem>(
            {
              ...template,
              id: String(item.documentId || item.id || `rev-${idx}`),
              author: String(item.author || template.author),
              situation: String(item.situation || template.situation),
              tag: String(item.tag || template.tag),
              text: String(item.text || template.text),
              date: String(item.date || template.date),
              variant: template.variant || 'card',
            },
            template
          );
        });
      }
    }

    const payload: CmsPayload = {
      brandInfo,
      heroTexts,
      properties,
      stories,
      founders,
      services,
      reviews,
      updatedAt: Date.now(),
    };

    writeCmsCache(payload);
    return payload;
  } catch {
    return null;
  }
}
