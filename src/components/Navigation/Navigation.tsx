'use client';

import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { NAV_LINKS } from '@/constants/content';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5"
        style={{ opacity: navOpacity }}
      />
      <div className="relative container mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div
          className="font-space text-2xl font-bold text-white"
          whileHover={{ scale: 1.03 }}
        >
          <span className="text-orange-500">Авто</span>Премиум
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <motion.button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-gray-400 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
              whileHover={{ y: -1 }}
            >
              {link.label}
            </motion.button>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton onClick={() => scrollTo('#lead-form')} variant="primary">
            Записаться
          </MagneticButton>
        </div>

        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <motion.span
            className="block w-6 h-0.5 bg-white origin-center"
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="block w-6 h-0.5 bg-white"
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block w-6 h-0.5 bg-white origin-center"
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.3 }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        className="md:hidden absolute top-20 left-0 right-0 bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/10"
        initial={false}
        animate={menuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{ overflow: 'hidden' }}
      >
        <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-gray-300 hover:text-white text-lg font-medium text-left transition-colors py-2 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <MagneticButton onClick={() => scrollTo('#lead-form')} className="mt-4 w-full">
            Записаться
          </MagneticButton>
        </div>
      </motion.div>
    </motion.header>
  );
}
