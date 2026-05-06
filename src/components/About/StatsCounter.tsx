'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '@/constants/content';
import type { StatItem } from '@/types';

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  useEffect(() => {
    if (!isInView || !ref.current) return;
    const el = ref.current;
    const start = performance.now();
    const duration = 2200;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(stat.value * ease).toLocaleString('ru-RU');
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, stat.value]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      <div className="font-space text-4xl md:text-5xl font-bold text-orange-500 leading-none">
        <span ref={ref}>0</span>
        <span>{stat.suffix}</span>
      </div>
      <p className="text-gray-400 text-sm mt-2 leading-snug">{stat.label}</p>
    </motion.div>
  );
}

export function StatsCounter() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {STATS.map((stat, i) => (
        <StatCard key={stat.label} stat={stat} index={i} />
      ))}
    </div>
  );
}
