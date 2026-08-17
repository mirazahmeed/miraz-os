import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RetroWindow } from '../common/RetroWindow';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useWindowManager } from '../../context/WindowManagerContext';
import { soundFx } from '../../utils/audio';

export const ContactWindow: React.FC = () => {
  const { openWindow } = useWindowManager();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full-Stack Web Development',
    budget: '$1,000 - $3,000',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playSuccess();

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore
    }

    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <RetroWindow
      id="contact"
      menuItems={['File', 'Send', 'AddressBook', 'Help']}
      statusText="CONTACT.EXE — SMTP Port: 587 (Ready to Dispatch)"
    >
      <div className="flex flex-col gap-4 font-ui">
        {/* Header Alert */}
        <div className="p-3 win-inset bg-neutral-900 text-white font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="text-yellow-300 font-bold flex items-center gap-1.5">
              <span>📬</span>
              <span>DIRECT CLIENT INQUIRY & DISPATCH</span>
            </div>
            <div className="text-neutral-300 text-[11px] mt-0.5">
              Currently accepting selected freelance, consulting, and full-time engineering contracts.
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              openWindow('schedule');
            }}
            className="win-outset bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 font-pixel text-[10px] font-bold active:win-inset shrink-0"
          >
            📅 BOOK A CALL
          </button>
        </div>

        {submitted ? (
          /* Confirmation State */
          <div className="win-inset bg-emerald-50 border border-emerald-300 p-6 text-center text-emerald-950 font-mono space-y-3 animate-in zoom-in-95 duration-100">
            <div className="text-4xl">🎉</div>
            <h3 className="font-pixel text-base font-bold text-emerald-900">
              TRANSMISSION DISPATCHED SUCCESSFULLY!
            </h3>
            <p className="text-xs text-neutral-700 max-w-md mx-auto font-ui">
              Thank you, <strong>{formData.name}</strong>. Your message regarding <em>{formData.service}</em> has been queued. Miraz will get back to you within 24 business hours at <u>{formData.email}</u>.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setSubmitted(false);
                  setFormData({ name: '', email: '', service: 'Full-Stack Web Development', budget: '$1,000 - $3,000', message: '' });
                }}
                className="win-outset bg-neutral-200 hover:bg-neutral-300 px-4 py-1.5 text-xs font-mono active:win-inset"
              >
                Send Another Message
              </button>
            </div>
          </div>
        ) : (
          /* Interactive Form */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="md:col-span-2 space-y-3 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    Your Name / Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Alex Walker"
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    Service Required
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  >
                    <option>Frontend Development (React/Next.js)</option>
                    <option>Full-Stack Web Application</option>
                    <option>UI/UX Design to Code Conversion</option>
                    <option>Performance Optimization</option>
                    <option>WebAssembly / Client-side Suite</option>
                    <option>Other Consultation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    Project Budget Range
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  >
                    <option>&lt; $1,000 (Small Task / Audit)</option>
                    <option>$1,000 - $3,000 (MVP / Landing)</option>
                    <option>$3,000 - $8,000 (Full-Stack SaaS)</option>
                    <option>$8,000+ (Comprehensive Product)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-neutral-800 font-bold mb-1">
                  Project Details & Goals *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your vision, timeline, and deliverables..."
                  className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                ></textarea>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-neutral-500 font-sans">
                  * All transmissions protected with end-to-end routing
                </span>
                <button
                  type="submit"
                  className="win-outset bg-blue-700 hover:bg-blue-800 text-white font-pixel text-xs px-6 py-2 active:win-inset font-bold flex items-center gap-1.5 shadow"
                >
                  <span>✉️</span>
                  <span>DISPATCH MESSAGE</span>
                </button>
              </div>
            </form>

            {/* Quick Contact & Socials Panel */}
            <div className="win-outset bg-neutral-100 p-3 space-y-3 font-mono text-xs flex flex-col justify-between">
              <div>
                <h4 className="font-pixel text-xs font-bold text-blue-900 mb-2 border-b border-[#808080] pb-1">
                  DIRECT CHANNELS
                </h4>

                {/* Email Copy Card */}
                <div className="win-inset bg-white p-2 mb-3">
                  <div className="text-[10px] text-neutral-500">PRIMARY INBOX:</div>
                  <div className="font-bold text-neutral-900 text-xs truncate mt-0.5">
                    {PERSONAL_INFO.email}
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="mt-1.5 w-full win-outset bg-neutral-200 hover:bg-neutral-300 py-1 text-[10px] active:win-inset"
                  >
                    {emailCopied ? '✅ Email Copied!' : '📋 Copy Email'}
                  </button>
                </div>

                {/* Social Badges */}
                <div className="space-y-1.5">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noreferrer"
                    className="win-outset bg-white p-1.5 flex items-center justify-between hover:bg-neutral-200"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>🐙</span>
                      <span>GitHub</span>
                    </span>
                    <span className="text-[10px] text-neutral-500">@mirazahmeed</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="win-outset bg-white p-1.5 flex items-center justify-between hover:bg-neutral-200"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>💼</span>
                      <span>LinkedIn</span>
                    </span>
                    <span className="text-[10px] text-neutral-500">/in/miraz7ahmed</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.twitter}
                    target="_blank"
                    rel="noreferrer"
                    className="win-outset bg-white p-1.5 flex items-center justify-between hover:bg-neutral-200"
                  >
                    <span className="flex items-center gap-1.5">
                      <span>🐦</span>
                      <span>Twitter / X</span>
                    </span>
                    <span className="text-[10px] text-neutral-500">@mirazahmeed1</span>
                  </a>
                </div>
              </div>

              {/* Location Badge */}
              <div className="win-inset bg-neutral-900 text-yellow-300 p-2 text-[11px]">
                <div className="font-bold">📍 BASE OF OPERATIONS</div>
                <div className="text-neutral-300">{PERSONAL_INFO.location} ({PERSONAL_INFO.timezone})</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </RetroWindow>
  );
};
