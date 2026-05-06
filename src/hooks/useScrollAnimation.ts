'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';

export function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const isInView = useInView(ref, { once: true, margin: '-60px' as any });
  return { ref, isInView };
}
