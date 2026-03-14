import { motion } from 'framer-motion';

interface GotItButtonProps {
  onClick: () => void;
}

export default function GotItButton({ onClick }: GotItButtonProps) {
  return (
    <div className="px-5 py-4 bg-zen-bg border-t-2 border-zen-border">
      <div className="flex items-center gap-4">
        <span className="text-zen-muted text-lg font-pixel">+</span>
        <div className="flex-1 flex items-center gap-4">
          <span className="text-zen-muted text-base font-pixel">@senpai</span>
          <motion.button
            onClick={onClick}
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
