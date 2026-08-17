import React from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const SystemInfoWindow: React.FC = () => {
  return (
    <RetroWindow
      id="systemInfo"
      menuItems={['File', 'Diagnostics', 'About', 'Help']}
      statusText="SYSINFO.EXE — Diagnostics: All subsystems nominal"
    >
      <div className="flex flex-col gap-4 font-ui text-xs">
        {/* System Title Banner */}
        <div className="flex items-center gap-4 p-3 win-outset bg-neutral-100">
          <div className="w-12 h-12 win-inset bg-blue-900 text-yellow-300 font-pixel text-2xl flex items-center justify-center shrink-0">
            🪟
          </div>
          <div>
            <h2 className="font-pixel text-sm font-bold text-blue-900">
              MIRAZ PORTFOLIO OPERATING SYSTEM
            </h2>
            <div className="font-mono text-[11px] text-neutral-600">
              Version 3.10 (Build 2024.08) • Designed & Engineered by {PERSONAL_INFO.name}
            </div>
          </div>
        </div>

        {/* Specs Table */}
        <div className="win-inset bg-white p-3 font-mono space-y-2 text-neutral-900">
          <div className="grid grid-cols-3 gap-2 border-b border-neutral-200 pb-1 font-bold text-neutral-700">
            <span>PARAMETER</span>
            <span className="col-span-2">SPECIFICATION</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Developer:</span>
            <span className="col-span-2 font-bold">{PERSONAL_INFO.name} ({PERSONAL_INFO.role})</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Brand Studio:</span>
            <span className="col-span-2">{PERSONAL_INFO.studio} (<a href={PERSONAL_INFO.studioUrl} target="_blank" rel="noreferrer" className="text-blue-700 underline">mirazstudio.xyz</a>)</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Frontend Engine:</span>
            <span className="col-span-2">React 19, TypeScript, Tailwind CSS v4, Web Workers</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Audio Subsystem:</span>
            <span className="col-span-2">Web Audio API 16-Bit Harmonic Sound Synthesizer</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Primary Contact:</span>
            <span className="col-span-2 font-bold text-blue-900">{PERSONAL_INFO.email}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Location Base:</span>
            <span className="col-span-2">{PERSONAL_INFO.location} ({PERSONAL_INFO.timezone})</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <span className="text-neutral-500">Academic:</span>
            <span className="col-span-2">{PERSONAL_INFO.education.degree} — {PERSONAL_INFO.education.institution}</span>
          </div>
        </div>

        {/* Copyright notice */}
        <div className="p-2.5 win-outset bg-neutral-200 text-neutral-700 font-mono text-[10px] text-center">
          © {new Date().getFullYear()} Miraz Ahmed. Built with retro aesthetics & modern high-performance web architecture.
        </div>
      </div>
    </RetroWindow>
  );
};
