import React, { useState } from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useWindowManager } from '../../context/WindowManagerContext';
import { soundFx } from '../../utils/audio';

export const HeroWindow: React.FC = () => {
  const { openWindow } = useWindowManager();
  const [copied, setCopied] = useState(false);

  const cliCommand = "npx miraz-portfolio";

  const handleCopyCommand = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(cliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <RetroWindow
      id="hero"
      menuItems={['File', 'Profile', 'Terminal', 'Help']}
      statusText="README.TXT loaded (1,024 bytes) — Status: Available for Hire"
    >
      <div className="flex flex-col gap-6 font-ui">
        {/* Retro Header Banner with Pixel Aesthetic */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-neutral-900 via-[#0a192f] to-neutral-900 border-2 border-black text-white shadow-inner relative overflow-hidden">
          {/* Subtle Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:24px_24px] opacity-30"></div>

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-yellow-400 text-black font-pixel text-[10px] font-bold uppercase tracking-wider">
                  SYSTEM READY
                </span>
                <span className="text-emerald-400 font-mono text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                  {PERSONAL_INFO.timezone}
                </span>
              </div>

              <h1 className="font-pixel text-2xl sm:text-3xl text-yellow-300 tracking-wide drop-shadow-[2px_2px_0px_#000000]">
                {PERSONAL_INFO.name}
              </h1>

              <div className="font-mono text-sm sm:text-base text-cyan-300 mt-1 flex flex-wrap items-center gap-2">
                <span className="font-bold">{PERSONAL_INFO.role}</span>
                <span className="text-neutral-500">•</span>
                <span className="text-neutral-300">Software Engineer & UI Craftsman</span>
              </div>
            </div>

            {/* Quick Action Badges */}
            <div className="flex flex-col sm:flex-row gap-2 shrink-0">
              <a
                href={PERSONAL_INFO.studioUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 win-outset bg-neutral-800 text-cyan-300 font-mono text-xs font-bold hover:bg-neutral-700 active:win-inset flex items-center gap-1.5"
              >
                <span>🌐</span>
                <span>MIRAZ STUDIO</span>
                <span className="text-[10px]">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bio & Tagline */}
        <div className="p-4 win-inset bg-amber-50/50 border border-amber-200/80 text-neutral-800 flex flex-col gap-2.5">
          <div className="font-mono text-xs font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
            <span>📌</span>
            <span>MISSION STATEMENT & BIO</span>
          </div>
          <p className="text-base sm:text-lg font-medium leading-relaxed text-neutral-900">
            "{PERSONAL_INFO.tagline}"
          </p>
          <p className="text-sm text-neutral-700 leading-relaxed font-normal">
            {PERSONAL_INFO.bio}
          </p>
        </div>

        {/* Quick CLI Installer Box */}
        <div className="p-3 win-inset bg-black text-[#00ff66] font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-inner">
          <div className="flex items-center gap-2 truncate">
            <span className="text-yellow-400">&gt;</span>
            <span className="text-neutral-400">Quick CLI Run:</span>
            <span className="text-white font-bold bg-neutral-800 px-2 py-0.5 border border-neutral-700">
              {cliCommand}
            </span>
          </div>
          <button
            onClick={handleCopyCommand}
            className="win-outset bg-neutral-800 hover:bg-neutral-700 text-white px-3 py-1 text-xs font-mono active:win-inset shrink-0 flex items-center gap-1"
          >
            <span>{copied ? '✅' : '📋'}</span>
            <span>{copied ? 'Copied!' : 'Copy Command'}</span>
          </button>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PERSONAL_INFO.metrics.map((metric, idx) => (
            <div
              key={idx}
              className="win-outset bg-neutral-100 p-3 text-center flex flex-col items-center justify-center hover:bg-neutral-50 transition-colors"
            >
              <div className="font-pixel text-xl sm:text-2xl text-blue-900 font-bold">
                {metric.value}
              </div>
              <div className="font-mono text-[11px] text-neutral-600 uppercase tracking-tight mt-0.5">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Direct Action Hub */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            onClick={() => {
              soundFx.playClick();
              openWindow('projects');
            }}
            className="flex-1 min-w-[140px] win-outset bg-blue-700 hover:bg-blue-800 text-white font-pixel text-xs py-2.5 px-4 font-bold active:win-inset flex items-center justify-center gap-2 shadow"
          >
            <span>🚀</span>
            <span>EXPLORE PROJECTS</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              openWindow('contact');
            }}
            className="flex-1 min-w-[140px] win-outset bg-yellow-400 hover:bg-yellow-500 text-black font-pixel text-xs py-2.5 px-4 font-bold active:win-inset flex items-center justify-center gap-2 shadow"
          >
            <span>✉️</span>
            <span>HIRE ME / CONTACT</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              openWindow('schedule');
            }}
            className="flex-1 min-w-[140px] win-outset bg-emerald-700 hover:bg-emerald-800 text-white font-pixel text-xs py-2.5 px-4 font-bold active:win-inset flex items-center justify-center gap-2 shadow"
          >
            <span>📅</span>
            <span>SCHEDULE MEETING</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClick();
              openWindow('terminal');
            }}
            className="win-outset bg-neutral-800 hover:bg-neutral-900 text-[#00ff66] font-mono text-xs py-2.5 px-4 active:win-inset flex items-center justify-center gap-1.5"
          >
            <span>💻</span>
            <span>DOS CLI</span>
          </button>
        </div>
      </div>
    </RetroWindow>
  );
};
