import type { GamePhase } from '../types';

interface StatusBarProps {
  phase: GamePhase;
  countdown?: number;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function StatusBar({ phase, countdown }: StatusBarProps) {
  if (phase === 'zen' || phase === 'glitch') {
    return (
      <div className="flex items-center h-12 px-5 bg-zen-sidebar border-b-2 border-zen-border font-pixel select-none">
        <span className="text-zen-muted text-sm">10:00 AM</span>
        <span className="text-zen-border mx-3">|</span>
        <span className="text-zen-highlight font-pixel-en text-xs tracking-wider">
          Hello, Trouble.
        </span>
        <span className="text-zen-text ml-3 text-sm">(学習フェーズ)</span>
      </div>
    );
  }

  if (phase === 'trouble') {
    return (
      <div className="flex items-center h-12 px-5 bg-trouble-sidebar border-b-2 border-trouble-border font-pixel select-none">
        <span className="text-trouble-accent text-sm animate-pulse-red">10:05 AM</span>
        <span className="text-trouble-border mx-3">|</span>
        <span className="text-trouble-highlight font-pixel-en text-[10px] tracking-wider uppercase animate-pulse-red">
          CLIENT DEMO COUNTDOWN: {countdown !== undefined ? formatTime(countdown) : '09:12'}
        </span>
        <span className="text-trouble-border mx-3">|</span>
        <span className="text-trouble-text text-sm">(緊急対応中)</span>
        <div className="ml-auto flex items-center gap-2">
          <span className="inline-block w-3 h-3 bg-trouble-accent animate-blink" />
          <span className="text-trouble-accent text-xs font-pixel-en">ALERT</span>
        </div>
      </div>
    );
  }

  // celebration
  return (
    <div className="flex items-center h-12 px-5 bg-celebration-sidebar border-b-2 border-celebration-border font-pixel select-none">
      <span className="text-celebration-accent text-sm">10:15 AM</span>
      <span className="text-celebration-border mx-3">|</span>
      <span className="text-celebration-highlight font-pixel-en text-[10px] tracking-wider uppercase">
        STATUS: INCIDENT RESOLVED
      </span>
      <span className="text-celebration-border mx-3">|</span>
      <span className="text-celebration-gold text-sm">Demo Saved!</span>
      <span className="ml-2 animate-float text-lg">🎉</span>
    </div>
  );
}
