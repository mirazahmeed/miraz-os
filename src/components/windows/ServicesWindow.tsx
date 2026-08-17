import React from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { SERVICES_DATA } from '../../data/portfolioData';
import { useWindowManager } from '../../context/WindowManagerContext';
import { soundFx } from '../../utils/audio';

export const ServicesWindow: React.FC = () => {
  const { openWindow } = useWindowManager();

  const handleHireForService = () => {
    soundFx.playClick();
    openWindow('contact');
  };

  return (
    <RetroWindow
      id="services"
      menuItems={['File', 'Services', 'Packages', 'Help']}
      statusText="SERVICES.COM ready — 6 solutions available"
    >
      <div className="flex flex-col gap-4 font-ui">
        {/* Intro strip */}
        <div className="p-3 win-inset bg-neutral-900 text-white font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="text-yellow-300 font-bold flex items-center gap-1.5">
              <span>💼</span>
              <span>ENGINEERING SOLUTIONS & CONSULTING</span>
            </div>
            <div className="text-neutral-300 text-[11px] mt-0.5">
              High-velocity software engineering tailored for early-stage startups and growth teams.
            </div>
          </div>
          <button
            onClick={handleHireForService}
            className="win-outset bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1.5 font-pixel text-[10px] font-bold active:win-inset shrink-0"
          >
            REQUEST QUOTE
          </button>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="win-outset bg-neutral-100 p-3.5 flex flex-col justify-between hover:bg-neutral-50 transition-colors pixel-card group"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 border-b border-[#808080] pb-2 mb-2.5">
                  <div className="w-10 h-10 win-inset bg-white text-2xl flex items-center justify-center shrink-0">
                    {service.icon}
                  </div>
                  <span className="px-1.5 py-0.5 win-inset bg-yellow-100 text-amber-900 font-mono text-[9px] font-bold uppercase">
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-pixel text-xs font-bold text-neutral-900 group-hover:text-blue-900 mb-1.5">
                  {service.title}
                </h3>

                <p className="text-xs text-neutral-700 leading-relaxed mb-3 font-normal">
                  {service.description}
                </p>

                {/* Features list */}
                <div className="win-inset bg-white p-2 mb-3 text-[11px] font-mono text-neutral-800 space-y-1">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">✔</span>
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleHireForService}
                className="w-full win-outset bg-neutral-200 hover:bg-blue-800 hover:text-white text-neutral-900 font-mono text-xs py-1.5 px-3 active:win-inset transition-colors font-semibold"
              >
                Inquire for {service.title.split(' ')[0]} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </RetroWindow>
  );
};
