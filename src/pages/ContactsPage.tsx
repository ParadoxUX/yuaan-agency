import { useCms } from '../context/CmsContext';
import React from 'react';
import { Phone, Mail, Send, MapPin, Clock, Heart } from 'lucide-react';

import { SlideUpText, FadeInBlock } from '../components/MotionPrimitives';
import { OfficeMap } from '../components/OfficeMap';
import { ContactEmailForm } from '../components/ContactEmailForm';

export const ContactsPage: React.FC = () => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-10 pb-14 sm:pt-14 sm:pb-18 border-b border-brand-lilac/60">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-brand-deep text-xs font-extrabold uppercase tracking-wider border border-brand-lilac">
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
              <span>Всегда рядом</span>
            </span>
            <SlideUpText
              as="h1"
              text="Приходите на чашку чая или напишите нам — мы рядом и поможем"
              highlightWords={['рядом', 'поможем']}
              className="text-2xl sm:text-5xl font-extrabold text-brand-ink leading-tight"
            />
            <p className="text-sm sm:text-lg text-brand-muted leading-relaxed">
              Даже если вы пока просто присматриваетесь и не знаете, с чего начать — не стесняйтесь. Загляните в наш уютный офис на проспекте Ленина, 101Б (ориентир — вывеска «Юлия») или напишите нам в удобном формате.
            </p>
          </div>
        </div>
      </section>

      {/* Карточки контактов + Яндекс.Карта с красной меткой */}
      <section className="py-10 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <FadeInBlock>
              <a
                href={BRAND_INFO.phoneHref}
                className="block h-full bg-white rounded-3xl p-5 sm:p-6 border border-brand-lilac shadow-card hover:border-brand-violet transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-lavender text-brand-violet flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                  Позвонить лично
                </div>
                <div className="text-lg font-extrabold text-brand-ink">{BRAND_INFO.phoneDisplay}</div>
                <div className="text-xs text-brand-violet font-semibold mt-1">Ответим с теплом и без спешки</div>
              </a>
            </FadeInBlock>

            <FadeInBlock delay={0.06}>
              <a
                href={BRAND_INFO.telegramHref}
                target="_blank"
                rel="noreferrer"
                className="block h-full bg-white rounded-3xl p-5 sm:p-6 border border-brand-lilac shadow-card hover:border-brand-violet transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-pink text-brand-plum flex items-center justify-center mb-4">
                  <Send className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                  Telegram
                </div>
                <div className="text-lg font-extrabold text-brand-ink">{BRAND_INFO.telegramHandle}</div>
                <div className="text-xs text-brand-plum font-semibold mt-1">Написать сообщение в чат</div>
              </a>
            </FadeInBlock>

            <FadeInBlock delay={0.12}>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="block h-full bg-white rounded-3xl p-5 sm:p-6 border border-brand-lilac shadow-card hover:border-brand-violet transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-lavender text-brand-violet flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                  Электронная почта
                </div>
                <div className="text-lg font-extrabold text-brand-ink break-all">{BRAND_INFO.email}</div>
                <div className="text-xs text-brand-violet font-semibold mt-1">Для документов и вопросов</div>
              </a>
            </FadeInBlock>

            <FadeInBlock delay={0.18}>
              <div className="h-full bg-white rounded-3xl p-5 sm:p-6 border border-brand-lilac shadow-card">
                <div className="w-11 h-11 rounded-2xl bg-brand-pink text-brand-plum flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">
                  Адрес офиса
                </div>
                <div className="text-base font-extrabold text-brand-ink">{BRAND_INFO.fullAddress}</div>
                <div className="text-xs text-brand-violet font-semibold mt-1">{BRAND_INFO.landmark}</div>
              </div>
            </FadeInBlock>
          </div>

          {/* Карта и форма */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="bg-white rounded-3xl p-5 border border-brand-lilac shadow-card flex items-start gap-3">
                <Clock className="w-5 h-5 text-brand-violet shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-extrabold text-brand-ink">Режим работы офиса</div>
                  <div className="text-brand-muted mt-0.5">{BRAND_INFO.workingHours}</div>
                </div>
              </div>
              <OfficeMap mode="office" heightClass="h-[360px] sm:h-[430px]" />
            </div>

            <div id="email-form" className="lg:col-span-6">
              <ContactEmailForm
                title="Напишите нам — мы рядом, разберёмся и поможем"
                subtitle="Расскажите в двух словах о вашем вопросе или желаемом доме. Ответим лично на почту и подскажем спокойный план действий."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
