import React, { useState } from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { SKILLS_DATA } from '../../data/portfolioData';
import { soundFx } from '../../utils/audio';

const CATEGORIES = ['All', 'Frontend', 'Backend & DB', 'Tools & Cloud'] as const;

export const SkillsWindow: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCategoryChange = (cat: string) => {
    soundFx.playClick();
    setSelectedCategory(cat);
  };

  return (
    <RetroWindow
      id="skills"
      menuItems={['File', 'Analyze', 'Benchmark', 'Help']}
      statusText={`SKILLS.INI parsed (${filteredSkills.length} entries verified)`}
    >
      <div className="flex flex-col gap-4 font-ui">
        {/* Top Control Strip */}
        <div className="p-2.5 win-outset bg-neutral-200 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1 text-xs font-mono transition-all ${
                  selectedCategory === cat
                    ? 'win-inset bg-blue-900 text-white font-bold'
                    : 'win-outset bg-[var(--win-surface)] hover:bg-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 win-inset bg-white px-2 py-1 w-full sm:w-56">
            <span className="text-xs">🔍</span>
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Filter skill..."
              className="w-full text-xs font-mono bg-transparent outline-none text-neutral-900"
            />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredSkills.map((skill, idx) => {
            const blocksCount = Math.round((skill.level / 100) * 15);
            return (
              <div
                key={idx}
                className="win-outset bg-neutral-100 p-3 hover:bg-neutral-50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-pixel text-xs font-bold text-neutral-900">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs font-bold text-blue-900 bg-blue-100 px-1.5 py-0.5 border border-blue-300">
                      {skill.level}%
                    </span>
                  </div>

                  {skill.description && (
                    <p className="text-[11px] font-mono text-neutral-600 mb-2 truncate">
                      {skill.description}
                    </p>
                  )}
                </div>

                {/* Retro Segmented Progress Bar */}
                <div className="win-inset bg-black p-1 flex items-center gap-0.5">
                  {Array.from({ length: 15 }).map((_, blockIdx) => (
                    <div
                      key={blockIdx}
                      className={`h-3 flex-1 transition-all ${
                        blockIdx < blocksCount
                          ? 'bg-gradient-to-r from-emerald-500 to-green-400 border-r border-black/40'
                          : 'bg-neutral-900'
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* System Architecture Summary Box */}
        <div className="p-3 win-inset bg-blue-950 text-cyan-200 font-mono text-xs space-y-1.5">
          <div className="text-yellow-300 font-bold flex items-center gap-1">
            <span>⚙️</span>
            <span>SYSTEM DIAGNOSTIC SUMMARY</span>
          </div>
          <div className="text-[11px] leading-relaxed text-neutral-300">
            • <strong>Frontend Core:</strong> React 19, Next.js 16, TypeScript, Tailwind CSS v4, Framer Motion
            <br />
            • <strong>Backend & Cloud:</strong> Node.js, Express, REST APIs, MongoDB, Firebase, Stripe
            <br />
            • <strong>Specializations:</strong> WebAssembly In-Browser Processing, Multithreaded Web Workers, Design Systems
          </div>
        </div>
      </div>
    </RetroWindow>
  );
};
