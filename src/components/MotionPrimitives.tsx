import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function useIsMobileViewport(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
  );

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isMobile;
}

/**
 * 1. Slide-up typography
 */
interface SlideUpTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
  delay?: number;
  highlightWords?: string[];
}

export const SlideUpText: React.FC<SlideUpTextProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  highlightWords = [],
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      <motion.span
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: isMobile ? 0.025 : 0.045,
              delayChildren: delay,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, idx) => {
          const cleanWord = word.replace(/[.,!?—«»"]/g, '').toLowerCase();
          const isHighlighted = highlightWords.some((hw) => cleanWord.includes(hw.toLowerCase()));
          return (
            <span key={idx} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.25em]">
              <motion.span
                className={`inline-block ${isHighlighted ? 'text-brand-violet' : ''}`}
                variants={{
                  hidden: { y: '100%', opacity: 0 },
                  visible: {
                    y: '0%',
                    opacity: 1,
                    transition: {
                      duration: isMobile ? 0.42 : 0.56,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
};

/**
 * 2. Fade-in on scroll
 */
interface FadeInBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const FadeInBlock: React.FC<FadeInBlockProps> = ({
  children,
  className = '',
  delay = 0,
  yOffset = 20,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: isMobile ? 12 : yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: isMobile ? 0.42 : 0.58,
        delay: isMobile ? Math.min(delay, 0.12) : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 5. Parallax (на мобильных отключается для 60fps плавности touch-скролла)
 */
interface ParallaxMediaProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export const ParallaxMedia: React.FC<ParallaxMediaProps> = ({
  children,
  className = '',
  offset = 14,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const disableParallax = prefersReducedMotion || isMobile;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={{
          y: disableParallax ? 0 : y,
          scale: disableParallax ? 1 : 1.06,
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * 3. Stacked cards (на десктопе эффект колоды, на телефоне компактная вертикальная стопка)
 */
interface StackedCardItemProps {
  children: React.ReactNode;
  index: number;
  total: number;
}

export const StackedCardItem: React.FC<StackedCardItemProps> = ({ children, index, total }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0.4, 1], [1, targetScale]);

  if (isMobile) {
    return <div className="mb-4 last:mb-0">{children}</div>;
  }

  return (
    <div
      ref={cardRef}
      className="sticky"
      style={{
        top: `${96 + index * 22}px`,
        marginBottom: index === total - 1 ? '0px' : '28px',
      }}
    >
      <motion.div
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          transformOrigin: 'top center',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * 4. Horizontal scroll cards (на телефоне нативный свайп пальцем, на десктопе скролл + стрелки)
 */
interface HorizontalScrollStripProps {
  children: React.ReactNode;
  hintText?: string;
}

export const HorizontalScrollStrip: React.FC<HorizontalScrollStripProps> = ({
  children,
  hintText = 'Листайте вниз или используйте стрелки — этапы плавно сдвигаются',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobileViewport();
  const [manualStep, setManualStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 25%'],
  });

  const scrollX = useTransform(scrollYProgress, [0, 1], [0, -180]);

  if (isMobile) {
    return (
      <div className="py-2">
        <div className="px-4 mb-4">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-brand-violet bg-white border border-brand-lilac px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-brand-violet animate-pulse" />
            Свайпайте карточки влево
          </span>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 pb-3">
          {React.Children.map(children, (child, i) => (
            <div key={i} className="snap-start shrink-0">
              {child}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative overflow-hidden py-2">
      <div className="max-w-container mx-auto px-4 sm:px-6 mb-6 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-violet bg-white border border-brand-lilac px-4 py-2 rounded-full shadow-sm">
          <span className="w-2 h-2 rounded-full bg-brand-violet animate-pulse" />
          {hintText}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setManualStep((s) => Math.max(0, s - 1))}
            disabled={manualStep === 0}
            aria-label="Назад"
            className="w-10 h-10 rounded-2xl bg-white border border-brand-lilac text-brand-ink hover:border-brand-violet disabled:opacity-40 flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setManualStep((s) => Math.min(2, s + 1))}
            disabled={manualStep === 2}
            aria-label="Вперёд"
            className="w-10 h-10 rounded-2xl bg-white border border-brand-lilac text-brand-ink hover:border-brand-violet disabled:opacity-40 flex items-center justify-center shadow-sm transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        className="w-full"
        style={{
          paddingLeft: 'max(1rem, calc((100vw - 1220px) / 2 + 1.5rem))',
          paddingRight: 'max(1rem, calc((100vw - 1220px) / 2 + 1.5rem))',
        }}
      >
        <motion.div
          style={{ x: prefersReducedMotion ? 0 : scrollX }}
          animate={{ marginLeft: `${-manualStep * 240}px` }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
          className="flex gap-6 w-max pb-4"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};
