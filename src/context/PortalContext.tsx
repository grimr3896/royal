'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/use-local-storage';

interface PortalContextType {
  isUnlocked: boolean;
  setUnlocked: (unlocked: boolean) => void;
  isPinModalOpen: boolean;
  setPinModalOpen: (open: boolean) => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

export function PortalProvider({ children }: { children: ReactNode }) {
  const [isUnlocked, setUnlocked] = useLocalStorage('portalUnlocked', false);
  const [isPinModalOpen, setPinModalOpen] = useState(false);

  return (
    <PortalContext.Provider value={{ isUnlocked, setUnlocked, isPinModalOpen, setPinModalOpen }}>
      {children}
    </PortalContext.Provider>
  );
}

export function usePortal() {
  const context = useContext(PortalContext);
  if (context === undefined) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
}
