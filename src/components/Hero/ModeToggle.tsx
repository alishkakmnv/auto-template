'use client';

import { motion } from 'framer-motion';
import { useMode } from '@/hooks/useMode';

export function ModeToggle() {
  const { mode, setMode } = useMode();

  return (
    <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-1 gap-1">
      {(['dealership', 'service'] as const).map((m) => {
        const label = m === 'dealership' ? 'Автосалон' : 'Автосервис';
        const isActive = mode === m;
        return (
          <motion.button
            key={m}
            onClick={() => setMode(m)}
            className={`relative px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-200 cursor-pointer ${
              isActive ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
            aria-pressed={isActive}
          >
            {isActive && (
              <motion.div
                layoutId="mode-indicator"
                className="absolute inset-0 bg-orange-500 rounded-xl"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10">{label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
