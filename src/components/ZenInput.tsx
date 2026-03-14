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
      <div className="px-6 pt-5 pb-3">
        <div className="flex items-center gap-4">
          <span className="text-zen-muted text-xl font-pixel cursor-pointer">+</span>
          <div className="flex-1">
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="質問を入力..."
              className="w-full px-5 py-4 pixel-border-inset text-xl font-pixel outline-none bg-zen-sidebar text-zen-text placeholder:text-zen-muted"
            />
          </div>
          <button
            onClick={handleSubmit}
            className="pixel-btn bg-zen-accent text-white text-xl font-pixel px-6 py-3"
          >
            送信
          </button>
          <span className="text-zen-muted text-xl cursor-pointer">😊</span>
          <span className="text-zen-muted text-xl cursor-pointer">🎤</span>
        </div>
      </div>

      {/* Got it button row */}
      <div className="px-6 pb-5 pt-2">
        <div className="flex items-center gap-4">
          <div className="w-7" /> {/* spacer to align with + icon above */}
          <span className="text-zen-muted text-lg font-pixel">@you</span>
          <motion.button
            onClick={onGotIt}
            className="pixel-btn bg-emerald-800 text-emerald-200 font-pixel text-xl px-7 py-4"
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
