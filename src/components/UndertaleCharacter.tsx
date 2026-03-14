import { useEffect, useState, useRef } from 'react';
import type { GamePhase } from '../types';

interface UndertaleCharacterProps {
  phase: GamePhase;
  isThumbsUp?: boolean;
}

/**
 * Undertale-style decomposed character display.
 * Each body part (face, body, left hand, right hand) floats independently
 * with pseudo-3D depth, bobbing, and emotion-driven trembling.
 *
 * - Zen: Calm, gentle floating
 * - Trouble: Panicked shaking, parts drift apart
 * - Celebration: Happy bouncing
 */

interface PartState {
  x: number;
  y: number;
  rotation: number;
  scale: number;
  /** pseudo-3D depth offset for parallax */
  z: number;
}

interface PartConfig {
  src: string;
  /** Alternative image shown during zen phase (optional) */
  srcZen?: string;
  /** Base position (% from center) */
  baseX: number;
  baseY: number;
  /** Size in px */
  width: number;
  height: number;
  /** z-index for layering */
  zIndex: number;
  /** How much this part reacts to animation (multiplier) */
  reactivity: number;
  /** Base z-depth for parallax (0 = front, 1 = back) */
  baseZ: number;
}

const PARTS: Record<string, PartConfig> = {
  body: {
    src: '/sprites/senpai_parts/body.png',
    baseX: 0,
    baseY: 50,
    width: 400,
    height: 400,
    zIndex: 0,
    reactivity: 0.2,
    baseZ: 0.5,
  },
  face: {
    src: '/sprites/senpai_parts/face.png',
    srcZen: '/sprites/senpai_parts/face_calm.png',
    baseX: -5,
    baseY: -5,
    width: 220,
    height: 220,
    zIndex: 1,
    reactivity: 0.2,
    baseZ: 0.3,
  },
  handLeft: {
    src: '/sprites/senpai_parts/hand_right.png',
    baseX: 0,
    baseY: 110,
    width: 120,
    height: 120,
    zIndex: 2,
    reactivity: 0.4,
    baseZ: 0,
  },
  handRight: {
    src: '/sprites/senpai_parts/hand_left.png',
    baseX: 100,
    baseY: 100,
    width: 120,
    height: 120,
    zIndex: 3,
    reactivity: 0.5,
    baseZ: 0.3,
  },
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function UndertaleCharacter({ phase, isThumbsUp }: UndertaleCharacterProps) {
  const [partStates, setPartStates] = useState<Record<string, PartState>>({});
  const animRef = useRef<number>(0);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Preload all part images on mount so phase switches don't cause blank frames
  useEffect(() => {
    Object.values(PARTS).forEach(config => {
      const img = new Image();
      img.src = config.src;
      if (config.srcZen) {
        const imgZen = new Image();
        imgZen.src = config.srcZen;
      }
    });
    // Also preload thumbs up
    const thumbImg = new Image();
    thumbImg.src = '/sprites/senpai_parts/hand_good.png';
  }, []);

  // Track mouse for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      // Normalize to -1..1
      mouseRef.current = {
        x: Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2))),
        y: Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2))),
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Keep a ref to always read the latest PARTS (fixes HMR not picking up constant changes)
  const partsRef = useRef(PARTS);
  partsRef.current = PARTS;

  // Main animation loop
  useEffect(() => {
    const animate = () => {
      timeRef.current += 0.016; // ~60fps
      const t = timeRef.current;
      const mouse = mouseRef.current;
      const currentParts = partsRef.current;

      const isZen = phase === 'zen' || phase === 'glitch';
      const isTrouble = phase === 'trouble';
      const isCelebration = phase === 'celebration';

      const newStates: Record<string, PartState> = {};

      Object.entries(currentParts).forEach(([key, config]) => {
        const r = config.reactivity;

        // === Base floating motion (sinusoidal) ===
        const floatX = Math.sin(t * 1.2 + config.baseZ * 3) * 15 * r;
        const floatY = Math.sin(t * 0.8 + config.baseZ * 2) * 20 * r;
        const floatRot = Math.sin(t * 1.5 + config.baseZ * 4) * 5 * r;

        // === Phase-specific behaviors ===
        let phaseX = 0, phaseY = 0, phaseRot = 0, phaseScale = 1, phaseZ = 0;

        if (isZen) {
          // Gentle calm breathing
          phaseY = Math.sin(t * 0.5) * 10 * r;
          phaseScale = 1 + Math.sin(t * 0.3) * 0.03 * r;
        } else if (isTrouble) {
          // Panicked trembling — high frequency, random offsets
          const tremble = 30 * r;
          phaseX = (Math.random() - 0.5) * tremble + Math.sin(t * 8 + config.baseZ * 5) * 12 * r;
          phaseY = (Math.random() - 0.5) * tremble + Math.cos(t * 7 + config.baseZ * 3) * 12 * r;
          phaseRot = (Math.random() - 0.5) * 15 * r + Math.sin(t * 10) * 8 * r;
          phaseScale = 1 + (Math.random() - 0.5) * 0.06 * r;

          // Parts drift apart
          const driftMultiplier = 1.5;
          phaseX += (config.baseX > 0 ? 15 : config.baseX < 0 ? -15 : 0) * (driftMultiplier - 1) * r;
          phaseY += (config.baseY > 0 ? 10 : -10) * (driftMultiplier - 1) * r;

          // Depth wobble
          phaseZ = Math.sin(t * 5 + config.baseZ * 8) * 0.15 * r;
        } else if (isCelebration) {
          // Happy bouncing
          phaseY = Math.abs(Math.sin(t * 3 + config.baseZ * 2)) * -30 * r;
          phaseRot = Math.sin(t * 2 + config.baseZ * 3) * 12 * r;
          phaseScale = 1 + Math.abs(Math.sin(t * 3)) * 0.08 * r;
        }

        // === Mouse parallax (pseudo-3D) ===
        const parallaxStrength = 12;
        const depthFactor = 1 - config.baseZ; // Front parts move more
        const parallaxX = mouse.x * parallaxStrength * depthFactor * r;
        const parallaxY = mouse.y * parallaxStrength * depthFactor * r * 0.5;

        // Z-depth affects scale (pseudo-3D perspective)
        const zTotal = config.baseZ + phaseZ;
        const perspectiveScale = 1 - zTotal * 0.08;

        newStates[key] = {
          x: floatX + phaseX + parallaxX,
          y: floatY + phaseY + parallaxY,
          rotation: floatRot + phaseRot,
          scale: phaseScale * perspectiveScale,
          z: zTotal,
        };
      });

      setPartStates(newStates);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [phase]);

  const isTrouble = phase === 'trouble';
  const isCelebration = phase === 'celebration';

  // Drop shadow color based on phase
  const shadowColor = isTrouble
    ? 'rgba(255, 50, 0, 0.3)'
    : isCelebration
      ? 'rgba(50, 255, 150, 0.2)'
      : 'rgba(80, 160, 255, 0.15)';

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center select-none"
      style={{
        width: '200px',
        height: '220px',
        perspective: '600px',
      }}
    >
      {/* Character shadow on ground */}
      <div
        className="absolute bottom-2 left-1/2 -translate-x-1/2"
        style={{
          width: '100px',
          height: '16px',
          borderRadius: '50%',
          background: `radial-gradient(ellipse, ${shadowColor} 0%, transparent 70%)`,
          filter: 'blur(4px)',
          animation: isTrouble ? 'pulse-red 1s ease-in-out infinite' : undefined,
        }}
      />

      {/* Render each part with independent transforms */}
      {Object.entries(PARTS)
        .sort((a, b) => {
          // Sort by z-depth (back to front)
          const zA = partStates[a[0]]?.z ?? a[1].baseZ;
          const zB = partStates[b[0]]?.z ?? b[1].baseZ;
          return zB - zA;
        })
        .filter(([key]) => {
          // Hide hands during zen/glitch phase
          if ((phase === 'zen' || phase === 'glitch') && (key === 'handLeft' || key === 'handRight')) {
            return false;
          }
          return true;
        })
        .map(([key, config]) => {
          const state = partStates[key] || { x: 0, y: 0, rotation: 0, scale: 1, z: config.baseZ };

          const totalX = config.baseX + state.x;
          const totalY = config.baseY + state.y;

          // Pseudo-3D: parts with more depth get slightly desaturated
          const depthBrightness = lerp(1, 0.85, state.z);
          const depthBlur = state.z > 0.4 ? `blur(${state.z * 0.5}px)` : 'none';

          return (
            <div
              key={key}
              className="absolute"
              style={{
                width: `${config.width}px`,
                height: `${config.height}px`,
                left: `calc(50% + ${totalX}px - ${config.width / 2}px)`,
                top: `calc(45% + ${totalY}px - ${config.height / 2}px)`,
                zIndex: config.zIndex,
                transform: `
                  rotate(${state.rotation}deg)
                  scale(${state.scale})
                  translateZ(${state.z * 20}px)
                `,
                filter: `brightness(${depthBrightness}) ${depthBlur} ${isTrouble
                  ? `drop-shadow(0 0 6px rgba(255,50,0,0.4)) drop-shadow(0 0 12px rgba(255,30,0,0.2))`
                  : isCelebration
                    ? `drop-shadow(0 0 6px rgba(50,255,150,0.3))`
                    : `drop-shadow(0 0 4px rgba(80,160,255,0.2))`
                  }`,
                imageRendering: 'pixelated' as const,
                transition: 'filter 0.5s ease',
                willChange: 'transform',
              }}
            >
              <img
                src={(phase === 'zen' || phase === 'glitch') && config.srcZen ? config.srcZen : config.src}
                alt={key}
                className="w-full h-full object-contain"
                style={{ imageRendering: 'pixelated' }}
                draggable={false}
              />
            </div>
          );
        })}

      {/* Thumbs up animation */}
      {isThumbsUp && (
        <div
          className="absolute"
          style={{
            width: '120px',
            height: '120px',
            left: `calc(50% + ${PARTS.handLeft.baseX}px + 60px)`,
            top: `calc(45% + ${PARTS.handLeft.baseY - 30}px - 60px)`,
            zIndex: 10,
            animation: 'thumbsUpPop 1.2s ease-out forwards',
            imageRendering: 'pixelated',
          }}
        >
          <img
            src="/sprites/senpai_parts/hand_good.png"
            alt="thumbs up"
            className="w-full h-full object-contain"
            style={{ imageRendering: 'pixelated' }}
            draggable={false}
          />
        </div>
      )}

      {/* Trouble mode: floating sweat drops */}
      {isTrouble && <SweatDrops />}
    </div>
  );
}

/** Small pixel sweat drops that appear during trouble mode */
function SweatDrops() {
  const [drops, setDrops] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    const initial = Array.from({ length: 3 }, (_, i) => ({
      id: i,
      x: 30 + Math.random() * 140,
      y: 10 + Math.random() * 40,
      delay: i * 0.5,
    }));
    setDrops(initial);

    const interval = setInterval(() => {
      setDrops(prev => [
        ...prev.slice(-4),
        {
          id: Date.now(),
          x: 40 + Math.random() * 120,
          y: 5 + Math.random() * 30,
          delay: 0,
        },
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {drops.map(drop => (
        <div
          key={drop.id}
          className="absolute text-xl"
          style={{
            left: `${drop.x}px`,
            top: `${drop.y}px`,
            animation: `ember-float 1.5s ease-out ${drop.delay}s forwards`,
            opacity: 0.8,
            fontSize: '14px',
            zIndex: 10,
            filter: 'drop-shadow(0 0 3px rgba(100,180,255,0.5))',
          }}
        >
          💧
        </div>
      ))}
    </>
  );
}
