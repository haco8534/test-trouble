import { motion } from 'framer-motion';

interface GotItButtonProps {
  onClick: () => void;
}

export default function GotItButton({ onClick }: GotItButtonProps) {
  return (
    <div className="px-6 py-5 bg-zen-bg border-t-2 border-zen-border">
      <div className="flex items-center gap-5">
        <span className="text-zen-muted text-xl font-pixel">+</span>
        <div className="flex-1 flex items-center gap-5">
          <span className="text-zen-muted text-lg font-pixel">@you</span>
          <motion.button
            onClick={onClick}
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
