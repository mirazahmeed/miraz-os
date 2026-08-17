import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { RetroWindow } from '../common/RetroWindow';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { soundFx } from '../../utils/audio';

const AVAILABLE_TIMES = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '07:30 PM',
  '09:00 PM',
];

export const ScheduleWindow: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow');
  const [selectedTime, setSelectedTime] = useState<string>('03:30 PM');
  const [callType, setCallType] = useState<string>('30-Min Project Discovery Call');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [topic, setTopic] = useState<string>('');
  const [isBooked, setIsBooked] = useState<boolean>(false);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playSuccess();
    try {
      confetti({
        particleCount: 70,
        spread: 50,
      });
    } catch {
      // Ignore
    }
    setIsBooked(true);
  };

  return (
    <RetroWindow
      id="schedule"
      menuItems={['File', 'Calendar', 'Timezone', 'Help']}
      statusText={`SCHEDULE.APP — Timezone: ${PERSONAL_INFO.timezone}`}
    >
      <div className="flex flex-col gap-4 font-ui">
        {/* Intro */}
        <div className="p-3 win-inset bg-blue-950 text-white font-mono text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <div className="text-yellow-300 font-bold flex items-center gap-1.5">
              <span>📅</span>
              <span>DIRECT MEETING SCHEDULER</span>
            </div>
            <div className="text-neutral-300 text-[11px] mt-0.5">
              Book a dedicated video session with Miraz to align on scope, architecture, or timelines.
            </div>
          </div>
          <span className="px-2 py-1 win-outset bg-neutral-800 text-emerald-400 font-bold text-[11px]">
            ONLINE SYNC
          </span>
        </div>

        {isBooked ? (
          <div className="win-inset bg-emerald-50 border border-emerald-300 p-6 text-center text-emerald-950 font-mono space-y-3 animate-in zoom-in-95 duration-100">
            <div className="text-4xl">🗓️</div>
            <h3 className="font-pixel text-base font-bold text-emerald-900">
              MEETING RESERVED WITH MIRAZ AHMED!
            </h3>
            <div className="win-outset bg-white p-3 max-w-sm mx-auto text-left space-y-1.5 text-xs text-neutral-800">
              <div><strong>Attendee:</strong> {name} ({email})</div>
              <div><strong>Session:</strong> {callType}</div>
              <div><strong>Scheduled:</strong> {selectedDate} at {selectedTime} (GMT+6)</div>
              <div><strong>Platform:</strong> Google Meet (Invite dispatched to email)</div>
            </div>
            <p className="text-xs text-neutral-600 max-w-md mx-auto">
              A calendar invite link has been recorded. Miraz will confirm the invitation shortly.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  soundFx.playClick();
                  setIsBooked(false);
                  setName('');
                  setEmail('');
                  setTopic('');
                }}
                className="win-outset bg-neutral-200 hover:bg-neutral-300 px-4 py-1.5 text-xs font-mono active:win-inset"
              >
                Schedule Another Slot
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            {/* Left: Slot & Type Selection */}
            <div className="win-outset bg-neutral-100 p-3.5 space-y-3">
              <div>
                <label className="block text-neutral-800 font-bold mb-1">
                  1. Meeting Type
                </label>
                <select
                  value={callType}
                  onChange={(e) => setCallType(e.target.value)}
                  className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                >
                  <option>30-Min Project Discovery Call</option>
                  <option>45-Min Technical Architecture Review</option>
                  <option>30-Min UI/UX Design Consultation</option>
                  <option>60-Min Full-Stack Scoping & Quote</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-800 font-bold mb-1">
                  2. Select Preferred Day
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {['Today', 'Tomorrow', 'In 2 Days', 'In 3 Days', 'This Friday', 'Next Monday'].map((day) => (
                    <button
                      type="button"
                      key={day}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedDate(day);
                      }}
                      className={`p-1.5 text-center text-xs transition-all ${
                        selectedDate === day
                          ? 'win-inset bg-blue-900 text-white font-bold'
                          : 'win-outset bg-white hover:bg-neutral-200 text-neutral-900'
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-neutral-800 font-bold mb-1">
                  3. Select Time Slot (GMT+6)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-36 overflow-y-auto p-1 win-inset bg-white">
                  {AVAILABLE_TIMES.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => {
                        soundFx.playClick();
                        setSelectedTime(time);
                      }}
                      className={`p-1.5 text-center text-xs font-mono transition-all ${
                        selectedTime === time
                          ? 'win-inset bg-emerald-800 text-white font-bold'
                          : 'win-outset bg-neutral-100 hover:bg-neutral-200 text-neutral-900'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Participant Details */}
            <div className="win-outset bg-neutral-100 p-3.5 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="font-pixel text-xs font-bold text-blue-900 border-b border-[#808080] pb-1">
                  PARTICIPANT CREDENTIALS
                </h4>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    Email for Google Meet Invite *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sarah@startup.io"
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-neutral-800 font-bold mb-1">
                    What would you like to discuss?
                  </label>
                  <textarea
                    rows={3}
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Brief agenda or questions..."
                    className="w-full win-inset bg-white p-2 text-xs outline-none text-neutral-900"
                  ></textarea>
                </div>
              </div>

              <div className="pt-2 border-t border-[#808080]">
                <button
                  type="submit"
                  className="w-full win-outset bg-emerald-700 hover:bg-emerald-800 text-white font-pixel text-xs py-2.5 px-4 font-bold active:win-inset flex items-center justify-center gap-1.5 shadow"
                >
                  <span>CONFIRM RESERVATION</span>
                  <span>✓</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </RetroWindow>
  );
};
