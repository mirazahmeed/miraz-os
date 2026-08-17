import React, { useState, useMemo } from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { useWindowManager } from '../../context/WindowManagerContext';
import { soundFx } from '../../utils/audio';

const CATEGORIES = ['All', 'Featured', 'Next.js / React', 'Tools & WASM', 'E-Commerce', 'Full-Stack'] as const;

export const ProjectsWindow: React.FC = () => {
  const { setSelectedProjectForModal } = useWindowManager();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((proj) => {
      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : selectedCategory === 'Featured'
          ? proj.featured
          : proj.category === selectedCategory || proj.techStack.some((t) => t.includes(selectedCategory));

      const matchesSearch =
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (cat: string) => {
    soundFx.playClick();
    setSelectedCategory(cat);
  };

  const handleInspect = (projectId: string) => {
    soundFx.playFloppySeek();
    setSelectedProjectForModal(projectId);
  };

  return (
    <RetroWindow
      id="projects"
      menuItems={['File', 'Filter', 'Run', 'View', 'Help']}
      statusText={`${filteredProjects.length} executable file(s) available in PROJECTS.DIR`}
    >
      <div className="flex flex-col gap-4 font-ui">
        {/* Top Filter and Search Strip */}
        <div className="p-2.5 win-outset bg-neutral-200 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-2.5 py-1 text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'win-inset bg-blue-900 text-white font-bold'
                    : 'win-outset bg-[var(--win-surface)] hover:bg-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="flex items-center gap-1.5 win-inset bg-white px-2 py-1 min-w-[220px]">
            <span className="text-xs">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search stack, project..."
              className="w-full text-xs font-mono bg-transparent outline-none text-neutral-900 placeholder:text-neutral-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-neutral-500 hover:text-black font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="win-outset bg-neutral-100 p-3 flex flex-col justify-between pixel-card hover:border-blue-900 transition-all group"
            >
              <div>
                {/* Header with Icon, Title & Badge */}
                <div className="flex items-start justify-between gap-2 border-b border-[#808080] pb-2 mb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 win-inset bg-white flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="font-pixel text-sm font-bold text-neutral-900 group-hover:text-blue-800 transition-colors">
                        {project.title}
                      </h3>
                      <div className="font-mono text-[11px] text-neutral-600">
                        {project.subtitle}
                      </div>
                    </div>
                  </div>
                  {project.badge && (
                    <span className="px-1.5 py-0.5 bg-yellow-300 text-neutral-900 border border-black font-mono text-[9px] font-bold uppercase shrink-0">
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs text-neutral-700 leading-relaxed mb-3">
                  {project.description}
                </p>

                {/* Highlights */}
                <div className="win-inset bg-white p-2 mb-3 text-[11px] font-mono text-neutral-800 space-y-1">
                  {project.highlights.slice(0, 3).map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-1.5">
                      <span className="text-blue-700 font-bold">►</span>
                      <span className="line-clamp-1">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-1.5 py-0.5 win-outset bg-neutral-200 text-neutral-800 text-[10px] font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-[#808080]">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => soundFx.playClick()}
                  className="flex-1 win-outset bg-blue-700 hover:bg-blue-800 text-white font-pixel text-[11px] py-1.5 px-2 text-center active:win-inset flex items-center justify-center gap-1 font-bold"
                >
                  <span>LAUNCH APP</span>
                  <span>↗</span>
                </a>
                <button
                  onClick={() => handleInspect(project.id)}
                  className="win-outset bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-mono text-xs py-1.5 px-3 active:win-inset flex items-center gap-1"
                >
                  <span>🔍</span>
                  <span>Inspect</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="win-inset bg-white p-8 text-center text-neutral-600 font-mono text-xs">
            <div className="text-2xl mb-2">📁 [EMPTY DIRECTORY]</div>
            <div>No projects found matching the selected filter or search terms.</div>
          </div>
        )}
      </div>
    </RetroWindow>
  );
};
