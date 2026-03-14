import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface GlitchOverlayProps {
  active: boolean;
}

// Random pixel-art style glitch characters
const GLITCH_CHARS = '█▓▒░■□▪▫◼◻◾◽●○◐◑';

function randomGlitchChar() {
  return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
}

function randomGlitchLine(): string {
  const len = Math.floor(Math.random() * 30) + 10;
  return Array.from({ length: len }, randomGlitchChar).join('');
}

export default function GlitchOverlay({ active }: GlitchOverlayProps) {
  const [glitchLines, setGlitchLines] = useState<number[]>([]);
  const [corruptionText, setCorruptionText] = useState<string[]>([]);

  useEffect(() => {
    if (!active) return;

    const interval = setInterval(() => {
      const lines = Array.from(
        { length: Math.floor(Math.random() * 10) + 4 },
        () => Math.random() * 100,
      );
      setGlitchLines(lines);
      setCorruptionText(
        Array.from({ length: 3 }, randomGlitchLine),
      );
    }, 60);

    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Red flash overlay */}
      <motion.div
        className="absolute inset-0 bg-red-600"
        animate={{
          opacity: [0, 0.7, 0, 0.9, 0, 0.4, 0, 1, 0],
        }}
        transition={{
          duration: 2.5,
          times: [0, 0.1, 0.15, 0.2, 0.3, 0.5, 0.6, 0.9, 1],
          ease: 'easeInOut',
        }}
      />

      {/* Pixel scanlines */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)',
        }}
      />

      {/* Glitch horizontal blocks (pixel-style) */}
      {glitchLines.map((top, i) => (
        <div
          key={i}
          className="absolute left-0 right-0"
          style={{
            top: `${top}%`,
            height: `${Math.floor(Math.random() * 3 + 1) * 2}px`,
            backgroundColor: `rgba(255, ${Math.floor(Math.random() * 50)}, ${Math.floor(Math.random() * 50)}, 0.5)`,
            transform: `translateX(${Math.floor((Math.random() - 0.5) * 10) * 2}px)`,
          }}
        />
      ))}

      {/* Screen displacement */}
      <motion.div
        className="absolute inset-0"
        animate={{
          x: [0, -6, 4, -2, 6, 0, -8, 2, 0],
          y: [0, 2, -4, 2, -2, 4, -2, 0, 0],
        }}
        transition={{
          duration: 2.5,
          ease: 'easeInOut',
        }}
      />

      {/* Pixel-art ERROR text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.5, 1, 1.2, 1],
            opacity: [0, 1, 0.8, 1, 0],
          }}
          transition={{
            duration: 2.5,
            times: [0, 0.2, 0.4, 0.7, 1],
          }}
        >
          <div className="relative">
            <span
              className="absolute font-pixel-en text-5xl text-red-500"
              style={{ transform: 'translate(-3px, -2px)', opacity: 0.7 }}
            >
              ERROR
            </span>
            <span
              className="absolute font-pixel-en text-5xl text-cyan-500"
              style={{ transform: 'translate(3px, 2px)', opacity: 0.7 }}
            >
              ERROR
            </span>
            <span className="relative font-pixel-en text-5xl text-white">
              ERROR
            </span>
          </div>
        </motion.div>
      </div>

      {/* Corruption text lines */}
      <motion.div
        className="absolute bottom-16 left-0 right-0 text-center space-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0, 1, 0] }}
        transition={{
          duration: 2.5,
          times: [0, 0.3, 0.4, 0.6, 0.9],
        }}
      >
        {corruptionText.map((line, i) => (
          <div key={i} className="font-pixel text-red-400/60 text-xs tracking-widest">
            {line}
          </div>
        ))}
        <div className="font-pixel text-[11px] text-red-300 tracking-wider mt-2">
          ■■■ SYSTEM INTEGRITY COMPROMISED ■■■
        </div>
        <div className="font-pixel-en text-[8px] text-red-500 tracking-widest">
          SWITCHING TO INCIDENT MODE...
        </div>
      </motion.div>
    </motion.div>
  );
}
