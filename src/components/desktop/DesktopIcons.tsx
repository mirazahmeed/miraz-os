import React from 'react';
import type { WindowId } from '../../types';
import { useWindowManager } from '../../context/WindowManagerContext';
import { soundFx } from '../../utils/audio';

interface DesktopIconItem {
  id: WindowId;
  label: string;
  icon: string;
  tag?: string;
}

const ICONS: DesktopIconItem[] = [
  { id: 'hero', label: 'README.TXT', icon: '📝', tag: 'About' },
  { id: 'projects', label: 'PROJECTS.EXE', icon: '🚀', tag: 'Featured' },
  { id: 'skills', label: 'SKILLS.INI', icon: '🛠️' },
  { id: 'experience', label: 'CAREER.LOG', icon: '📜' },
  { id: 'services', label: 'SERVICES.COM', icon: '💼' },
  { id: 'blog', label: 'ARTICLES.WRI', icon: '📰' },
  { id: 'contact', label: 'CONTACT.EXE', icon: '📬', tag: 'Hire' },
  { id: 'schedule', label: 'SCHEDULE.APP', icon: '📅' },
  { id: 'terminal', label: 'COMMAND.COM', icon: '💻' },
  { id: 'minesweeper', label: 'WINMINE.EXE', icon: '💣' },
  { id: 'systemInfo', label: 'SYSINFO.EXE', icon: 'ℹ️' },
];

export const DesktopIcons: React.FC = () => {
  const { openWindow } = useWindowManager();

  const handleIconClick = (id: WindowId) => {
    soundFx.playClick();
    openWindow(id);
  };

  return (
    <div className="grid grid-flow-col grid-rows-6 gap-3 p-4 w-fit select-none pointer-events-auto">
      {ICONS.map((item) => (
        <button
          key={item.id}
          onClick={() => handleIconClick(item.id)}
          onDoubleClick={() => handleIconClick(item.id)}
          className="group flex flex-col items-center justify-center w-24 p-2 rounded focus:outline-none hover:bg-white/10 active:bg-blue-600/30 transition-colors"
        >
          {/* Icon Badge Container */}
          <div className="relative w-12 h-12 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
            <span>{item.icon}</span>
            {item.tag && (
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-[9px] font-bold px-1 rounded-none border border-black uppercase">
                {item.tag}
              </span>
            )}
          </div>
          {/* Label */}
          <span className="mt-1 font-pixel text-[10px] text-white text-center tracking-tight px-1 py-0.5 rounded bg-black/60 border border-black/30 group-hover:bg-blue-900 group-hover:text-yellow-300 drop-shadow truncate w-full">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};
