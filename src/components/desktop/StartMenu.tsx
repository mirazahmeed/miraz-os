import React from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import type { WindowId } from '../../types';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundFx } from '../../utils/audio';

export const StartMenu: React.FC = () => {
  const { isStartMenuOpen, setIsStartMenuOpen, openWindow, cascadeWindows } = useWindowManager();

  if (!isStartMenuOpen) return null;

  const handleLaunch = (id: WindowId) => {
    soundFx.playClick();
    openWindow(id);
    setIsStartMenuOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={() => setIsStartMenuOpen(false)}
      />

      {/* Start Menu Container */}
      <div className="fixed bottom-10 left-1 z-50 w-72 sm:w-80 win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-2xl flex select-none animate-in fade-in zoom-in-95 duration-100">
        {/* Left Side Retro Gradient Banner */}
        <div className="w-10 bg-gradient-to-t from-blue-900 via-blue-800 to-indigo-950 flex flex-col justify-end p-2 border-r border-[#808080]">
          <span className="font-pixel text-xs text-white font-bold tracking-widest -rotate-90 origin-bottom-left whitespace-nowrap mb-6">
            MIRAZ OS 3.1
          </span>
        </div>

        {/* Menu Items Area */}
        <div className="flex-1 p-1.5 flex flex-col gap-1 text-xs">
          {/* User Profile Header */}
          <div className="p-2 win-inset bg-white/70 mb-1 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-blue-900 text-white font-pixel flex items-center justify-center text-sm font-bold border border-black shrink-0">
              MA
            </div>
            <div className="truncate">
              <div className="font-bold text-xs truncate">{PERSONAL_INFO.name}</div>
              <div className="text-[10px] text-neutral-600 truncate">{PERSONAL_INFO.role}</div>
            </div>
          </div>

          {/* Programs List */}
          <button
            onClick={() => handleLaunch('projects')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">🚀</span>
            <div>
              <div className="font-bold">Projects Portfolio</div>
              <div className="text-[10px] opacity-75">ForgeUI, FileForge, E-Commerce</div>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('skills')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">🛠️</span>
            <div>
              <div className="font-bold">Skills Matrix</div>
              <div className="text-[10px] opacity-75">React, Next.js, Node.js, WASM</div>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('experience')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">📜</span>
            <div>
              <div className="font-bold">Experience & Journey</div>
              <div className="text-[10px] opacity-75">Freelance, Studio & Education</div>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('services')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">💼</span>
            <div>
              <div className="font-bold">Services & Solutions</div>
              <div className="text-[10px] opacity-75">Frontend, Full-Stack & UI/UX</div>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('blog')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">📰</span>
            <div>
              <div className="font-bold">Articles & Insights</div>
              <div className="text-[10px] opacity-75">AI Automation, Architecture</div>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('terminal')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">💻</span>
            <div>
              <div className="font-bold">DOS Command Prompt</div>
              <div className="text-[10px] opacity-75">Interactive CLI interface</div>
            </div>
          </button>

          <button
            onClick={() => handleLaunch('minesweeper')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left"
          >
            <span className="text-base">💣</span>
            <div>
              <div className="font-bold">Minesweeper Game</div>
              <div className="text-[10px] opacity-75">Classic retro easter egg</div>
            </div>
          </button>

          <div className="border-t border-[#808080] my-1"></div>

          <button
            onClick={() => handleLaunch('contact')}
            className="flex items-center gap-2.5 px-2.5 py-1.5 bg-yellow-100 hover:bg-yellow-200 border border-amber-400 text-left font-bold text-amber-950"
          >
            <span className="text-base">✉️</span>
            <div>
              <div>Hire / Contact Miraz</div>
              <div className="text-[10px] font-normal">Available for new opportunities</div>
            </div>
          </button>

          <div className="border-t border-[#808080] my-1"></div>

          {/* System actions */}
          <button
            onClick={() => {
              cascadeWindows();
              setIsStartMenuOpen(false);
            }}
            className="flex items-center gap-2.5 px-2.5 py-1 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left text-[11px]"
          >
            <span>🗂️</span>
            <span>Cascade All Windows</span>
          </button>

          <button
            onClick={() => {
              soundFx.playBeep();
              window.location.reload();
            }}
            className="flex items-center gap-2.5 px-2.5 py-1 hover:bg-[var(--win-title-active)] hover:text-white rounded-none text-left text-[11px]"
          >
            <span>🔄</span>
            <span>Restart Portfolio OS...</span>
          </button>
        </div>
      </div>
    </>
  );
};
