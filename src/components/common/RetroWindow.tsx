import React, { useRef, useState, useEffect } from 'react';
import type { WindowId } from '../../types';
import { useWindowManager } from '../../context/WindowManagerContext';
import { useTheme } from '../../context/ThemeContext';

interface RetroWindowProps {
  id: WindowId;
  children: React.ReactNode;
  menuItems?: string[];
  statusText?: string;
  className?: string;
}

export const RetroWindow: React.FC<RetroWindowProps> = ({
  id,
  children,
  menuItems = ['File', 'Edit', 'View', 'Help'],
  statusText = 'Ready',
  className = '',
}) => {
  const { windows, activeWindowId, focusWindow, closeWindow, minimizeWindow, maximizeWindow, updatePosition } = useWindowManager();
  const { viewMode } = useTheme();

  const winState = windows[id];
  const isActive = activeWindowId === id;

  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; posX: number; posY: number }>({
    startX: 0,
    startY: 0,
    posX: 0,
    posY: 0,
  });

  // Handle Dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if (viewMode === 'scroll' || winState.isMaximized) return;
    if ((e.target as HTMLElement).closest('button')) return;

    focusWindow(id);
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: winState.position.x,
      posY: winState.position.y,
    };
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - dragRef.current.startX;
      const deltaY = e.clientY - dragRef.current.startY;
      const newX = Math.max(10, dragRef.current.posX + deltaX);
      const newY = Math.max(40, dragRef.current.posY + deltaY);
      updatePosition(id, { x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, id, updatePosition]);

  if (!winState.isOpen || winState.isMinimized) {
    return null;
  }

  // Scroll mode rendering (panoramic card style embedded in flow)
  if (viewMode === 'scroll') {
    return (
      <section
        id={id}
        onClick={() => focusWindow(id)}
        className={`win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-2xl mb-8 w-full max-w-5xl mx-auto rounded-none p-1 transition-all ${className}`}
      >
        {/* Titlebar */}
        <div className={`px-2 py-1 flex items-center justify-between font-bold text-xs tracking-wider select-none ${isActive ? 'win-titlebar-active' : 'win-titlebar-inactive'}`}>
          <div className="flex items-center gap-2 truncate">
            <span className="text-sm">{winState.icon}</span>
            <span className="font-pixel text-[11px] uppercase tracking-wide truncate">{winState.title}</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => minimizeWindow(id)}
              title="Minimize"
              className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-neutral-200 active:win-inset"
            >
              ▼
            </button>
            <button
              onClick={() => maximizeWindow(id)}
              title="Maximize"
              className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-neutral-200 active:win-inset"
            >
              ▲
            </button>
            <button
              onClick={() => closeWindow(id)}
              title="Close"
              className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-red-500 hover:text-white active:win-inset"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Menu bar strip */}
        <div className="flex items-center gap-3 px-2 py-0.5 text-xs border-b border-[#808080] bg-[var(--win-surface)] select-none">
          {menuItems.map((item, idx) => (
            <span
              key={idx}
              className="cursor-pointer hover:bg-[var(--win-title-active)] hover:text-white px-1.5 py-0.5 rounded-none"
            >
              <u>{item.charAt(0)}</u>{item.slice(1)}
            </span>
          ))}
        </div>

        {/* Window Inner Body */}
        <div className="win-inset bg-white/90 text-neutral-900 p-4 min-h-[160px] overflow-auto">
          {children}
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between text-[11px] font-mono px-2 py-0.5 mt-1 border-t border-[#808080] text-neutral-700 bg-[var(--win-surface)]">
          <span className="truncate">● {statusText}</span>
          <span className="opacity-75">PORTFOLIO_OS v3.1</span>
        </div>
      </section>
    );
  }

  // Desktop Floating Window Mode
  const style: React.CSSProperties = winState.isMaximized
    ? {
        position: 'fixed',
        top: 36,
        left: 0,
        width: '100vw',
        height: 'calc(100vh - 72px)',
        zIndex: winState.zIndex,
      }
    : {
        position: 'absolute',
        top: `${winState.position.y}px`,
        left: `${winState.position.x}px`,
        width: `min(94vw, ${winState.size.width}px)`,
        maxHeight: 'calc(100vh - 100px)',
        zIndex: winState.zIndex,
      };

  return (
    <div
      style={style}
      onClick={() => focusWindow(id)}
      className={`win-outset bg-[var(--win-surface)] text-[var(--win-text)] shadow-2xl flex flex-col p-1 transition-shadow duration-75 select-none ${className}`}
    >
      {/* Titlebar with Drag Handler */}
      <div
        onMouseDown={handleMouseDown}
        className={`px-2 py-1 flex items-center justify-between font-bold text-xs tracking-wider cursor-move select-none ${isActive ? 'win-titlebar-active' : 'win-titlebar-inactive'}`}
      >
        <div className="flex items-center gap-2 truncate">
          <span className="text-sm">{winState.icon}</span>
          <span className="font-pixel text-[11px] uppercase tracking-wide truncate">{winState.title}</span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(id);
            }}
            title="Minimize"
            className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-neutral-200 active:win-inset"
          >
            ▼
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              maximizeWindow(id);
            }}
            title="Maximize"
            className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-neutral-200 active:win-inset"
          >
            {winState.isMaximized ? '❐' : '▲'}
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(id);
            }}
            title="Close"
            className="w-5 h-4 bg-[var(--win-surface)] text-[var(--win-text)] text-[10px] font-mono win-outset flex items-center justify-center hover:bg-red-500 hover:text-white active:win-inset"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Menu bar strip */}
      <div className="flex items-center gap-3 px-2 py-0.5 text-xs border-b border-[#808080] bg-[var(--win-surface)] select-none">
        {menuItems.map((item, idx) => (
          <span
            key={idx}
            className="cursor-pointer hover:bg-[var(--win-title-active)] hover:text-white px-1.5 py-0.5 rounded-none"
          >
            <u>{item.charAt(0)}</u>{item.slice(1)}
          </span>
        ))}
      </div>

      {/* Content Body */}
      <div className="win-inset bg-white/95 text-neutral-900 p-4 flex-1 overflow-auto max-h-[calc(80vh-80px)]">
        {children}
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono px-2 py-0.5 mt-1 border-t border-[#808080] text-neutral-700 bg-[var(--win-surface)]">
        <span className="truncate">● {statusText}</span>
        <span className="opacity-75">MIRAZ OS v3.1</span>
      </div>
    </div>
  );
};
