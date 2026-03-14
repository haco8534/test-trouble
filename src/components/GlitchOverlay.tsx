import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import FireParticles from './FireParticles';

interface GlitchOverlayProps {
  active: boolean;
}

/**
 * 3-phase fire transition overlay:
 *   Phase 1 (0–1s):   Ominous signs — screen shakes, color shifts
 *   Phase 2 (1–3.2s): Full blaze — fire particles, screen crumbles
 *   Phase 3 (3.2–4s): Fade to trouble mode
 */
export default function GlitchOverlay({ active }: GlitchOverlayProps) {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);
  const [crackLines, setCrackLines] = useState<Array<{ x: number; y: number; angle: number; len: number }>>([]);

  // Phase sequencing
  useEffect(() => {
    if (!active) {
      setPhase(1);
      setCrackLines([]);
      return;
    }

    // Phase 1 → Phase 2
    const t1 = setTimeout(() => setPhase(2), 1000);
    // Phase 2 → Phase 3
    const t2 = setTimeout(() => setPhase(3), 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [active]);

  // Generate crack lines during phase 1
  useEffect(() => {
    if (!active || phase !== 1) return;

    const interval = setInterval(() => {
      setCrackLines(prev => [
        ...prev.slice(-8),
        {
          x: Math.random() * 100,
          y: Math.random() * 100,
          angle: Math.random() * 360,
          len: 30 + Math.random() * 60,
        },
      ]);
    }, 150);

    return () => clearInterval(interval);
  }, [active, phase]);

  if (!active) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* ====== PHASE 1: Ominous signs ====== */}
      <AnimatePresence>
        {phase >= 1 && (
          <>
            {/* Slow hue-shift + desaturation filter on everything */}
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 2 ? 0 : 1 }}
              style={{
                backdropFilter: 'hue-rotate(15deg) saturate(1.5) brightness(0.9)',
                WebkitBackdropFilter: 'hue-rotate(15deg) saturate(1.5) brightness(0.9)',
              }}
            />

            {/* Crack lines spreading across screen */}
            {crackLines.map((line, i) => (
              <motion.div
                key={`crack-${i}`}
                className="absolute"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 0.7 }}
                transition={{ duration: 0.3 }}
                style={{
                  left: `${line.x}%`,
                  top: `${line.y}%`,
                  width: `${line.len}px`,
                  height: '2px',
                  background: 'linear-gradient(90deg, transparent, #ff4400, #ff8800, transparent)',
                  transform: `rotate(${line.angle}deg)`,
                  transformOrigin: 'left center',
                  boxShadow: '0 0 8px #ff440080, 0 0 16px #ff440040',
                }}
              />
            ))}

            {/* Subtle screen shake via parent */}
            <motion.div
              className="absolute inset-0"
              animate={{
                x: [0, -2, 1, -1, 2, 0],
                y: [0, 1, -1, 0, 1, 0],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </>
        )}
      </AnimatePresence>

      {/* ====== PHASE 2: Full blaze ====== */}
      <AnimatePresence>
        {phase >= 2 && (
          <>
            {/* Dark overlay building up */}
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{
                background: 'linear-gradient(to top, #1a0000 0%, #0d0000 40%, rgba(0,0,0,0.95) 100%)',
              }}
            />

            {/* Fire glow from bottom */}
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.6, 0.4, 0.7, 0.5, 0.8, 0.6],
              }}
              transition={{
                duration: 2,
                ease: 'easeInOut',
              }}
              style={{
                background: 'radial-gradient(ellipse at 50% 100%, #ff440060 0%, #ff220040 30%, transparent 70%)',
              }}
            />

            {/* Secondary fire glow (pulsing) */}
            <motion.div
              className="absolute inset-0"
              animate={{
                opacity: [0.3, 0.6, 0.3, 0.7, 0.4],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                background: 'radial-gradient(ellipse at 50% 110%, #ff660050 0%, #ff330030 40%, transparent 70%)',
              }}
            />

            {/* Fire particles — FULL BLAZE */}
            <FireParticles
              intensity={phase === 3 ? 'medium' : 'high'}
              active={true}
              className="z-[52]"
            />

            {/* Screen shake — violent */}
            <motion.div
              className="absolute inset-0"
              animate={{
                x: [0, -8, 6, -4, 8, -2, 6, -6, 0],
                y: [0, 4, -6, 4, -4, 6, -2, 4, 0],
                rotate: [0, -0.5, 0.3, -0.2, 0.5, -0.3, 0.2, -0.4, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />

            {/* ====== Center text: 炎上 ====== */}
            <div className="absolute inset-0 flex items-center justify-center z-[53]">
              <motion.div
                initial={{ scale: 0, opacity: 0, y: 50 }}
                animate={{
                  scale: [0, 1.3, 1, 1.1, 1],
                  opacity: [0, 1, 0.9, 1, phase === 3 ? 0 : 0.9],
                  y: [50, 0, 0, 0, phase === 3 ? -30 : 0],
                }}
                transition={{
                  duration: phase === 3 ? 0.8 : 2.2,
                  times: [0, 0.2, 0.4, 0.7, 1],
                  ease: 'easeOut',
                }}
              >
                <div className="relative">
                  {/* Fire glow behind text */}
                  <div
                    className="absolute inset-0 blur-xl"
                    style={{
                      background: 'radial-gradient(circle, #ff660080 0%, #ff220040 50%, transparent 70%)',
                      transform: 'scale(3)',
                    }}
                  />

                  {/* Shadow layers for depth */}
                  <span
                    className="absolute font-pixel text-5xl"
                    style={{
                      color: '#ff2200',
                      transform: 'translate(-3px, -2px)',
                      opacity: 0.6,
                      textShadow: '0 0 20px #ff2200, 0 0 40px #ff4400',
                    }}
                  >
                    🔥 炎上発生 🔥
                  </span>
                  <span
                    className="absolute font-pixel text-5xl"
                    style={{
                      color: '#ff8800',
                      transform: 'translate(2px, 2px)',
                      opacity: 0.5,
                      textShadow: '0 0 20px #ff8800',
                    }}
                  >
                    🔥 炎上発生 🔥
                  </span>
                  <span
                    className="relative font-pixel text-5xl"
                    style={{
                      color: '#ffcc00',
                      textShadow: '0 0 10px #ff6600, 0 0 20px #ff4400, 0 0 40px #ff2200, 0 0 60px #ff000080',
                    }}
                  >
                    🔥 炎上発生 🔥
                  </span>
                </div>

                {/* Sub text */}
                <motion.div
                  className="text-center mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0, 1, 1, phase === 3 ? 0 : 0.8] }}
                  transition={{
                    duration: 2.2,
                    times: [0, 0.3, 0.5, 0.8, 1],
                  }}
                >
                  <span
                    className="font-pixel text-base tracking-wider"
                    style={{
                      color: '#ff8866',
                      textShadow: '0 0 8px #ff440060',
                    }}
                  >
                    ■■■ SYSTEM MELTDOWN ■■■
                  </span>
                </motion.div>
              </motion.div>
            </div>

            {/* Scanlines (subtle) */}
            <div
              className="absolute inset-0 z-[51]"
              style={{
                background:
                  'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
                mixBlendMode: 'multiply',
              }}
            />

            {/* Bottom fire wave */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 z-[51]"
              initial={{ height: '0%' }}
              animate={{ height: ['0%', '15%', '10%', '20%', '12%', '18%'] }}
              transition={{
                duration: 2,
                ease: 'easeInOut',
              }}
              style={{
                background: 'linear-gradient(to top, #ff4400 0%, #ff660080 30%, #ff880040 60%, transparent 100%)',
                filter: 'blur(4px)',
              }}
            />

            {/* Vignette — fire edge glow */}
            <motion.div
              className="absolute inset-0"
              animate={{
                opacity: [0.5, 0.8, 0.5, 0.9, 0.6],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                background: 'radial-gradient(ellipse at center, transparent 30%, #ff220030 60%, #ff000050 100%)',
              }}
            />
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
