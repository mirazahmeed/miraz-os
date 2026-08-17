import React from 'react';
import { useWindowManager } from '../../context/WindowManagerContext';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { soundFx } from '../../utils/audio';

export const ProjectDetailModal: React.FC = () => {
  const { selectedProjectForModal, setSelectedProjectForModal } = useWindowManager();

  if (!selectedProjectForModal) return null;

  const project = PROJECTS_DATA.find((p) => p.id === selectedProjectForModal);
  if (!project) return null;

  const handleClose = () => {
    soundFx.playWindowClose();
    setSelectedProjectForModal(null);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none">
      <div className="win-outset bg-[var(--win-surface)] text-[var(--win-text)] w-full max-w-2xl shadow-2xl p-1 animate-in zoom-in-95 duration-100 flex flex-col max-h-[90vh]">
        {/* Title Bar */}
        <div className="win-titlebar-active px-2 py-1 flex items-center justify-between text-xs font-bold font-pixel">
          <div className="flex items-center gap-2 truncate">
            <span>{project.icon}</span>
            <span className="truncate">{project.title.toUpperCase()} - PROPERTIES</span>
          </div>
          <button
            onClick={handleClose}
            className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-red-600 hover:text-white active:win-inset"
          >
            ✕
          </button>
        </div>

        {/* Tab Header Strip */}
        <div className="flex items-center gap-1 px-2 pt-1 border-b border-[#808080] bg-[var(--win-surface)] text-xs font-mono">
          <span className="win-outset bg-white px-3 py-1 font-bold border-b-0 -mb-[1px]">General</span>
          <span className="px-3 py-1 text-neutral-600">Architecture</span>
          <span className="px-3 py-1 text-neutral-600">Security</span>
        </div>

        {/* Content Body */}
        <div className="win-inset bg-white p-4 overflow-y-auto flex-1 text-neutral-900 font-ui text-xs space-y-4">
          {/* Header Info */}
          <div className="flex items-start gap-4 pb-3 border-b border-neutral-200">
            <div className="w-16 h-16 win-outset bg-neutral-100 text-4xl flex items-center justify-center shrink-0">
              {project.icon}
            </div>
            <div className="flex-1">
              <h2 className="font-pixel text-base font-bold text-blue-900">
                {project.title}
              </h2>
              <div className="font-mono text-xs text-neutral-600 mt-0.5">
                {project.subtitle}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2 py-0.5 win-outset bg-yellow-100 text-amber-900 font-mono text-[10px] font-bold">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-neutral-500">
                  Release: {project.year}
                </span>
              </div>
            </div>
          </div>

          {/* Deep-Dive Overview */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-900 mb-1 flex items-center gap-1">
              <span>📋</span> Overview & Implementation
            </h4>
            <p className="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-2.5 win-inset">
              {project.longDescription || project.description}
            </p>
          </div>

          {/* Key Architectural Highlights */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-900 mb-1.5 flex items-center gap-1">
              <span>⚡</span> Key Technical Highlights
            </h4>
            <div className="space-y-1.5">
              {project.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-neutral-50 p-2 win-inset">
                  <span className="text-emerald-700 font-bold">✔</span>
                  <span className="font-mono text-xs text-neutral-800">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack Grid */}
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-blue-900 mb-1.5 flex items-center gap-1">
              <span>🛠️</span> Technologies Deployed
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 win-outset bg-neutral-100 text-neutral-900 font-mono text-xs font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="flex items-center justify-between p-2 bg-[var(--win-surface)] border-t border-[#808080]">
          <div className="text-[11px] font-mono text-neutral-600 truncate">
            Path: C:\PORTFOLIO\{project.id.toUpperCase()}.EXE
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick()}
              className="win-outset bg-blue-700 hover:bg-blue-800 text-white font-pixel text-xs px-4 py-1.5 active:win-inset flex items-center gap-1.5 font-bold"
            >
              <span>RUN LIVE DEMO</span>
              <span>↗</span>
            </a>
            <button
              onClick={handleClose}
              className="win-outset bg-neutral-200 hover:bg-neutral-300 px-4 py-1.5 text-xs font-mono active:win-inset"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
