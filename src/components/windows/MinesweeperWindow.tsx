import React, { useState, useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { RetroWindow } from '../common/RetroWindow';
import { soundFx } from '../../utils/audio';

const ROWS = 9;
const COLS = 9;
const MINES_COUNT = 10;

interface Cell {
  r: number;
  c: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export const MinesweeperWindow: React.FC = () => {
  const [board, setBoard] = useState<Cell[][]>([]);
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');
  const [minesLeft, setMinesLeft] = useState<number>(MINES_COUNT);
  const [timer, setTimer] = useState<number>(0);
  const [isFacePressed, setIsFacePressed] = useState<boolean>(false);

  // Initialize Board
  const initBoard = useCallback(() => {
    soundFx.playClick();
    const newBoard: Cell[][] = [];
    for (let r = 0; r < ROWS; r++) {
      const row: Cell[] = [];
      for (let c = 0; c < COLS; c++) {
        row.push({
          r,
          c,
          isMine: false,
          isRevealed: false,
          isFlagged: false,
          neighborMines: 0,
        });
      }
      newBoard.push(row);
    }

    // Place mines randomly
    let placed = 0;
    while (placed < MINES_COUNT) {
      const r = Math.floor(Math.random() * ROWS);
      const c = Math.floor(Math.random() * COLS);
      if (!newBoard[r][c].isMine) {
        newBoard[r][c].isMine = true;
        placed++;
      }
    }

    // Calculate neighbors
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!newBoard[r][c].isMine) {
          let count = 0;
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr;
              const nc = c + dc;
              if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && newBoard[nr][nc].isMine) {
                count++;
              }
            }
          }
          newBoard[r][c].neighborMines = count;
        }
      }
    }

    setBoard(newBoard);
    setGameState('idle');
    setMinesLeft(MINES_COUNT);
    setTimer(0);
  }, []);

  useEffect(() => {
    initBoard();
  }, [initBoard]);

  // Timer Tick
  useEffect(() => {
    if (gameState !== 'playing') return;
    const interval = setInterval(() => {
      setTimer((prev) => Math.min(prev + 1, 999));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState]);

  // Flood fill reveal
  const revealCell = (r: number, c: number) => {
    if (gameState === 'won' || gameState === 'lost') return;

    soundFx.playClick();
    if (gameState === 'idle') {
      setGameState('playing');
    }

    const currentCell = board[r][c];
    if (currentCell.isRevealed || currentCell.isFlagged) return;

    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));

    if (currentCell.isMine) {
      // Hit a mine!
      soundFx.playBeep();
      setGameState('lost');
      // Reveal all mines
      newBoard.forEach((row) =>
        row.forEach((cell) => {
          if (cell.isMine) cell.isRevealed = true;
        })
      );
      setBoard(newBoard);
      return;
    }

    // Flood fill algorithm for zero neighbours
    const queue: [number, number][] = [[r, c]];
    newBoard[r][c].isRevealed = true;

    while (queue.length > 0) {
      const [currR, currC] = queue.shift()!;
      if (newBoard[currR][currC].neighborMines === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = currR + dr;
            const nc = currC + dc;
            if (
              nr >= 0 &&
              nr < ROWS &&
              nc >= 0 &&
              nc < COLS &&
              !newBoard[nr][nc].isRevealed &&
              !newBoard[nr][nc].isFlagged &&
              !newBoard[nr][nc].isMine
            ) {
              newBoard[nr][nc].isRevealed = true;
              if (newBoard[nr][nc].neighborMines === 0) {
                queue.push([nr, nc]);
              }
            }
          }
        }
      }
    }

    // Check victory
    let nonMineUnrevealed = 0;
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        if (!newBoard[row][col].isMine && !newBoard[row][col].isRevealed) {
          nonMineUnrevealed++;
        }
      }
    }

    if (nonMineUnrevealed === 0) {
      setGameState('won');
      soundFx.playSuccess();
      try {
        confetti({ particleCount: 100, spread: 70 });
      } catch {
        // Ignore
      }
    }

    setBoard(newBoard);
  };

  // Flag toggle
  const handleContextMenu = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (gameState === 'won' || gameState === 'lost') return;

    soundFx.playClick();
    const newBoard = board.map((row) => row.map((cell) => ({ ...cell })));
    const cell = newBoard[r][c];

    if (cell.isRevealed) return;

    if (cell.isFlagged) {
      cell.isFlagged = false;
      setMinesLeft((prev) => prev + 1);
    } else if (minesLeft > 0) {
      cell.isFlagged = true;
      setMinesLeft((prev) => prev - 1);
    }

    setBoard(newBoard);
  };

  const getNumberColor = (num: number) => {
    switch (num) {
      case 1:
        return 'text-blue-700';
      case 2:
        return 'text-green-700';
      case 3:
        return 'text-red-600';
      case 4:
        return 'text-indigo-900';
      case 5:
        return 'text-red-900';
      case 6:
        return 'text-teal-700';
      default:
        return 'text-black';
    }
  };

  return (
    <RetroWindow
      id="minesweeper"
      menuItems={['Game', 'Options', 'Help']}
      statusText="WINMINE.EXE — 10 Mines (9x9 Grid)"
      className="max-w-[360px]"
    >
      <div className="flex flex-col items-center gap-3 p-2 bg-[var(--win-surface)] win-outset">
        {/* Score & Smiley Dashboard */}
        <div className="w-full win-inset bg-[var(--win-surface)] p-2 flex items-center justify-between">
          {/* Mines Counter Display */}
          <div className="bg-black text-red-600 font-mono text-xl px-2 py-0.5 win-inset font-bold tracking-widest">
            {String(Math.max(0, minesLeft)).padStart(3, '0')}
          </div>

          {/* Smiley Reset Button */}
          <button
            onClick={initBoard}
            onMouseDown={() => setIsFacePressed(true)}
            onMouseUp={() => setIsFacePressed(false)}
            className="w-8 h-8 win-outset bg-[var(--win-surface)] flex items-center justify-center text-lg active:win-inset"
            title="Reset Game"
          >
            {gameState === 'won'
              ? '😎'
              : gameState === 'lost'
              ? '😵'
              : isFacePressed
              ? '😮'
              : '🙂'}
          </button>

          {/* Timer Display */}
          <div className="bg-black text-red-600 font-mono text-xl px-2 py-0.5 win-inset font-bold tracking-widest">
            {String(timer).padStart(3, '0')}
          </div>
        </div>

        {/* Minesweeper Grid */}
        <div className="win-inset bg-[#808080] p-1 grid grid-cols-9 gap-[1px]">
          {board.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                onClick={() => revealCell(r, c)}
                onContextMenu={(e) => handleContextMenu(e, r, c)}
                className={`w-7 h-7 font-pixel text-xs font-bold flex items-center justify-center select-none ${
                  cell.isRevealed
                    ? cell.isMine
                      ? 'bg-red-500 border border-neutral-600'
                      : 'bg-neutral-200 border border-neutral-400'
                    : 'win-outset bg-[var(--win-surface)] hover:bg-neutral-200 active:win-inset'
                }`}
              >
                {cell.isRevealed ? (
                  cell.isMine ? (
                    '💣'
                  ) : cell.neighborMines > 0 ? (
                    <span className={getNumberColor(cell.neighborMines)}>
                      {cell.neighborMines}
                    </span>
                  ) : (
                    ''
                  )
                ) : cell.isFlagged ? (
                  '🚩'
                ) : (
                  ''
                )}
              </button>
            ))
          )}
        </div>

        {/* Quick Instructions */}
        <div className="text-[10px] font-mono text-neutral-600 text-center">
          Left Click: Reveal • Right Click: Flag 🚩
        </div>
      </div>
    </RetroWindow>
  );
};
