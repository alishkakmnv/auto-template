'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollAnimation';

interface SectionTitleProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export function SectionTitle({ label, title, subtitle, centered = true }: SectionTitleProps) {
  const { ref, isInView } = useScrollReveal();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 ${centered ? 'text-center' : ''}`}
    >
      {label && (
        <span className="inline-block text-orange-500 text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          {label}
        </span>
      )}
      <h2 className="font-space text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
