import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  MapPin,
  Maximize2,
  DoorOpen,
  Layers,
  Percent,
  ShieldCheck,
  Trees,
  ArrowUpRight,
} from 'lucide-react';
import { Property } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
import { SmartImage } from './SmartImage';

interface PropertyCardProps {
  property: Property;
  layout?: 'grid' | 'list';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, layout = 'grid' }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(property.id);

  const areaDisplay =
    property.category === 'Участки'
      ? `${property.landArea ?? 10} соток`
      : `${property.area} м²`;

  if (layout === 'list') {
    return (
      <article className="bg-white rounded-3xl border border-brand-lilac/90 shadow-card hover:shadow-editorial transition-all overflow-hidden flex flex-col md:flex-row">
        <div className="relative md:w-80 lg:w-96 aspect-[16/10] md:aspect-auto shrink-0 bg-brand-lavender overflow-hidden">
          <Link to={`/property/${property.id}`} className="block w-full h-full">
            <SmartImage
              src={property.photos[0]}
              alt={property.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </Link>

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-white/95 text-brand-deep shadow-sm">
              {property.dealType} • {property.category}
            </span>
            {property.isNew && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-brand-violet text-white shadow-sm">
                Проверено
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            aria-label={liked ? 'Убрать из избранного' : 'В избранное'}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-pink-600 flex items-center justify-center shadow-sm transition-transform active:scale-95"
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-pink-500 text-pink-500' : ''}`} />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-xl sm:text-2xl font-extrabold text-brand-ink">
                {property.priceLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {property.mortgageReady && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-lavender text-brand-deep">
                    <Percent className="w-3 h-3 text-brand-violet" />
                    Ипотека
                  </span>
                )}
                {property.guardianshipReady && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-pink text-brand-plum">
                    <ShieldCheck className="w-3 h-3 text-pink-600" />
                    Опека
                  </span>
                )}
              </div>
            </div>

            <Link
              to={`/property/${property.id}`}
              className="block text-base sm:text-lg font-extrabold text-brand-ink hover:text-brand-violet transition-colors leading-snug"
            >
              {property.title}
            </Link>

            <div className="flex items-start gap-1.5 text-xs sm:text-sm text-brand-muted">
              <MapPin className="w-4 h-4 text-brand-violet shrink-0 mt-0.5" />
              <span>
                {property.district}, {property.address}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-2">
              {property.description}
            </p>
          </div>

          <div className="pt-3 border-t border-brand-lavender flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-brand-ink">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-brand-bg">
                <Maximize2 className="w-3.5 h-3.5 text-brand-violet" />
                {areaDisplay}
              </span>
              {property.category !== 'Участки' ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-brand-bg">
                  <DoorOpen className="w-3.5 h-3.5 text-brand-violet" />
                  {property.rooms}-комн.
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-brand-bg">
                  <Trees className="w-3.5 h-3.5 text-brand-violet" />
                  ИЖС
                </span>
              )}
              {property.floor && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-brand-bg">
                  <Layers className="w-3.5 h-3.5 text-brand-violet" />
                  {property.floor}
                </span>
              )}
            </div>

            <Link
              to={`/property/${property.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white text-xs font-bold transition-colors"
            >
              <span>Смотреть</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="h-full bg-white rounded-3xl border border-brand-lilac/90 shadow-card hover:shadow-editorial transition-all overflow-hidden flex flex-col group">
      <div className="relative aspect-[4/3] bg-brand-lavender overflow-hidden shrink-0">
        <Link to={`/property/${property.id}`} className="block w-full h-full">
          <SmartImage
            src={property.photos[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <div className="absolute top-3 left-3 right-12 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-white/95 text-brand-deep shadow-sm">
            {property.category}
          </span>
          {property.isNew && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-brand-violet text-white shadow-sm">
              Новое
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          aria-label={liked ? 'Убрать из избранного' : 'В избранное'}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-pink-600 flex items-center justify-center shadow-sm transition-transform active:scale-95"
        >
          <Heart className={`w-4 h-4 ${liked ? 'fill-pink-500 text-pink-500' : ''}`} />
        </button>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
        <div className="space-y-2">
          <div className="text-lg sm:text-xl font-extrabold text-brand-ink leading-tight">
            {property.priceLabel}
          </div>

          <Link
            to={`/property/${property.id}`}
            className="block text-sm sm:text-[15px] font-extrabold text-brand-ink group-hover:text-brand-violet transition-colors leading-snug line-clamp-2"
          >
            {property.title}
          </Link>

          <div className="flex items-start gap-1.5 text-xs text-brand-muted leading-snug">
            <MapPin className="w-3.5 h-3.5 text-brand-violet shrink-0 mt-0.5" />
            <span>
              {property.district}, {property.address}
            </span>
          </div>
        </div>

        <div className="space-y-2.5 pt-3 border-t border-brand-lavender">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-brand-ink">
            <span className="px-2.5 py-1 rounded-xl bg-brand-bg">{areaDisplay}</span>
            {property.category !== 'Участки' ? (
              <span className="px-2.5 py-1 rounded-xl bg-brand-bg">{property.rooms}-комн.</span>
            ) : (
              <span className="px-2.5 py-1 rounded-xl bg-brand-bg">ИЖС</span>
            )}
            {property.floor && (
              <span className="px-2.5 py-1 rounded-xl bg-brand-bg">{property.floor}</span>
            )}
          </div>

          {(property.mortgageReady || property.guardianshipReady) && (
            <div className="flex flex-wrap gap-1.5">
              {property.mortgageReady && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-lavender text-brand-deep">
                  <Percent className="w-3 h-3 text-brand-violet" />
                  Ипотека
                </span>
              )}
              {property.guardianshipReady && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-pink text-brand-plum">
                  <ShieldCheck className="w-3 h-3 text-pink-600" />
                  Опека / маткапитал
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
