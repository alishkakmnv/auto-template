'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ModeToggle } from './ModeToggle';
import { TypewriterText } from './TypewriterText';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { useMode } from '@/hooks/useMode';
import { HERO_CONTENT } from '@/constants/content';
import Image from 'next/image';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=90',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=90',
];

const charVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -80 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: i * 0.04, duration: 0.7, ease: 'easeOut' as const },
  }),
};

function AnimatedWord({ word, delay = 0 }: { word: string; delay?: number }) {
  return (
    <span className="inline-block overflow-hidden">
      {word.split('').map((char, i) => (
        <motion.span
          key={i}
          custom={i + delay}
          variants={charVariants}
          initial="hidden"
          animate="visible"
          className="inline-block"
          style={{ perspective: 500 }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  const { mode } = useMode();
  const content = HERO_CONTENT[mode];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.85]);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden" id="hero">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 scale-110" style={{ y: imgY }}>
        <Image
          src={mode === 'dealership' ? HERO_IMAGES[0] : HERO_IMAGES[1]}
          alt="Hero background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 bg-[#0A0A0A]"
        style={{ opacity: overlayOpacity }}
      />

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-orange-500/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-orange-700/8 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20">
        <div className="max-w-4xl">
          {/* Mode toggle */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-10"
          >
            <ModeToggle />
          </motion.div>

          {/* Headline */}
          <h1 className="font-space text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6">
            <div key={content.headline[0]}>
              <AnimatedWord word={content.headline[0]} delay={0} />
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 mt-1">
              <span key={content.headline[1]}>
                <AnimatedWord word={content.headline[1]} delay={8} />
              </span>
              <span className="text-orange-500">
                <TypewriterText words={content.typewriterWords} />
              </span>
            </div>
          </h1>

          {/* Subheadline */}
          <motion.p
            key={content.subheadline}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed mb-10"
          >
            {content.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <MagneticButton
              onClick={() => scrollToSection(mode === 'dealership' ? '#catalog' : '#catalog')}
              variant="primary"
              className="text-base px-10 py-5"
            >
              {content.cta}
            </MagneticButton>
            <MagneticButton
              onClick={() => scrollToSection('#lead-form')}
              variant="secondary"
              className="text-base px-10 py-5"
            >
              {content.ctaSecondary}
            </MagneticButton>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10"
          >
            {[
              { val: '500+', label: 'Авто в наличии' },
              { val: '15+', label: 'Лет опыта' },
              { val: '12 000+', label: 'Клиентов' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-space text-3xl font-bold text-orange-500">{s.val}</div>
                <div className="text-gray-400 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-gray-500 text-xs tracking-widest uppercase">Прокрутите</span>
        <div className="w-px h-10 bg-gradient-to-b from-gray-500 to-transparent" />
      </motion.div>
    </section>
  );
}
