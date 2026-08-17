import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ThemeId } from '../types';
import { soundFx } from '../utils/audio';

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  crtEnabled: boolean;
  setCrtEnabled: (enabled: boolean | ((prev: boolean) => boolean)) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean | ((prev: boolean) => boolean)) => void;
  viewMode: 'desktop' | 'scroll';
  setViewMode: (mode: 'desktop' | 'scroll') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>('win31');
  const [crtEnabled, setCrtEnabled] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'desktop' | 'scroll'>('scroll');

  useEffect(() => {
    // Apply data-theme to document element
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
    soundFx.playClick();
  };

  const setSoundEnabled = (enabled: boolean | ((prev: boolean) => boolean)) => {
    setSoundEnabledState((prev) => {
      const next = typeof enabled === 'function' ? enabled(prev) : enabled;
      soundFx.setMuted(!next);
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        crtEnabled,
        setCrtEnabled,
        soundEnabled,
        setSoundEnabled,
        viewMode,
        setViewMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
