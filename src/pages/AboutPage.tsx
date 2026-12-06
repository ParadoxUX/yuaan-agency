import { useCms } from '../context/CmsContext';
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Sparkles, ArrowRight, CheckCircle2, Building } from 'lucide-react';
import { BANKS_LIST } from '../data/agencyData';
import { SlideUpText, FadeInBlock, ParallaxMedia } from '../components/MotionPrimitives';
import { SmartImage } from '../components/SmartImage';

export const AboutPage: React.FC = () => {
  const { brandInfo: BRAND_INFO, properties: PROPERTIES, founders: FOUNDERS, services: SERVICES, reviews: REVIEWS, isLoading: isCmsLoading } = useCms();
return (
    <div>
      {/* Hero */}
      <section className="hero-gradient pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-brand-lilac/60">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-brand-deep text-xs font-extrabold uppercase tracking-wider border border-brand-lilac">
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
              <span>О компании ЮАН</span>
            </span>
            <SlideUpText
              as="h1"
              text="Не просто заработок, а искренняя помощь людям обрести свой дом"
              highlightWords={['искренняя', 'помощь', 'дом']}
              className="text-2xl sm:text-5xl font-extrabold text-brand-ink leading-tight"
            />
            <p className="text-sm sm:text-lg text-brand-muted leading-relaxed">
              Мы создали агентство недвижимости «Юлия» (ЮАН) как место, где к человеку относятся по-человечески: без сухих скриптов, давления и спешки. За каждым договором мы видим живую семью, её мечты, волнения и будущее.
            </p>
          </div>
        </div>
      </section>

      {/* Наши ценности */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <FadeInBlock>
              <div className="h-full bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-brand-lilac shadow-card space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-lavender text-brand-violet flex items-center justify-center">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-ink">Забота вместо потока</h3>
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                  Мы не гонимся за сотнями безликих сделок. Каждую семью ведут лично Юлия и Елена — мы всегда на связи, поддержим добрым словом и объясним каждый пункт договора.
                </p>
              </div>
            </FadeInBlock>

            <FadeInBlock delay={0.08}>
              <div className="h-full bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-brand-lilac shadow-card space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-pink text-brand-plum flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-ink">Спокойствие за каждую бумагу</h3>
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                  Берём на себя оформление документов с нуля, сделки с органами опеки, материнский капитал и ипотеку — чтобы вы не тратили нервы в очередях и кабинетах.
                </p>
              </div>
            </FadeInBlock>

            <FadeInBlock delay={0.16}>
              <div className="h-full bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-8 border border-brand-lilac shadow-card space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-lavender text-brand-violet flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-brand-ink">Только жильё для людей</h3>
                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
                  Специализируемся исключительно на жилой недвижимости: квартирах, частных домах, участках и комнатах в общежитиях. Выезжаем на каждый объект лично.
                </p>
              </div>
            </FadeInBlock>
          </div>
        </div>
      </section>

      {/* Основательницы подробно */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-brand-lavender/40 to-brand-bg border-y border-brand-lilac/60">
        <div className="max-w-container mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-violet mb-2">
              Личная ответственность
            </span>
            <SlideUpText
              as="h2"
              text="Познакомьтесь с теми, кто будет рядом на каждом этапе"
              className="text-2xl sm:text-4xl font-extrabold text-brand-ink"
            />
          </div>

          {FOUNDERS.map((founder, idx) => (
            <div
              key={founder.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center bg-white rounded-3xl sm:rounded-4xl p-5 sm:p-8 lg:p-10 border border-brand-lilac shadow-editorial"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/4] bg-brand-lavender border-2 border-brand-lilac">
                  <ParallaxMedia offset={10} className="w-full h-full">
                    <SmartImage
                      src={founder.photo}
                      alt={founder.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </ParallaxMedia>
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full bg-brand-lavender text-brand-deep text-xs font-extrabold">
                    {founder.experience}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-brand-violet">{founder.role}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-ink">{founder.name}</h3>

                <blockquote className="p-4 rounded-2xl bg-brand-bg border-l-4 border-brand-violet text-sm sm:text-base italic text-brand-ink/90">
                  «{founder.quote}»
                </blockquote>

                <p className="text-sm sm:text-base text-brand-muted leading-relaxed">{founder.bio}</p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {(founder.specialization || []).map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-bg border border-brand-lilac text-xs font-bold text-brand-ink"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-violet" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Банки-партнёры + CTA */}
      <section className="py-12 sm:py-16">
        <div className="max-w-container mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-brand-lilac shadow-card text-center space-y-6">
            <div className="max-w-2xl mx-auto space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-violet">
                <Building className="w-4 h-4" />
                <span>Ипотечное сопровождение</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-ink">
                Помогаем одобрить ипотеку в ведущих банках
              </h2>
              <p className="text-sm sm:text-base text-brand-muted">
                Подбираем программу с комфортным платежом и бережно сопровождаем одобрение выбранного дома или квартиры.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
              {BANKS_LIST.map((bank) => (
                <span
                  key={bank}
                  className="px-4 py-2.5 rounded-2xl bg-brand-bg border border-brand-lilac text-xs sm:text-sm font-extrabold text-brand-ink"
                >
                  {bank}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/contacts#email-form"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-brand-violet hover:bg-brand-deep text-white font-bold text-sm shadow-lg shadow-brand-violet/25 transition-all"
              >
                <span>Поговорить с нами о вашей задаче</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
