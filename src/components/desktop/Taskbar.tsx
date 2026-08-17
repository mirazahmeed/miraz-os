import React from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import type { WindowId } from '../../types';
import { soundFx } from '../../utils/audio';

export const Taskbar: React.FC = () => {
  const {
    windows,
    activeWindowId,
    focusWindow,
    openWindow,
    minimizeWindow,
    isStartMenuOpen,
    setIsStartMenuOpen,
  } = useWindowManager();

  const handleStartToggle = () => {
    soundFx.playClick();
    setIsStartMenuOpen((prev) => !prev);
  };

  const handleTaskTabClick = (id: WindowId) => {
    soundFx.playClick();
    const win = windows[id];
    if (win.isMinimized) {
      openWindow(id);
    } else if (activeWindowId === id) {
      minimizeWindow(id);
    } else {
      focusWindow(id);
    }
  };

  const openWindows = (Object.keys(windows) as WindowId[]).filter((key) => windows[key].isOpen);

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-10 bg-[var(--win-surface)] text-[var(--win-text)] win-outset z-50 flex items-center justify-between px-1.5 select-none">
      {/* Left: Start Button & Quick Tasks */}
      <div className="flex items-center gap-1.5 flex-1 overflow-x-auto py-0.5">
        {/* Start Button */}
        <button
          onClick={handleStartToggle}
          className={`h-7 px-2.5 flex items-center gap-1.5 font-pixel text-xs font-bold ${
            isStartMenuOpen ? 'win-btn-pressed bg-neutral-300' : 'win-btn'
          }`}
        >
          <span className="text-sm">🪟</span>
          <span>Start</span>
        </button>

        {/* Separator */}
        <div className="h-6 w-[2px] bg-[#808080] border-r border-white mx-1"></div>

        {/* Open Windows Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto">
          {openWindows.map((winId) => {
            const win = windows[winId];
            const isActive = activeWindowId === winId && !win.isMinimized;
            return (
              <button
                key={winId}
                onClick={() => handleTaskTabClick(winId)}
                className={`h-7 max-w-[170px] px-2 flex items-center gap-1.5 text-xs truncate transition-all ${
                  isActive
                    ? 'win-inset bg-neutral-200 font-bold border-[#808080]'
                    : 'win-outset bg-[var(--win-surface)] hover:bg-neutral-200'
                }`}
              >
                <span className="text-xs">{win.icon}</span>
                <span className="truncate font-mono text-[11px]">{win.title.split(' - ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Quick Action Shortcuts */}
      <div className="flex items-center gap-1 shrink-0 pl-2">
        <a
          href="https://github.com/mirazahmeed"
          target="_blank"
          rel="noreferrer"
          title="GitHub"
          className="h-7 px-2 win-outset bg-[var(--win-surface)] flex items-center gap-1 text-[11px] font-mono hover:bg-neutral-200"
        >
          <span>🐙</span>
          <span className="hidden md:inline">GitHub</span>
        </a>
        <a
          href="https://www.linkedin.com/in/miraz7ahmed/"
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
          className="h-7 px-2 win-outset bg-[var(--win-surface)] flex items-center gap-1 text-[11px] font-mono hover:bg-neutral-200"
        >
          <span>💼</span>
          <span className="hidden md:inline">LinkedIn</span>
        </a>
        <button
          onClick={() => {
            soundFx.playClick();
            openWindow('contact');
          }}
          className="h-7 px-2.5 win-outset bg-amber-200 text-amber-950 font-bold font-mono text-[11px] flex items-center gap-1 hover:bg-amber-300 active:win-inset"
        >
          <span>✉️</span>
          <span>Hire Miraz</span>
        </button>
      </div>
    </footer>
  );
};
