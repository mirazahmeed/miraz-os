import React, { useState, useEffect } from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import { useTheme } from '../../context/ThemeContext';
import { AVAILABLE_THEMES } from '../../data/portfolioData';
import { soundFx } from '../../utils/audio';

export const TopMenuBar: React.FC = () => {
  const { openWindow, cascadeWindows } = useWindowManager();
  const { theme, setTheme, crtEnabled, setCrtEnabled, soundEnabled, setSoundEnabled, viewMode, setViewMode } = useTheme();

  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [timeString, setTimeString] = useState<string>('');
  const [cpuUsage, setCpuUsage] = useState<number>(14);

  // Live Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Subtle CPU fluctuation for authentic 90s system monitor
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(8 + Math.random() * 18));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.top-menu-bar')) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  const handleMenuClick = (menuName: string) => {
    soundFx.playClick();
    setActiveMenu(activeMenu === menuName ? null : menuName);
  };

  const executeAction = (action: () => void) => {
    action();
    setActiveMenu(null);
  };

  return (
    <header className="top-menu-bar fixed top-0 left-0 right-0 z-50 h-9 bg-[var(--win-surface)] text-[var(--win-text)] win-outset flex items-center justify-between px-2 text-xs select-none">
      {/* Left: Branding & Menu Items */}
      <div className="flex items-center gap-1">
        {/* System Icon */}
        <button
          onClick={() => handleMenuClick('system')}
          className="px-2 py-0.5 win-outset font-bold text-xs flex items-center gap-1 hover:bg-neutral-300 active:win-inset"
          title="System Menu"
        >
          <span className="text-sm">🪟</span>
          <span className="font-pixel font-bold hidden sm:inline">MIRAZ OS</span>
        </button>

        {/* Menu 1: File */}
        <div className="relative">
          <button
            onClick={() => handleMenuClick('file')}
            className={`px-2 py-1 rounded-none hover:bg-[var(--win-title-active)] hover:text-white ${
              activeMenu === 'file' ? 'bg-[var(--win-title-active)] text-white' : ''
            }`}
          >
            <u>F</u>ile
          </button>
          {activeMenu === 'file' && (
            <div className="absolute left-0 top-full mt-0.5 w-52 win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-xl z-50 p-1 flex flex-col gap-0.5">
              <button
                onClick={() => executeAction(() => openWindow('hero'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white flex items-center justify-between"
              >
                <span>📝 Open README.TXT</span>
                <span className="text-[10px] opacity-60">Ctrl+O</span>
              </button>
              <button
                onClick={() => executeAction(cascadeWindows)}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white flex items-center justify-between"
              >
                <span>🗂️ Cascade Windows</span>
                <span className="text-[10px] opacity-60">F5</span>
              </button>
              <button
                onClick={() => executeAction(() => setCrtEnabled((prev) => !prev))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white flex items-center justify-between"
              >
                <span>📺 Toggle CRT Scanlines</span>
                <span>{crtEnabled ? '✓' : ''}</span>
              </button>
              <div className="border-t border-[#808080] my-1"></div>
              <button
                onClick={() => executeAction(() => window.location.reload())}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                🔄 Restart Portfolio OS
              </button>
            </div>
          )}
        </div>

        {/* Menu 2: Programs / Windows */}
        <div className="relative">
          <button
            onClick={() => handleMenuClick('programs')}
            className={`px-2 py-1 rounded-none hover:bg-[var(--win-title-active)] hover:text-white ${
              activeMenu === 'programs' ? 'bg-[var(--win-title-active)] text-white' : ''
            }`}
          >
            <u>P</u>rograms
          </button>
          {activeMenu === 'programs' && (
            <div className="absolute left-0 top-full mt-0.5 w-56 win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-xl z-50 p-1 flex flex-col gap-0.5">
              <button
                onClick={() => executeAction(() => openWindow('projects'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                🚀 PROJECTS.EXE (Showcase)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('skills'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                🛠️ SKILLS.INI (Proficiency)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('experience'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                📜 CAREER.LOG (Experience)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('services'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                💼 SERVICES.COM (Solutions)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('blog'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                📰 ARTICLES.WRI (Blog)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('contact'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                📬 CONTACT.EXE (Inquire)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('terminal'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                💻 COMMAND.COM (DOS Prompt)
              </button>
              <button
                onClick={() => executeAction(() => openWindow('minesweeper'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                💣 WINMINE.EXE (Minesweeper)
              </button>
            </div>
          )}
        </div>

        {/* Menu 3: Options / Themes */}
        <div className="relative">
          <button
            onClick={() => handleMenuClick('themes')}
            className={`px-2 py-1 rounded-none hover:bg-[var(--win-title-active)] hover:text-white ${
              activeMenu === 'themes' ? 'bg-[var(--win-title-active)] text-white' : ''
            }`}
          >
            <u>T</u>hemes
          </button>
          {activeMenu === 'themes' && (
            <div className="absolute left-0 top-full mt-0.5 w-60 win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-xl z-50 p-1 flex flex-col gap-0.5">
              {AVAILABLE_THEMES.map((th) => (
                <button
                  key={th.id}
                  onClick={() => executeAction(() => setTheme(th.id))}
                  className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 border border-black inline-block shrink-0"
                      style={{ backgroundColor: th.bg }}
                    ></span>
                    <span>{th.name}</span>
                  </div>
                  {theme === th.id && <span className="font-bold">✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Menu 4: Help */}
        <div className="relative">
          <button
            onClick={() => handleMenuClick('help')}
            className={`px-2 py-1 rounded-none hover:bg-[var(--win-title-active)] hover:text-white ${
              activeMenu === 'help' ? 'bg-[var(--win-title-active)] text-white' : ''
            }`}
          >
            <u>H</u>elp
          </button>
          {activeMenu === 'help' && (
            <div className="absolute left-0 top-full mt-0.5 w-52 win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-xl z-50 p-1 flex flex-col gap-0.5">
              <button
                onClick={() => executeAction(() => openWindow('systemInfo'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                ℹ️ System Information
              </button>
              <button
                onClick={() => executeAction(() => openWindow('terminal'))}
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white"
              >
                💻 DOS Command Line Guide
              </button>
              <a
                href="https://github.com/mirazahmeed"
                target="_blank"
                rel="noreferrer"
                className="text-left px-2 py-1 hover:bg-[var(--win-title-active)] hover:text-white flex items-center justify-between"
              >
                <span>🐙 GitHub Profile</span>
                <span>↗</span>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Right: Status Indicators & Quick Toggles */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Available for Hire Status Light */}
        <button
          onClick={() => openWindow('contact')}
          title="Miraz is Available for Hire (Freelance & Full-time)"
          className="hidden md:flex items-center gap-1.5 px-2 py-0.5 win-inset bg-emerald-950/40 text-emerald-300 font-mono text-[11px]"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block"></span>
          <span className="font-semibold">AVAILABLE FOR HIRE</span>
        </button>

        {/* View Mode Toggle: Desktop OS vs Flow View */}
        <button
          onClick={() => {
            soundFx.playClick();
            setViewMode(viewMode === 'desktop' ? 'scroll' : 'desktop');
          }}
          title={viewMode === 'desktop' ? 'Switch to Continuous Flow View' : 'Switch to Desktop Windows OS View'}
          className="px-2 py-0.5 win-outset font-mono text-[11px] hover:bg-neutral-200 active:win-inset flex items-center gap-1"
        >
          <span>{viewMode === 'desktop' ? '🖥️ OS' : '📜 Flow'}</span>
        </button>

        {/* CRT Scanline Toggle */}
        <button
          onClick={() => {
            soundFx.playClick();
            setCrtEnabled((prev) => !prev);
          }}
          title={crtEnabled ? 'Disable CRT Scanlines' : 'Enable CRT Scanlines'}
          className={`px-1.5 py-0.5 win-outset font-mono text-[11px] ${crtEnabled ? 'bg-amber-100 font-bold' : ''}`}
        >
          📺 CRT
        </button>

        {/* Sound Toggle */}
        <button
          onClick={() => setSoundEnabled((prev) => !prev)}
          title={soundEnabled ? 'Mute Sound FX' : 'Unmute Sound FX'}
          className="px-1.5 py-0.5 win-outset text-xs hover:bg-neutral-200 active:win-inset"
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>

        {/* CPU Activity Bar */}
        <div className="hidden lg:flex items-center gap-1 px-1.5 py-0.5 win-inset bg-black text-[#00ff66] font-mono text-[10px]">
          <span>CPU</span>
          <span className="w-6 text-right">{cpuUsage}%</span>
        </div>

        {/* Clock */}
        <div className="px-2 py-0.5 win-inset bg-[var(--win-surface)] font-mono text-[11px] font-bold tracking-tight">
          {timeString || '12:00 PM'}
        </div>
      </div>
    </header>
  );
};
