import { useState } from 'react';
import type { GamePhase } from '../types';

interface MessageInputProps {
  phase: GamePhase;
  onSubmit: (message: string) => void;
  placeholder?: string;
  buttonLabel?: string;
}

export default function MessageInput({
  phase,
  onSubmit,
  placeholder,
  buttonLabel,
}: MessageInputProps) {
  const [value, setValue] = useState('');
  const isTrouble = phase === 'trouble';
  const isCelebration = phase === 'celebration';

  const t = isTrouble
    ? {
        bg: 'bg-trouble-bg',
        border: 'border-trouble-border',
        inputBg: 'bg-trouble-sidebar text-trouble-text placeholder:text-trouble-muted',
        btnBg: 'bg-trouble-accent text-white',
        muted: 'text-trouble-muted',
      }
    : isCelebration
      ? {
          bg: 'bg-celebration-bg',
          border: 'border-celebration-border',
          inputBg: 'bg-celebration-sidebar text-celebration-text placeholder:text-celebration-muted',
          btnBg: 'bg-celebration-accent text-black',
          muted: 'text-celebration-muted',
        }
      : {
          bg: 'bg-zen-bg',
          border: 'border-zen-border',
          inputBg: 'bg-zen-sidebar text-zen-text placeholder:text-zen-muted',
          btnBg: 'bg-zen-accent text-white',
          muted: 'text-zen-muted',
        };

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit(value);
      setValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={`${t.bg} border-t-2 ${t.border} px-6 py-5`}>
      <div className="flex items-center gap-4">
        <span className={`text-xl cursor-pointer ${t.muted} font-pixel`}>+</span>
        <div className="flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder || 'メッセージを入力...'}
            className={`w-full px-5 py-4 pixel-border-inset text-xl font-pixel outline-none ${t.inputBg}`}
          />
        </div>
        {buttonLabel && (
          <button
            onClick={handleSubmit}
            className={`pixel-btn ${t.btnBg} text-xl font-pixel px-7 py-3`}
          >
            {buttonLabel}
          </button>
        )}
        <span className={`text-xl cursor-pointer ${t.muted}`}>🎤</span>
      </div>
    </div>
  );
}
