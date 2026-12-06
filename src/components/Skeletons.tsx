import React from 'react';

export const PropertyCardSkeleton: React.FC<{ layout?: 'grid' | 'list' }> = ({
  layout = 'grid',
}) => {
  if (layout === 'list') {
    return (
      <div className="bg-white rounded-3xl border border-brand-lilac/80 p-4 sm:p-5 flex flex-col md:flex-row gap-5 animate-pulse">
        <div className="md:w-80 lg:w-96 aspect-[16/10] rounded-2xl bg-brand-lavender/80 shrink-0" />
        <div className="flex-1 flex flex-col justify-between space-y-4 py-1">
          <div className="space-y-3">
            <div className="h-7 w-40 rounded-xl bg-brand-lavender" />
            <div className="h-5 w-3/4 rounded-xl bg-brand-lavender/80" />
            <div className="h-4 w-1/2 rounded-xl bg-brand-bg" />
            <div className="h-4 w-full rounded-xl bg-brand-bg" />
          </div>
          <div className="flex gap-2 pt-3 border-t border-brand-lavender">
            <div className="h-7 w-20 rounded-xl bg-brand-bg" />
            <div className="h-7 w-20 rounded-xl bg-brand-bg" />
            <div className="h-7 w-24 rounded-xl bg-brand-bg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white rounded-3xl border border-brand-lilac/80 overflow-hidden flex flex-col animate-pulse">
      <div className="aspect-[4/3] bg-brand-lavender/80" />
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="h-6 w-32 rounded-xl bg-brand-lavender" />
          <div className="h-4 w-full rounded-lg bg-brand-lavender/70" />
          <div className="h-4 w-4/5 rounded-lg bg-brand-lavender/70" />
          <div className="h-3.5 w-2/3 rounded-lg bg-brand-bg" />
        </div>
        <div className="pt-3 border-t border-brand-lavender flex gap-2">
          <div className="h-6 w-16 rounded-xl bg-brand-bg" />
          <div className="h-6 w-16 rounded-xl bg-brand-bg" />
          <div className="h-6 w-16 rounded-xl bg-brand-bg" />
        </div>
      </div>
    </div>
  );
};

export const StoriesSkeleton: React.FC = () => (
  <div className="bg-white rounded-3xl sm:rounded-4xl p-4 sm:p-6 border border-brand-lilac/80 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="h-5 w-52 rounded-xl bg-brand-lavender" />
      <div className="hidden sm:block h-4 w-64 rounded-xl bg-brand-bg" />
    </div>
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-5 justify-items-center">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div key={idx} className="flex flex-col items-center gap-2 w-full max-w-[116px]">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-lavender/90" />
          <div className="h-3.5 w-16 rounded-lg bg-brand-bg" />
        </div>
      ))}
    </div>
  </div>
);

export const ServiceCardSkeleton: React.FC = () => (
  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-lilac/80 animate-pulse flex flex-col md:flex-row justify-between gap-6">
    <div className="flex items-start gap-4 flex-1">
      <div className="w-14 h-14 rounded-2xl bg-brand-lavender shrink-0" />
      <div className="space-y-3 flex-1">
        <div className="h-5 w-36 rounded-full bg-brand-lavender/80" />
        <div className="h-7 w-2/3 rounded-xl bg-brand-lavender" />
        <div className="h-4 w-full rounded-lg bg-brand-bg" />
        <div className="h-4 w-4/5 rounded-lg bg-brand-bg" />
      </div>
    </div>
    <div className="h-11 w-full md:w-36 rounded-2xl bg-brand-lavender/80 shrink-0" />
  </div>
);

export const PageLoadingSkeleton: React.FC = () => (
  <div className="max-w-container mx-auto px-4 sm:px-6 py-10 space-y-8 animate-pulse">
    <div className="space-y-4 max-w-2xl">
      <div className="h-7 w-48 rounded-full bg-brand-lavender" />
      <div className="h-12 w-full rounded-2xl bg-brand-lavender/80" />
      <div className="h-5 w-4/5 rounded-xl bg-brand-bg" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {Array.from({ length: 4 }).map((_, idx) => (
        <PropertyCardSkeleton key={idx} />
      ))}
    </div>
  </div>
);
