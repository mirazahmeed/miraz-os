import React from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { WindowManagerProvider, useWindowManager } from './context/WindowManagerContext';
import { TopMenuBar } from './components/navigation/TopMenuBar';
import { DesktopIcons } from './components/desktop/DesktopIcons';
import { Taskbar } from './components/desktop/Taskbar';
import { StartMenu } from './components/desktop/StartMenu';
import { CRTEffect } from './components/common/CRTEffect';

// Windows
import { HeroWindow } from './components/windows/HeroWindow';
import { ProjectsWindow } from './components/windows/ProjectsWindow';
import { SkillsWindow } from './components/windows/SkillsWindow';
import { ExperienceWindow } from './components/windows/ExperienceWindow';
import { ServicesWindow } from './components/windows/ServicesWindow';
import { BlogWindow } from './components/windows/BlogWindow';
import { ContactWindow } from './components/windows/ContactWindow';
import { ScheduleWindow } from './components/windows/ScheduleWindow';
import { TerminalWindow } from './components/windows/TerminalWindow';
import { MinesweeperWindow } from './components/windows/MinesweeperWindow';
import { SystemInfoWindow } from './components/windows/SystemInfoWindow';
import { ProjectDetailModal } from './components/windows/ProjectDetailModal';
import { PERSONAL_INFO } from './data/portfolioData';

const MainDesktop: React.FC = () => {
  const { viewMode } = useTheme();
  const { openWindow } = useWindowManager();

  return (
    <div className="min-h-screen w-full retro-desktop-pattern flex flex-col justify-between pt-10 pb-12 overflow-x-hidden relative">
      <TopMenuBar />
      <CRTEffect />

      {viewMode === 'desktop' ? (
        /* Desktop OS Floating Windows Layout */
        <main className="flex-1 relative w-full h-[calc(100vh-80px)] overflow-hidden">
          <DesktopIcons />

          {/* Floating Windows Area */}
          <div className="absolute inset-0 pointer-events-none [&>*]:pointer-events-auto overflow-hidden">
            <HeroWindow />
            <ProjectsWindow />
            <SkillsWindow />
            <ExperienceWindow />
            <ServicesWindow />
            <BlogWindow />
            <ContactWindow />
            <ScheduleWindow />
            <TerminalWindow />
            <MinesweeperWindow />
            <SystemInfoWindow />
          </div>
        </main>
      ) : (
        /* Continuous Panoramic Flow Layout */
        <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 flex flex-col gap-6">
          {/* Quick Desktop Launch Bar */}
          <div className="win-outset bg-[var(--win-surface)] p-2.5 flex flex-wrap items-center justify-between gap-3 select-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">🪟</span>
              <div>
                <div className="font-pixel text-xs font-bold text-blue-900">
                  MIRAZ AHMED - PROGRAM MANAGER 3.1
                </div>
                <div className="font-mono text-[10px] text-neutral-600">
                  Click any module below to jump directly or open interactive apps
                </div>
              </div>
            </div>

            {/* Quick App Shortcut Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
              <button
                onClick={() => openWindow('terminal')}
                className="win-outset bg-neutral-900 text-[#00ff66] px-2.5 py-1 text-[11px] active:win-inset flex items-center gap-1"
              >
                <span>💻</span>
                <span>DOS Terminal</span>
              </button>
              <button
                onClick={() => openWindow('minesweeper')}
                className="win-outset bg-neutral-200 hover:bg-neutral-300 px-2.5 py-1 text-[11px] active:win-inset flex items-center gap-1"
              >
                <span>💣</span>
                <span>Minesweeper</span>
              </button>
              <button
                onClick={() => openWindow('schedule')}
                className="win-outset bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-2.5 py-1 text-[11px] active:win-inset flex items-center gap-1"
              >
                <span>📅</span>
                <span>Book Call</span>
              </button>
            </div>
          </div>

          {/* Sequential Windows Flow */}
          <HeroWindow />
          <ProjectsWindow />
          <SkillsWindow />
          <ExperienceWindow />
          <ServicesWindow />
          <BlogWindow />
          <ContactWindow />
          <ScheduleWindow />
          <TerminalWindow />
          <MinesweeperWindow />
          <SystemInfoWindow />

          {/* Flow Mode Footer */}
          <footer className="win-outset bg-[var(--win-surface)] p-4 text-center text-xs font-mono text-neutral-700 space-y-2 mt-4">
            <div className="flex flex-wrap items-center justify-center gap-4 text-neutral-800 font-bold">
              <a href={PERSONAL_INFO.studioUrl} target="_blank" rel="noreferrer" className="hover:underline">
                MIRAZ STUDIO
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="hover:underline">
                GitHub
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.twitter} target="_blank" rel="noreferrer" className="hover:underline">
                Twitter / X
              </a>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline text-blue-900">
                {PERSONAL_INFO.email}
              </a>
            </div>
            <p className="text-[11px] text-neutral-600">
              © {new Date().getFullYear()} {PERSONAL_INFO.name}. Designed & Built with Windows 3.1 / Retro OS Aesthetics & Modern Web Engineering.
            </p>
          </footer>
        </main>
      )}

      {/* Start Menu & Taskbar */}
      <StartMenu />
      <Taskbar />

      {/* Inspect Project Modal */}
      <ProjectDetailModal />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <WindowManagerProvider>
        <MainDesktop />
      </WindowManagerProvider>
    </ThemeProvider>
  );
}

export default App;
