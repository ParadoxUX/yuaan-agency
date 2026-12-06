import { useCms } from '../context/CmsContext';
import React, { useState, useRef } from 'react';
import { CheckCircle2, ArrowDownRight, Clock } from 'lucide-react';
import { WORK_STEPS } from '../data/agencyData';
import {
  SlideUpText,
  FadeInBlock,
  ParallaxMedia,
  HorizontalScrollStrip,
} from '../components/MotionPrimitives';
import {
  AnimatedDocsIcon,
  AnimatedKeysIcon,
  AnimatedHeartStarIcon,
  AnimatedHouseIcon,
} from '../components/BrandIcons';
import { SmartImage } from '../components/SmartImage';
import { ContactEmailForm } from '../components/ContactEmailForm';

export const ServicesPage: React.FC = () => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
const [selectedServiceTopic, setSelectedServiceTopic] = useState<string>('');
  const formRef = useRef<HTMLDivElement>(null);

  const handleDiscuss = (title: string) => {
    setSelectedServiceTopic(title);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderIcon = (type: string) => {
    switch (type) {
      case 'documents':
        return <AnimatedDocsIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
      case 'mortgage':
        return <AnimatedKeysIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
      case 'guardianship':
        return <AnimatedHeartStarIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
      default:
        return <AnimatedHouseIcon className="w-12 h-12 sm:w-14 sm:h-14" />;
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-brand-lilac/60">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4 sm:space-y-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-brand-deep text-xs font-extrabold uppercase tracking-wider border border-brand-lilac">
              Не просто заработок, а помощь людям
            </span>
            <SlideUpText
              as="h1"
              text="Берём на себя сложные документы и поддерживаем на каждом шаге"
              highlightWords={['сложные', 'документы', 'поддерживаем']}
              className="text-2xl sm:text-5xl font-extrabold text-brand-ink leading-tight"
            />
            <p className="text-sm sm:text-lg text-brand-muted leading-relaxed">
              Мы знаем, как страшно ошибиться с документами, когда на кону будущее и спокойствие семьи. Не нужно разбираться в тонкостях Росреестра, банков и опеки в одиночку — мы рядом, мы разберёмся и проведём вас за руку до самого результата.
            </p>
          </div>
        </div>
      </section>

      {/* 4 чередующихся editorial-блока */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-container mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16 lg:space-y-24">
          {SERVICES.map((service, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <FadeInBlock>
                    <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden aspect-[4/4] border-[3px] sm:border-4 border-white shadow-editorial bg-brand-lavender">
                      <ParallaxMedia offset={14} className="w-full h-full">
                        <SmartImage
                          src={service.photo}
                          alt={service.title}
                          className="w-full h-full object-cover"
                        />
                      </ParallaxMedia>
                      <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 text-brand-deep text-xs font-extrabold shadow-sm">
                        Направление {service.number}
                      </div>
                    </div>
                  </FadeInBlock>
                </div>

                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : ''}`}>
                  <FadeInBlock delay={0.1} className="space-y-4 sm:space-y-5">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                      {renderIcon(service.iconType)}
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-lavender text-brand-deep text-xs font-bold">
                        <Clock className="w-3.5 h-3.5 text-brand-violet" />
                        Срок: {service.timeline}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-brand-ink leading-tight">
                      {service.title}
                    </h2>

                    <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                      {service.fullDesc}
                    </p>

                    <div className="bg-white rounded-3xl p-4 sm:p-6 border border-brand-lilac/80 shadow-card">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-brand-violet mb-3">
                        Что мы берём на себя:
                      </div>
                      <ul className="space-y-2.5">
                        {(service.checklist || []).map((item, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-brand-ink">
                            <CheckCircle2 className="w-5 h-5 text-brand-violet shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => handleDiscuss(service.title)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm shadow-lg shadow-brand-violet/25 transition-all"
                      >
                        <span>Обсудить задачу с заботой</span>
                        <ArrowDownRight className="w-4 h-4" />
                      </button>
                    </div>
                  </FadeInBlock>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Блок «Как мы работаем» */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-brand-lavender/45 to-brand-bg border-y border-brand-lilac/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 mb-4">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
            Понятный и спокойный маршрут
          </span>
          <SlideUpText
            as="h2"
            text="Как мы работаем — 4 бережных этапа"
            className="text-2xl sm:text-4xl font-extrabold text-brand-ink"
          />
        </div>

        <HorizontalScrollStrip hintText="Листайте вниз или нажимайте стрелки — этапы работы плавно раскрываются">
          {WORK_STEPS.map((st) => (
            <div
              key={st.step}
              className="w-[290px] sm:w-[380px] lg:w-[410px] bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-brand-lilac shadow-card shrink-0 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-brand-violet text-white font-extrabold text-base sm:text-lg flex items-center justify-center mb-4 sm:mb-5">
                  {st.step}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-brand-ink mb-2.5 sm:mb-3">{st.title}</h3>
                <p className="text-sm sm:text-[15px] text-brand-muted leading-relaxed">
                  {st.description}
                </p>
              </div>
              <div className="mt-5 sm:mt-6 pt-4 border-t border-brand-lavender text-xs font-bold text-brand-violet">
                ЮАН • Поддержка на каждом шаге
              </div>
            </div>
          ))}
        </HorizontalScrollStrip>
      </section>

      {/* Форма */}
      <section ref={formRef} className="pt-12 sm:pt-16 lg:pt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <ContactEmailForm
            title="Расскажите о вашей ситуации — мы рядом и поможем"
            subtitle="Опишите в свободной форме, что нужно оформить или подобрать. Мы с душой изучим ваш вопрос и напишем понятный план действий."
            defaultSubject={selectedServiceTopic}
          />
        </div>
      </section>
    </div>
  );
};
