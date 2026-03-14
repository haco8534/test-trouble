import { useState } from 'react';
import { motion } from 'framer-motion';

interface ZenInputProps {
  onSendMessage: (message: string) => void;
  onGotIt: () => void;
}

export default function ZenInput({ onSendMessage, onGotIt }: ZenInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    if (value.trim()) {
      onSendMessage(value);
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
    <div className="bg-zen-bg border-t-2 border-zen-border">
      {/* Text input row */}
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <span className="text-zen-muted text-lg font-pixel cursor-pointer">+</span>
          <div className="flex-1">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="質問を入力..."
              className="w-full px-4 py-3 pixel-border-inset text-base font-pixel outline-none bg-zen-sidebar text-zen-text placeholder:text-zen-muted"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="pixel-btn bg-zen-accent text-white text-base font-pixel px-4 py-2"
          >
            送信
          </button>
          <span className="text-zen-muted text-lg cursor-pointer">😊</span>
          <span className="text-zen-muted text-lg cursor-pointer">🎤</span>
        </div>
      </div>

      {/* Got it button row */}
      <div className="px-5 pb-4 pt-1">
        <div className="flex items-center gap-3">
          <div className="w-6" /> {/* spacer to align with + icon above */}
          <span className="text-zen-muted text-sm font-pixel">@senpai</span>
          <motion.button
            onClick={onGotIt}
            className="pixel-btn bg-emerald-800 text-emerald-200 font-pixel text-base px-5 py-3"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97, y: 1 }}
          >
            [完全に理解した（Got it!）]
          </motion.button>
        </div>
      </div>
    </div>
  );
}
