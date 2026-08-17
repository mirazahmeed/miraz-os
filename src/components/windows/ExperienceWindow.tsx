import React from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { EXPERIENCE_DATA, PERSONAL_INFO } from '../../data/portfolioData';

export const ExperienceWindow: React.FC = () => {
  return (
    <RetroWindow
      id="experience"
      menuItems={['File', 'Timeline', 'Export', 'Help']}
      statusText="CAREER.LOG parsed — 4 career nodes documented"
    >
      <div className="flex flex-col gap-5 font-ui">
        {/* Education & Metrics Summary Card */}
        <div className="p-4 win-inset bg-neutral-900 text-white font-mono text-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="text-yellow-400 font-bold text-sm flex items-center gap-1.5 mb-1">
              <span>🎓</span>
              <span>ACADEMIC FOUNDATION</span>
            </div>
            <div className="text-neutral-200 font-semibold">{PERSONAL_INFO.education.degree}</div>
            <div className="text-neutral-400 text-[11px]">{PERSONAL_INFO.education.institution} • {PERSONAL_INFO.education.years}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 win-outset bg-neutral-800 text-emerald-400 font-bold text-xs">
              STATUS: {PERSONAL_INFO.education.status.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Timeline Log Nodes */}
        <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[2px] before:bg-blue-900">
          {EXPERIENCE_DATA.map((item) => (
            <div key={item.id} className="relative win-outset bg-neutral-100 p-4">
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[23px] top-4 w-4 h-4 rounded-none bg-yellow-400 border-2 border-black flex items-center justify-center font-bold text-[9px] shadow">
                ◆
              </div>

              {/* Role & Company Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-[#808080] pb-2 mb-3">
                <div>
                  <h3 className="font-pixel text-sm font-bold text-blue-900">
                    {item.role}
                  </h3>
                  <div className="font-mono text-xs font-semibold text-neutral-800">
                    {item.company}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 win-inset bg-white text-neutral-800 font-mono text-[11px] font-bold">
                    {item.period}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500">
                    ({item.location})
                  </span>
                </div>
              </div>

              {/* Bullet Descriptions */}
              <ul className="space-y-1.5 mb-3 text-xs text-neutral-700 font-ui">
                {item.description.map((desc, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2">
                    <span className="text-blue-700 font-bold text-xs mt-0.5">►</span>
                    <span className="leading-relaxed">{desc}</span>
                  </li>
                ))}
              </ul>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-1 pt-2 border-t border-neutral-200">
                {item.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-1.5 py-0.5 win-outset bg-neutral-200 text-neutral-800 text-[10px] font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </RetroWindow>
  );
};
