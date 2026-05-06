'use client';

import { createContext, useState, useCallback, ReactNode } from 'react';
import type { SiteMode } from '@/types';

interface ModeContextType {
  mode: SiteMode;
  setMode: (mode: SiteMode) => void;
  toggle: () => void;
}

export const ModeContext = createContext<ModeContextType | null>(null);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SiteMode>('dealership');

  const setMode = useCallback((newMode: SiteMode) => setModeState(newMode), []);
  const toggle = useCallback(
    () => setModeState((prev) => (prev === 'dealership' ? 'service' : 'dealership')),
    []
  );

  return (
    <ModeContext.Provider value={{ mode, setMode, toggle }}>
      {children}
    </ModeContext.Provider>
  );
}
