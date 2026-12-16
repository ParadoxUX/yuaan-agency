import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { DealType, PropertyCategory } from '../data/agencyData';

export interface FilterState {
  deal: DealType;
  category: PropertyCategory | '';
  minPrice: string;
  maxPrice: string;
  rooms: number | null;
  floor: number | null;
  minArea: string;
  maxArea: string;
}

interface SearchFilterBoxProps {
  value?: FilterState;
  onChange?: (next: FilterState) => void;
  onSubmit?: (next: FilterState) => void;
  variant?: 'home' | 'catalog';
}

const CATEGORIES: PropertyCategory[] = ['Квартира', 'Комната', 'Дом', 'Участок', 'Дача'];
const ROOM_OPTIONS = [1, 2, 3, 4];
const FLOOR_OPTIONS = [1, 2, 3, 4, 5];

export const DEFAULT_FILTER: FilterState = {
  deal: 'buy',
  category: 'Квартира',
  minPrice: '',
  maxPrice: '',
  rooms: null,
  floor: null,
  minArea: '',
  maxArea: '',
};

export const SearchFilterBox: React.FC<SearchFilterBoxProps> = ({
  value,
  onChange,
  onSubmit,
  variant = 'home',
}) => {
  const navigate = useNavigate();
  const [internal, setInternal] = useState<FilterState>(value || DEFAULT_FILTER);
  const state = value || internal;

  const update = (patch: Partial<FilterState>) => {
    const next = { ...state, ...patch };
    if (onChange) onChange(next);
    else setInternal(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(state);
      return;
    }
    const params = new URLSearchParams();
    params.set('deal', state.deal);
    if (state.category) params.set('category', state.category);
    if (state.minPrice) params.set('minPrice', state.minPrice);
    if (state.maxPrice) params.set('maxPrice', state.maxPrice);
    if (state.rooms) params.set('rooms', String(state.rooms));
    if (state.floor) params.set('floor', String(state.floor));
    if (state.minArea) params.set('minArea', state.minArea);
    if (state.maxArea) params.set('maxArea', state.maxArea);
    navigate(`/catalog?${params.toString()}`);
  };

  const handleClear = () => {
    const cleared: FilterState = {
      deal: state.deal,
      category: '',
      minPrice: '',
      maxPrice: '',
      rooms: null,
      floor: null,
      minArea: '',
      maxArea: '',
    };
    if (onChange) onChange(cleared);
    else setInternal(cleared);
    if (onSubmit) onSubmit(cleared);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="yuaan-card bg-[#F8F1FA]/95 backdrop-blur-xs p-5 sm:p-7 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center gap-3 sm:gap-5">
        <span className="text-lg sm:text-xl font-extrabold text-[#4E224E]">
          Время пришло!
        </span>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#E9D9EC] border border-[#8E5B99]/50">
          <button
            type="button"
            onClick={() => update({ deal: 'buy' })}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
              state.deal === 'buy'
                ? 'bg-[#743473] text-white shadow-xs'
                : 'text-[#3D1D3D] hover:bg-white/60'
            }`}
          >
            Купить
          </button>
          <button
            type="button"
            onClick={() => update({ deal: 'rent' })}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
              state.deal === 'rent'
                ? 'bg-[#743473] text-white shadow-xs'
                : 'text-[#3D1D3D] hover:bg-white/60'
            }`}
          >
            Снять
          </button>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="px-4 py-1.5 rounded-full text-xs font-bold text-[#3D1D3D] hover:bg-white/60 transition-colors"
          >
            Заказать услугу
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = state.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => update({ category: active ? '' : cat })}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  active
                    ? 'bg-white border-[#6D316C] text-[#4E224E] shadow-2xs'
                    : 'bg-white/60 border-[#8E5B99]/50 text-[#5C3A5C] hover:bg-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 ml-auto sm:ml-2">
          <span className="text-xs font-bold text-[#4E224E]">Стоимость, ₽:</span>
          <input
            type="number"
            placeholder="От"
            value={state.minPrice}
            onChange={(e) => update({ minPrice: e.target.value })}
            className="w-24 sm:w-28 px-3.5 py-1.5 rounded-full border border-[#8E5B99]/60 bg-white text-xs font-medium focus:outline-none focus:border-[#6D316C]"
          />
          <input
            type="number"
            placeholder="До"
            value={state.maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })}
            className="w-24 sm:w-28 px-3.5 py-1.5 rounded-full border border-[#8E5B99]/60 bg-white text-xs font-medium focus:outline-none focus:border-[#6D316C]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[#4E224E]">Комнат:</span>
          {ROOM_OPTIONS.map((r) => {
            const active = state.rooms === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => update({ rooms: active ? null : r })}
                className={`w-7 h-7 rounded-full font-bold border transition-colors ${
                  active
                    ? 'bg-[#743473] border-[#743473] text-white'
                    : 'bg-white/75 border-[#8E5B99]/50 text-[#4E224E] hover:bg-white'
                }`}
              >
                {r === 4 ? '3+' : r}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[#4E224E]">Этаж:</span>
          {FLOOR_OPTIONS.map((fl) => {
            const active = state.floor === fl;
            return (
              <button
                key={fl}
                type="button"
                onClick={() => update({ floor: active ? null : fl })}
                className={`w-7 h-7 rounded-full font-bold border transition-colors ${
                  active
                    ? 'bg-[#743473] border-[#743473] text-white'
                    : 'bg-white/75 border-[#8E5B99]/50 text-[#4E224E] hover:bg-white'
                }`}
              >
                {fl === 5 ? '5+' : fl}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-[#4E224E]">Площадь, м²:</span>
          <input
            type="number"
            placeholder="От"
            value={state.minArea}
            onChange={(e) => update({ minArea: e.target.value })}
            className="w-20 px-3 py-1.5 rounded-full border border-[#8E5B99]/60 bg-white text-xs"
          />
          <input
            type="number"
            placeholder="До"
            value={state.maxArea}
            onChange={(e) => update({ maxArea: e.target.value })}
            className="w-20 px-3 py-1.5 rounded-full border border-[#8E5B99]/60 bg-white text-xs"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className={`px-9 py-2.5 rounded-full text-xs sm:text-sm ${
            variant === 'catalog' ? 'btn-peach' : 'btn-plum'
          }`}
        >
          Подобрать
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#8E5B99]/60 bg-white/75 hover:bg-white text-xs font-semibold text-[#5C3A5C]"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Очистить форму</span>
        </button>
      </div>
    </form>
  );
};
