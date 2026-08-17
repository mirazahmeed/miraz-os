import React, { useState, useRef, useEffect } from 'react';
import { RetroWindow } from '../common/RetroWindow';
import { PERSONAL_INFO, PROJECTS_DATA, SKILLS_DATA, SERVICES_DATA } from '../../data/portfolioData';
import { useWindowManager } from '../../context/WindowManagerContext';
import { useTheme } from '../../context/ThemeContext';
import type { ThemeId } from '../../types';
import { soundFx } from '../../utils/audio';

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'success' | 'info';
  text: string;
}

export const TerminalWindow: React.FC = () => {
  const { openWindow, closeWindow } = useWindowManager();
  const { setTheme } = useTheme();

  const [inputVal, setInputVal] = useState<string>('');
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: 'info', text: 'MIRAZ DOS Version 6.22 (C) Copyright Miraz Studio 2024.' },
    { type: 'info', text: 'Type "help" to view available terminal commands.' },
    { type: 'output', text: ' ' },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = inputVal.trim();
    if (!raw) return;

    soundFx.playClick();
    const parts = raw.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const arg = parts[1]?.toLowerCase();

    // Append to command history
    setCommandHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);

    const newHistory: TerminalLine[] = [...history, { type: 'input', text: `C:\\USERS\\MIRAZ> ${raw}` }];

    switch (mainCmd) {
      case 'help':
        newHistory.push(
          { type: 'info', text: '================ AVAILABLE COMMANDS ================' },
          { type: 'output', text: '  about        : Display biography & profile credentials' },
          { type: 'output', text: '  skills       : Output technical skills and proficiencies' },
          { type: 'output', text: '  projects     : List featured software projects and links' },
          { type: 'output', text: '  services     : Display engineering solutions offered' },
          { type: 'output', text: '  contact      : Open contact dialog or show email channel' },
          { type: 'output', text: '  hire         : Dispatch inquiry & open hire prompt' },
          { type: 'output', text: '  schedule     : Launch the 1-on-1 meeting scheduler' },
          { type: 'output', text: '  theme <name> : Switch theme (win31, win95, vaporwave, dos, cyberpunk)' },
          { type: 'output', text: '  clear / cls  : Clear the command prompt display' },
          { type: 'output', text: '  date / time  : Display system timestamp' },
          { type: 'output', text: '  gui          : Launch graphical interface window' },
          { type: 'output', text: '  exit         : Close the command prompt' },
          { type: 'info', text: '====================================================' }
        );
        break;

      case 'about':
      case 'bio':
        newHistory.push(
          { type: 'success', text: `👤 ${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}` },
          { type: 'output', text: `Studio: ${PERSONAL_INFO.studio} (${PERSONAL_INFO.studioUrl})` },
          { type: 'output', text: `Location: ${PERSONAL_INFO.location} [${PERSONAL_INFO.timezone}]` },
          { type: 'output', text: `Tagline: "${PERSONAL_INFO.tagline}"` },
          { type: 'output', text: `Metrics: 4+ Years Exp • 20+ Projects • 10+ Happy Clients` }
        );
        break;

      case 'skills':
        newHistory.push({ type: 'info', text: '--- TOP TECHNICAL PROFICIENCIES ---' });
        SKILLS_DATA.forEach((s) => {
          newHistory.push({ type: 'output', text: `  [${s.category}] ${s.name.padEnd(26, ' ')} : ${s.level}%` });
        });
        break;

      case 'projects':
        newHistory.push({ type: 'info', text: '--- SHIPPED SOFTWARE CATALOG ---' });
        PROJECTS_DATA.forEach((p) => {
          newHistory.push({
            type: 'output',
            text: `* ${p.title} -> ${p.url} [${p.techStack.slice(0, 3).join(', ')}]`,
          });
        });
        break;

      case 'services':
        newHistory.push({ type: 'info', text: '--- ENGINEERING SOLUTIONS ---' });
        SERVICES_DATA.forEach((s) => {
          newHistory.push({ type: 'output', text: `• ${s.title}: ${s.description}` });
        });
        break;

      case 'hire':
      case 'contact':
        newHistory.push(
          { type: 'success', text: `📬 Email: ${PERSONAL_INFO.email}` },
          { type: 'output', text: `Opening CONTACT.EXE interface...` }
        );
        openWindow('contact');
        break;

      case 'schedule':
        newHistory.push({ type: 'success', text: `Opening SCHEDULE.APP calendar...` });
        openWindow('schedule');
        break;

      case 'theme':
        if (['win31', 'win95', 'vaporwave', 'dos', 'cyberpunk'].includes(arg)) {
          setTheme(arg as ThemeId);
          newHistory.push({ type: 'success', text: `✓ Theme switched to [${arg}].` });
        } else {
          newHistory.push({
            type: 'error',
            text: `Invalid theme. Available options: win31, win95, vaporwave, dos, cyberpunk`,
          });
        }
        break;

      case 'clear':
      case 'cls':
        setHistory([]);
        setInputVal('');
        return;

      case 'date':
      case 'time':
        newHistory.push({ type: 'output', text: `System Time: ${new Date().toString()}` });
        break;

      case 'gui':
        openWindow('hero');
        newHistory.push({ type: 'output', text: 'Launching GUI Program Manager...' });
        break;

      case 'exit':
        closeWindow('terminal');
        break;

      default:
        newHistory.push({
          type: 'error',
          text: `'${raw}' is not recognized as an internal or external command. Type "help" for info.`,
        });
        soundFx.playBeep();
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInputVal(commandHistory[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setInputVal('');
        }
      }
    }
  };

  return (
    <RetroWindow
      id="terminal"
      menuItems={['File', 'Edit', 'Terminal', 'Help']}
      statusText="COMMAND.COM — 80x25 Character Mode"
    >
      <div
        onClick={() => inputRef.current?.focus()}
        className="bg-black text-[#00ff66] font-mono text-xs sm:text-sm p-4 min-h-[300px] h-full flex flex-col justify-between cursor-text select-text"
      >
        <div className="space-y-1 overflow-y-auto max-h-[360px]">
          {history.map((line, idx) => (
            <div
              key={idx}
              className={`leading-relaxed ${
                line.type === 'error'
                  ? 'text-red-400 font-bold'
                  : line.type === 'success'
                  ? 'text-yellow-300 font-bold'
                  : line.type === 'info'
                  ? 'text-cyan-300'
                  : 'text-[#00ff66]'
              }`}
            >
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input Line */}
        <form onSubmit={handleCommand} className="flex items-center gap-2 mt-3 pt-2 border-t border-neutral-800">
          <span className="text-yellow-400 select-none">C:\USERS\MIRAZ&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-[#00ff66] outline-none font-mono text-xs sm:text-sm caret-white"
            autoFocus
          />
          <span className="w-2 h-4 bg-[#00ff66] blink-cursor"></span>
        </form>
      </div>
    </RetroWindow>
  );
};
