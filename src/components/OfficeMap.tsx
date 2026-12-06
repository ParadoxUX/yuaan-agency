import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, ExternalLink, Loader2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { Property } from '../data/properties';

export interface OfficeMapProps {
  mode?: 'office' | 'property' | 'catalog';
  heightClass?: string;
  property?: Property;
  properties?: Property[];
  address?: string;
  district?: string;
  title?: string;
  landmark?: string;
}

interface GeoCoords {
  lat: number;
  lon: number;
  zoom: number;
}

const GEO_CACHE_KEY = 'yuaan_geo_cache_v3';

const SARATOV_TOWNS = [
  'маркс',
  'саратов',
  'энгельс',
  'балаково',
  'вольск',
  'балашов',
  'пугачёв',
  'пугачев',
  'ртищево',
  'петровск',
  'аткарск',
  'красноармейск',
  'ершов',
  'новоузенск',
  'калининск',
  'красный кут',
  'хвалинск',
  'хвалынск',
];

function parseManualCoords(raw?: string | [number, number] | null): GeoCoords | null {
  if (!raw) return null;
  if (Array.isArray(raw) && raw.length >= 2) {
    const lat = Number(raw[0]);
    const lon = Number(raw[1]);
    if (!Number.isNaN(lat) && !Number.isNaN(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180) {
      return { lat, lon, zoom: 17 };
    }
    return null;
  }
  if (typeof raw !== "string") return null;
  const match = raw.trim().match(/(-?\d{1,2}\.\d+)\s*[,;\s]+\s*(-?\d{1,3}\.\d+)/);
  if (!match) return null;
  const lat = Number(match[1]);
  const lon = Number(match[2]);
  if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { lat, lon, zoom: 17 };
}

function expandStreetAbbreviations(raw: string): string {
  return raw
    .replace(/(^|[\s,])пр-т\.?\s*/gi, '$1проспект ')
    .replace(/(^|[\s,])пр\.?\s+(?=[А-ЯЁа-яё])/g, '$1проспект ')
    .replace(/(^|[\s,])ул\.?\s*/gi, '$1улица ')
    .replace(/(^|[\s,])пер\.?\s*/gi, '$1переулок ')
    .replace(/(^|[\s,])б-р\.?\s*/gi, '$1бульвар ')
    .replace(/(^|[\s,])ш\.?\s*/gi, '$1шоссе ')
    .replace(/(^|[\s,])мкр\.?\s*/gi, '$1микрорайон ')
    .replace(/(^|[\s,])д\.?\s*(?=\d)/gi, '$1дом ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildFullRussianAddress(addr?: string, dist?: string, fallbackCity?: string): string {
  const cleanAddr = expandStreetAbbreviations((addr || '').trim());
  const cleanDist = (dist || '').trim();
  const cleanCity = (fallbackCity || '').trim() || 'г. Маркс';

  const combinedParts: string[] = [];

  if (cleanDist && !cleanAddr.toLowerCase().includes(cleanDist.toLowerCase())) {
    combinedParts.push(cleanDist);
  } else if (cleanCity && !cleanAddr.toLowerCase().includes(cleanCity.replace(/^г\.\s*/i, '').toLowerCase())) {
    combinedParts.push(cleanCity);
  }

  if (cleanAddr) {
    combinedParts.push(cleanAddr);
  }

  const joined = combinedParts.join(', ') || cleanCity;
  const lower = joined.toLowerCase();

  // Добавляем регион (Саратовская область), если указан город области, чтобы Яндекс не путал одноимённые улицы
  const hasRegion = /область|край|республика|округ|москва|санкт-петербург/i.test(lower);
  const isSaratovRegionTown = SARATOV_TOWNS.some((town) => lower.includes(town));

  if (!hasRegion && isSaratovRegionTown) {
    return `Россия, Саратовская область, ${joined}`;
  }
  if (!lower.startsWith('россия')) {
    return `Россия, ${joined}`;
  }
  return joined;
}

function formatDisplayAddress(addr?: string, dist?: string, fallbackCity?: string): string {
  const cleanAddr = (addr || '').trim();
  const cleanDist = (dist || '').trim();
  const cleanCity = (fallbackCity || '').trim();

  if (cleanAddr) {
    if (cleanDist && !cleanAddr.toLowerCase().includes(cleanDist.toLowerCase())) {
      return `${cleanDist}, ${cleanAddr}`;
    }
    if (cleanCity && !cleanAddr.toLowerCase().includes(cleanCity.replace(/^г\.\s*/i, '').toLowerCase())) {
      return `${cleanCity}, ${cleanAddr}`;
    }
    return cleanAddr;
  }
  return [cleanCity, cleanDist].filter(Boolean).join(', ') || 'г. Маркс, проспект Ленина, 101Б';
}

function readGeoCache(): Record<string, GeoCoords> {
  try {
    const raw = localStorage.getItem(GEO_CACHE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, GeoCoords>) : {};
  } catch {
    return {};
  }
}

function writeGeoCache(key: string, coords: GeoCoords): void {
  try {
    const current = readGeoCache();
    current[key] = coords;
    localStorage.setItem(GEO_CACHE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage errors
  }
}

async function geocodeForCatalogPin(fullAddress: string, signal: AbortSignal): Promise<GeoCoords | null> {
  const cacheKey = fullAddress.toLowerCase();
  const cached = readGeoCache()[cacheKey];
  if (cached) return cached;

  // Запрос к Photon (OSM) с сохранением слова "город" и области
  const query = fullAddress.replace(/\bг\.\s*/gi, 'город ');
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=3&lang=ru`;

  const res = await fetch(url, { signal });
  if (!res.ok) return null;

  const data = (await res.json()) as {
    features?: Array<{
      geometry?: { coordinates?: [number, number] };
      properties?: { city?: string; town?: string; state?: string; street?: string; housenumber?: string };
    }>;
  };

  const features = data.features || [];
  for (const feat of features) {
    const coords = feat.geometry?.coordinates;
    const props = feat.properties || {};
    if (!coords || coords.length < 2) continue;

    const [lon, lat] = coords;
    // Если адрес в Саратовской области — отсекаем ложные совпадения в других регионах России
    if (fullAddress.toLowerCase().includes('саратовская область')) {
      if (lat < 50.4 || lat > 52.9 || lon < 44.8 || lon > 50.8) {
        continue;
      }
    }

    // Принимаем только точки с найденной улицей или домом (не центр всего города)
    if (props.street || props.housenumber) {
      const hit: GeoCoords = {
        lat,
        lon,
        zoom: props.housenumber ? 17 : 15,
      };
      writeGeoCache(cacheKey, hit);
      return hit;
    }
  }

  return null;
}

export const OfficeMap: React.FC<OfficeMapProps> = ({
  mode = 'office',
  heightClass = 'h-[360px]',
  property,
  properties = [],
  address,
  district,
  title,
  landmark,
}) => {
  const { brandInfo } = useCms();
  const brandWithCoords = brandInfo as typeof brandInfo & { officeCoordinates?: string };

  const [selectedCatalogId, setSelectedCatalogId] = useState<string | null>(null);
  const [catalogCoordsMap, setCatalogCoordsMap] = useState<Record<string, GeoCoords>>({});
  const [isResolving, setIsResolving] = useState<boolean>(false);

  // Ручные координаты из Strapi (если заказчица указала их в админке)
  const manualSingleCoords = useMemo(() => {
    if (mode === 'property' && property?.coordinates) {
      return parseManualCoords(property.coordinates);
    }
    if (mode === 'office' && brandWithCoords.officeCoordinates) {
      return parseManualCoords(brandWithCoords.officeCoordinates);
    }
    return null;
  }, [mode, property?.coordinates, brandWithCoords.officeCoordinates]);

  // Полный адрес для точного поиска в Яндекс.Картах
  const yandexSearchQuery = useMemo(() => {
    if (mode === 'property' && property) {
      return buildFullRussianAddress(property.address, property.district, brandInfo.city);
    }
    if (address && address.trim()) {
      return buildFullRussianAddress(address, district, brandInfo.city);
    }
    return buildFullRussianAddress(brandInfo.address, brandInfo.city, brandInfo.city);
  }, [mode, property, address, district, brandInfo.address, brandInfo.city]);

  // Красивый короткий адрес для подписи под картой
  const displayAddress = useMemo(() => {
    if (mode === 'property' && property) {
      return formatDisplayAddress(property.address, property.district, brandInfo.city);
    }
    if (address && address.trim()) {
      return formatDisplayAddress(address, district, brandInfo.city);
    }
    return formatDisplayAddress(brandInfo.address, brandInfo.city, brandInfo.city);
  }, [mode, property, address, district, brandInfo.address, brandInfo.city]);

  const resolvedTitle =
    title ||
    (mode === 'property'
      ? property?.title || 'Расположение объекта'
      : mode === 'catalog'
      ? `Объекты на карте (${properties.length})`
      : `Офис агентства «${brandInfo.name}»`);

  const resolvedLandmark =
    landmark !== undefined ? landmark : mode === 'office' ? brandInfo.landmark : '';

  // Геокодирование списка объектов для режима карты каталога
  useEffect(() => {
    if (mode !== 'catalog') return;

    const controller = new AbortController();
    const listToResolve = properties.slice(0, 25);

    (async () => {
      const initialHits: Record<string, GeoCoords> = {};
      const toFetch: Array<{ id: string; query: string }> = [];

      for (const item of listToResolve) {
        const manual = parseManualCoords(item.coordinates);
        if (manual) {
          initialHits[item.id] = manual;
          continue;
        }
        const fullAddr = buildFullRussianAddress(item.address, item.district, brandInfo.city);
        const cached = readGeoCache()[fullAddr.toLowerCase()];
        if (cached) {
          initialHits[item.id] = cached;
        } else {
          toFetch.push({ id: item.id, query: fullAddr });
        }
      }

      if (Object.keys(initialHits).length > 0) {
        setCatalogCoordsMap((prev) => ({ ...prev, ...initialHits }));
      }

      if (toFetch.length === 0) return;
      setIsResolving(true);

      for (const task of toFetch) {
        if (controller.signal.aborted) break;
        try {
          const hit = await geocodeForCatalogPin(task.query, controller.signal);
          if (hit && !controller.signal.aborted) {
            setCatalogCoordsMap((prev) => ({ ...prev, [task.id]: hit }));
          }
          await new Promise((r) => setTimeout(r, 250));
        } catch {
          // пропускаем при отмене или сетевой паузе
        }
      }

      if (!controller.signal.aborted) {
        setIsResolving(false);
      }
    })();

    return () => controller.abort();
  }, [mode, properties, brandInfo.city]);

  const activeCatalogProperty = useMemo(
    () => properties.find((p) => p.id === selectedCatalogId) || null,
    [properties, selectedCatalogId]
  );

  // Формируем URL виджета Яндекс.Карт:
  // Для офиса и отдельного объекта используем прямой поиск Яндекс.Карт (?text=...) — он ставит метку точно на дом с буквой (101Б)
  const yandexWidgetUrl = useMemo(() => {
    if (mode === 'catalog') {
      if (activeCatalogProperty) {
        const manual = parseManualCoords(activeCatalogProperty.coordinates);
        if (manual) {
          return `https://yandex.ru/map-widget/v1/?ll=${manual.lon}%2C${manual.lat}&z=17&pt=${manual.lon}%2C${manual.lat}%2Cpm2vlm`;
        }
        const propQuery = buildFullRussianAddress(
          activeCatalogProperty.address,
          activeCatalogProperty.district,
          brandInfo.city
        );
        return `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(propQuery)}&z=17`;
      }

      const entries = properties
        .map((p) => ({ prop: p, c: catalogCoordsMap[p.id] }))
        .filter((e): e is { prop: Property; c: GeoCoords } => Boolean(e.c));

      if (entries.length > 0) {
        const pins = entries
          .map(({ c }) => `${c.lon}%2C${c.lat}%2Cpm2vlm`)
          .join('~');
        const avgLat = entries.reduce((acc, e) => acc + e.c.lat, 0) / entries.length;
        const avgLon = entries.reduce((acc, e) => acc + e.c.lon, 0) / entries.length;
        return `https://yandex.ru/map-widget/v1/?ll=${avgLon.toFixed(6)}%2C${avgLat.toFixed(6)}&z=13&pt=${pins}`;
      }

      const cityQuery = buildFullRussianAddress('', '', brandInfo.city);
      return `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(cityQuery)}&z=14`;
    }

    if (manualSingleCoords) {
      return `https://yandex.ru/map-widget/v1/?ll=${manualSingleCoords.lon}%2C${manualSingleCoords.lat}&z=17&pt=${manualSingleCoords.lon}%2C${manualSingleCoords.lat}%2Cpm2vlm`;
    }

    return `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(yandexSearchQuery)}&z=17`;
  }, [
    mode,
    activeCatalogProperty,
    properties,
    catalogCoordsMap,
    brandInfo.city,
    manualSingleCoords,
    yandexSearchQuery,
  ]);

  const footerAddressText =
    mode === 'catalog'
      ? activeCatalogProperty
        ? formatDisplayAddress(activeCatalogProperty.address, activeCatalogProperty.district, brandInfo.city)
        : `${brandInfo.city || 'г. Маркс'} — выберите объект из списка выше`
      : displayAddress;

  const yandexExternalUrl = useMemo(() => {
    if (mode === 'catalog') {
      if (activeCatalogProperty) {
        const q = buildFullRussianAddress(
          activeCatalogProperty.address,
          activeCatalogProperty.district,
          brandInfo.city
        );
        return `https://yandex.ru/maps/?text=${encodeURIComponent(q)}`;
      }
      return `https://yandex.ru/maps/?text=${encodeURIComponent(buildFullRussianAddress('', '', brandInfo.city))}`;
    }
    if (manualSingleCoords) {
      return `https://yandex.ru/maps/?pt=${manualSingleCoords.lon},${manualSingleCoords.lat}&z=17&l=map`;
    }
    return `https://yandex.ru/maps/?text=${encodeURIComponent(yandexSearchQuery)}`;
  }, [mode, activeCatalogProperty, brandInfo.city, manualSingleCoords, yandexSearchQuery]);

  return (
    <div className="bg-white rounded-3xl sm:rounded-4xl overflow-hidden border border-brand-lilac shadow-card">
      <div className={`relative w-full ${heightClass} bg-brand-lavender/40`}>
        <iframe
          key={yandexWidgetUrl}
          src={yandexWidgetUrl}
          title={`${resolvedTitle} — ${footerAddressText}`}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        />

        {isResolving && (
          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-brand-lilac shadow-sm flex items-center gap-1.5 text-xs font-bold text-brand-deep">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-violet" />
            <span>Находим объекты на карте...</span>
          </div>
        )}
      </div>

      {mode === 'catalog' && properties.length > 0 && (
        <div className="px-4 py-3 bg-brand-bg border-t border-brand-lavender flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCatalogId(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCatalogId === null
                ? 'bg-brand-violet text-white'
                : 'bg-white text-brand-deep border border-brand-lilac hover:bg-brand-lavender'
            }`}
          >
            Все объекты ({properties.length})
          </button>
          {properties.slice(0, 20).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedCatalogId(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
                selectedCatalogId === item.id
                  ? 'bg-brand-deep text-white'
                  : 'bg-white text-brand-ink border border-brand-lilac hover:bg-brand-lavender'
              }`}
            >
              {item.title} • {item.priceLabel}
            </button>
          ))}
        </div>
      )}

      <div className="p-4 sm:p-5 bg-white border-t border-brand-lavender flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-brand-lavender text-brand-violet flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-brand-ink truncate">
              {mode === 'catalog' && activeCatalogProperty
                ? activeCatalogProperty.title
                : resolvedTitle}
            </div>
            <div className="text-xs sm:text-sm font-semibold text-brand-deep break-words">
              {footerAddressText}
            </div>
            {resolvedLandmark && (
              <div className="text-[11px] text-brand-muted mt-0.5">{resolvedLandmark}</div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {mode === 'catalog' && activeCatalogProperty && (
            <Link
              to={`/property/${activeCatalogProperty.id}`}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-xs transition-colors"
            >
              Открыть объект
            </Link>
          )}
          <a
            href={yandexExternalUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-brand-lavender hover:bg-brand-violet text-brand-deep hover:text-white font-bold text-xs transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Открыть в Яндекс.Картах</span>
            <ExternalLink className="w-3 h-3 opacity-75" />
          </a>
        </div>
      </div>
    </div>
  );
};
