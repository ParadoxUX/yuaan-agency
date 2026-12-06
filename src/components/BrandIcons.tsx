import React from 'react';
import { motion } from 'framer-motion';

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="yuaanLogoGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7C3AED" />
        <stop offset="55%" stopColor="#9333EA" />
        <stop offset="100%" stopColor="#EC4899" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="15" fill="url(#yuaanLogoGrad)" />
    {/* Крыша уютного дома */}
    <path
      d="M12 24.5L24 14L36 24.5"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Стены и сердце внутри */}
    <path
      d="M16 22.5V33C16 33.8284 16.6716 34.5 17.5 34.5H30.5C31.3284 34.5 32 33.8284 32 33V22.5"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M24 30.2C24 30.2 20 27.6 20 25.1C20 23.9 20.9 23 22 23C22.8 23 23.5 23.5 24 24.2C24.5 23.5 25.2 23 26 23C27.1 23 28 23.9 28 25.1C28 27.6 24 30.2 24 30.2Z"
      fill="#FCE7F3"
    />
    {/* Звёздочка */}
    <path
      d="M35.5 11.5L36.2 13.3L38 14L36.2 14.7L35.5 16.5L34.8 14.7L33 14L34.8 13.3L35.5 11.5Z"
      fill="#FCE7F3"
    />
  </svg>
);

export const AnimatedKeysIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <motion.svg
    viewBox="0 0 56 56"
    fill="none"
    className={className}
    initial="rest"
    whileHover="hover"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="48" height="48" rx="16" fill="#F3E8FF" />
    {/* Брелок-сердце */}
    <motion.path
      d="M20 18C16.6863 18 14 20.6863 14 24C14 27.3137 16.6863 30 20 30C22.6124 30 24.8349 28.3304 25.6586 26H33V29H36V26H39V29H42V22H25.6586C24.8349 19.6696 22.6124 18 20 18Z"
      stroke="#7C3AED"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="#FFFFFF"
      variants={{
        rest: { rotate: 0 },
        hover: { rotate: -8, transition: { type: 'spring', stiffness: 260, damping: 14 } },
      }}
      style={{ originX: '20px', originY: '24px' }}
    />
    <circle cx="19.5" cy="24" r="2.2" fill="#EC4899" />
    <motion.path
      d="M20 30C18.5 34 15.5 37.5 15.5 39.8C15.5 41.2 16.6 42.3 18 42.3C18.9 42.3 19.6 41.8 20 41.1C20.4 41.8 21.1 42.3 22 42.3C23.4 42.3 24.5 41.2 24.5 39.8C24.5 37.5 21.5 34 20 30Z"
      fill="#E9D5FF"
      stroke="#7C3AED"
      strokeWidth="1.6"
      variants={{
        rest: { rotate: 0 },
        hover: { rotate: 10, transition: { type: 'spring', stiffness: 220, damping: 12 } },
      }}
      style={{ originX: '20px', originY: '30px' }}
    />
  </motion.svg>
);

export const AnimatedHouseIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <motion.svg
    viewBox="0 0 56 56"
    fill="none"
    className={className}
    initial="rest"
    whileHover="hover"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="48" height="48" rx="16" fill="#FCE7F3" />
    <motion.path
      d="M14 27L28 15L42 27"
      stroke="#7C3AED"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={{
        rest: { y: 0 },
        hover: { y: -2.5, transition: { type: 'spring', stiffness: 300 } },
      }}
    />
    <path
      d="M18 24.5V39C18 40.1046 18.8954 41 20 41H36C37.1046 41 38 40.1046 38 39V24.5"
      fill="#FFFFFF"
      stroke="#7C3AED"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <rect x="25" y="31" width="6" height="10" rx="2" fill="#E9D5FF" stroke="#7C3AED" strokeWidth="1.8" />
    <circle cx="28" cy="24" r="2.2" fill="#EC4899" />
  </motion.svg>
);

export const AnimatedDocsIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <motion.svg
    viewBox="0 0 56 56"
    fill="none"
    className={className}
    initial="rest"
    whileHover="hover"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="48" height="48" rx="16" fill="#F3E8FF" />
    <rect x="17" y="13" width="22" height="30" rx="4" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
    <path d="M22 21H34" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
    <path d="M22 26H31" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
    <motion.path
      d="M23 33.5L26.5 37L34 29.5"
      stroke="#EC4899"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={{
        rest: { pathLength: 1 } as any,
        hover: { scale: 1.12 },
      }}
    />
  </motion.svg>
);

export const AnimatedHeartStarIcon: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <motion.svg
    viewBox="0 0 56 56"
    fill="none"
    className={className}
    initial="rest"
    whileHover="hover"
    aria-hidden="true"
  >
    <rect x="4" y="4" width="48" height="48" rx="16" fill="#FCE7F3" />
    <motion.path
      d="M28 40C28 40 16 32.3 16 23.8C16 20.1 18.9 17.2 22.5 17.2C24.8 17.2 26.8 18.4 28 20.2C29.2 18.4 31.2 17.2 33.5 17.2C37.1 17.2 40 20.1 40 23.8C40 32.3 28 40 28 40Z"
      fill="#FFFFFF"
      stroke="#7C3AED"
      strokeWidth="2.2"
      variants={{
        rest: { scale: 1 },
        hover: { scale: 1.08, transition: { type: 'spring', stiffness: 320 } },
      }}
      style={{ originX: '28px', originY: '28px' }}
    />
    <path
      d="M39 12L40.1 14.9L43 16L40.1 17.1L39 20L37.9 17.1L35 16L37.9 14.9L39 12Z"
      fill="#7C3AED"
    />
  </motion.svg>
);

export const StarSparkle: React.FC<{ className?: string }> = ({ className = 'w-5 h-5 text-brand-violet' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
  </svg>
);

export const OrganicFloralShape: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 320 320" fill="none" className={className} aria-hidden="true">
    <path
      d="M160 20C196 20 218 68 250 86C282 104 306 138 298 174C290 210 250 226 226 254C202 282 184 304 148 300C112 296 96 256 66 234C36 212 16 184 22 148C28 112 68 96 94 68C120 40 124 20 160 20Z"
      stroke="url(#floralStroke)"
      strokeWidth="1.5"
      strokeDasharray="6 6"
    />
    <defs>
      <linearGradient id="floralStroke" x1="20" y1="20" x2="300" y2="300" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#EC4899" stopOpacity="0.35" />
      </linearGradient>
    </defs>
  </svg>
);
