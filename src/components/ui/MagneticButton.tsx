'use client';

import { useRef, ReactNode, MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  strength = 0.35,
  variant = 'primary',
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
    el.style.transition = 'transform 0.1s linear';
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'translate(0px, 0px)';
    el.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
  };

  const baseClass =
    variant === 'primary'
      ? 'bg-orange-500 hover:bg-orange-400 text-white'
      : variant === 'secondary'
      ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
      : 'text-white hover:text-orange-400 border border-white/30 hover:border-orange-400';

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.96 }}
      className={`relative inline-flex items-center justify-center px-8 py-4 rounded-2xl font-semibold text-sm tracking-wide overflow-hidden transition-colors duration-300 cursor-pointer ${baseClass} ${className}`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
