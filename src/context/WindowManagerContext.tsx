import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { WindowId, WindowState } from '../types';
import { soundFx } from '../utils/audio';

interface WindowManagerContextType {
  windows: Record<WindowId, WindowState>;
  activeWindowId: WindowId | null;
  openWindow: (id: WindowId) => void;
  closeWindow: (id: WindowId) => void;
  minimizeWindow: (id: WindowId) => void;
  maximizeWindow: (id: WindowId) => void;
  focusWindow: (id: WindowId) => void;
  updatePosition: (id: WindowId, pos: { x: number; y: number }) => void;
  cascadeWindows: () => void;
  closeAllWindows: () => void;
  isStartMenuOpen: boolean;
  setIsStartMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  selectedProjectForModal: string | null;
  setSelectedProjectForModal: (projectId: string | null) => void;
}

const DEFAULT_WINDOWS: Record<WindowId, WindowState> = {
  hero: {
    id: 'hero',
    title: 'README.TXT - Miraz Ahmed Portfolio',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 40, y: 35 },
    size: { width: 840, height: 600 },
    icon: '📝'
  },
  projects: {
    id: 'projects',
    title: 'PROJECTS.EXE - Software Showcase',
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 9,
    position: { x: 70, y: 65 },
    size: { width: 920, height: 640 },
    icon: '🚀'
  },
  skills: {
    id: 'skills',
    title: 'SKILLS.INI - Technical Proficiency Matrix',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 8,
    position: { x: 100, y: 95 },
    size: { width: 820, height: 560 },
    icon: '🛠️'
  },
  experience: {
    id: 'experience',
    title: 'CAREER.LOG - Journey & Milestones',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 7,
    position: { x: 130, y: 125 },
    size: { width: 780, height: 540 },
    icon: '📜'
  },
  services: {
    id: 'services',
    title: 'SERVICES.COM - Engineering Solutions',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 6,
    position: { x: 160, y: 155 },
    size: { width: 840, height: 580 },
    icon: '💼'
  },
  blog: {
    id: 'blog',
    title: 'ARTICLES.WRI - Publications & Insights',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 190, y: 185 },
    size: { width: 820, height: 580 },
    icon: '📰'
  },
  contact: {
    id: 'contact',
    title: 'CONTACT.EXE - Inquiries & Dispatch',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 4,
    position: { x: 220, y: 215 },
    size: { width: 740, height: 560 },
    icon: '📬'
  },
  schedule: {
    id: 'schedule',
    title: 'SCHEDULE.APP - Direct Booking Calendar',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 3,
    position: { x: 250, y: 245 },
    size: { width: 760, height: 580 },
    icon: '📅'
  },
  terminal: {
    id: 'terminal',
    title: 'COMMAND.COM - MS-DOS Command Prompt',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 2,
    position: { x: 150, y: 150 },
    size: { width: 720, height: 460 },
    icon: '💻'
  },
  minesweeper: {
    id: 'minesweeper',
    title: 'WINMINE.EXE - Minesweeper v3.1',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 280, y: 180 },
    size: { width: 340, height: 440 },
    icon: '💣'
  },
  systemInfo: {
    id: 'systemInfo',
    title: 'SYSINFO.EXE - System Specs & Diagnostics',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 200, y: 200 },
    size: { width: 600, height: 450 },
    icon: 'ℹ️'
  }
};

const WindowManagerContext = createContext<WindowManagerContextType | undefined>(undefined);

export const WindowManagerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [windows, setWindows] = useState<Record<WindowId, WindowState>>(DEFAULT_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState<WindowId | null>('hero');
  const [, setHighestZ] = useState<number>(20);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState<boolean>(false);
  const [selectedProjectForModal, setSelectedProjectForModal] = useState<string | null>(null);

  // Play startup sound once on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      soundFx.playStartupChime();
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const focusWindow = useCallback((id: WindowId) => {
    setActiveWindowId(id);
    setHighestZ((prev) => {
      const nextZ = prev + 1;
      setWindows((curr) => ({
        ...curr,
        [id]: {
          ...curr[id],
          zIndex: nextZ,
          isMinimized: false,
        },
      }));
      return nextZ;
    });
  }, []);

  const openWindow = useCallback((id: WindowId) => {
    soundFx.playWindowOpen();
    setIsStartMenuOpen(false);
    setHighestZ((prev) => {
      const nextZ = prev + 1;
      setWindows((curr) => ({
        ...curr,
        [id]: {
          ...curr[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
      return nextZ;
    });
    setActiveWindowId(id);
  }, []);

  const closeWindow = useCallback((id: WindowId) => {
    soundFx.playWindowClose();
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isOpen: false,
      },
    }));
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const minimizeWindow = useCallback((id: WindowId) => {
    soundFx.playClick();
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMinimized: true,
      },
    }));
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const maximizeWindow = useCallback((id: WindowId) => {
    soundFx.playClick();
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        isMaximized: !curr[id].isMaximized,
      },
    }));
    focusWindow(id);
  }, [focusWindow]);

  const updatePosition = useCallback((id: WindowId, pos: { x: number; y: number }) => {
    setWindows((curr) => ({
      ...curr,
      [id]: {
        ...curr[id],
        position: pos,
      },
    }));
  }, []);

  const cascadeWindows = useCallback(() => {
    soundFx.playClick();
    let offset = 40;
    setWindows((curr) => {
      const updated = { ...curr };
      Object.keys(updated).forEach((key) => {
        const winKey = key as WindowId;
        if (updated[winKey].isOpen) {
          updated[winKey] = {
            ...updated[winKey],
            position: { x: offset, y: offset },
            isMaximized: false,
            isMinimized: false,
          };
          offset += 30;
        }
      });
      return updated;
    });
  }, []);

  const closeAllWindows = useCallback(() => {
    soundFx.playClick();
    setWindows((curr) => {
      const updated = { ...curr };
      Object.keys(updated).forEach((key) => {
        const winKey = key as WindowId;
        updated[winKey] = { ...updated[winKey], isOpen: false };
      });
      return updated;
    });
    setActiveWindowId(null);
  }, []);

  return (
    <WindowManagerContext.Provider
      value={{
        windows,
        activeWindowId,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
        updatePosition,
        cascadeWindows,
        closeAllWindows,
        isStartMenuOpen,
        setIsStartMenuOpen,
        selectedProjectForModal,
        setSelectedProjectForModal,
      }}
    >
      {children}
    </WindowManagerContext.Provider>
  );
};

export const useWindowManager = () => {
  const context = useContext(WindowManagerContext);
  if (!context) throw new Error('useWindowManager must be used within a WindowManagerProvider');
  return context;
};
