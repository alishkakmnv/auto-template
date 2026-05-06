'use client';

import { motion } from 'framer-motion';
import { TIMELINE } from '@/constants/content';

export function Timeline() {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[26px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-px" />

      <div className="space-y-8">
        {TIMELINE.map((item, i) => {
          const isRight = i % 2 === 0;
          return (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: isRight ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex items-start gap-6 md:gap-0 ${
                isRight ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`pl-16 md:pl-0 flex-1 ${isRight ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <span className="inline-block text-orange-500 font-space font-bold text-xl mb-1">
                  {item.year}
                </span>
                <h4 className="text-white font-semibold text-lg mb-1">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
              </div>

              {/* Dot */}
              <div className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 top-1.5 w-4 h-4 rounded-full bg-orange-500 border-2 border-[#0A0A0A] z-10 flex-shrink-0">
                <motion.div
                  className="absolute inset-0 rounded-full bg-orange-500/40"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                />
              </div>

              {/* Spacer for opposite side on desktop */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
