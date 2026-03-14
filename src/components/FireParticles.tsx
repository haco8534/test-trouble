import { useEffect, useState, useRef } from 'react';

interface FireParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  velocity: { x: number; y: number };
  life: number;
  maxLife: number;
  opacity: number;
  type: 'flame' | 'ember' | 'smoke';
}

interface FireParticlesProps {
  /** Particle intensity: 'low' for ambient, 'medium' for building, 'high' for full blaze */
  intensity: 'low' | 'medium' | 'high';
  /** Whether to show the component */
  active: boolean;
  /** Additional z-index class */
  className?: string;
}

const FLAME_COLORS = [
  '#ff4400', '#ff6600', '#ff8800', '#ffaa00',
  '#ffcc00', '#ff3300', '#ff5500', '#ff2200',
];
const EMBER_COLORS = ['#ff6600', '#ff4400', '#ffaa00', '#ff8800'];
const SMOKE_COLORS = ['#442200', '#331100', '#553300', '#221100'];

let globalId = 0;

function createFlameParticle(intensity: 'low' | 'medium' | 'high'): FireParticle {
  const spread = intensity === 'high' ? 120 : intensity === 'medium' ? 100 : 80;
  const xCenter = 50 + (Math.random() - 0.5) * spread;

  return {
    id: globalId++,
    x: xCenter,
    y: 100 + Math.random() * 10,
    size: 4 + Math.floor(Math.random() * 4) * 2,
    color: FLAME_COLORS[Math.floor(Math.random() * FLAME_COLORS.length)],
    velocity: {
      x: (Math.random() - 0.5) * 2,
      y: -(2 + Math.random() * 4),
    },
    life: 0,
    maxLife: 25 + Math.random() * 30,
    opacity: 0.8 + Math.random() * 0.2,
    type: 'flame',
  };
}

function createEmberParticle(): FireParticle {
  return {
    id: globalId++,
    x: Math.random() * 100,
    y: 90 + Math.random() * 15,
    size: 2 + Math.floor(Math.random() * 2) * 2,
    color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
    velocity: {
      x: (Math.random() - 0.5) * 1.5,
      y: -(1 + Math.random() * 3),
    },
    life: 0,
    maxLife: 40 + Math.random() * 40,
    opacity: 0.9,
    type: 'ember',
  };
}

function createSmokeParticle(): FireParticle {
  return {
    id: globalId++,
    x: 30 + Math.random() * 40,
    y: 60 + Math.random() * 20,
    size: 10 + Math.floor(Math.random() * 4) * 2,
    color: SMOKE_COLORS[Math.floor(Math.random() * SMOKE_COLORS.length)],
    velocity: {
      x: (Math.random() - 0.5) * 0.5,
      y: -(0.3 + Math.random() * 0.8),
    },
    life: 0,
    maxLife: 50 + Math.random() * 30,
    opacity: 0.3,
    type: 'smoke',
  };
}

export default function FireParticles({ intensity, active, className = '' }: FireParticlesProps) {
  const [particles, setParticles] = useState<FireParticle[]>([]);
  const animFrameRef = useRef<number>(0);
  const spawnTimerRef = useRef<number>(0);

  useEffect(() => {
    if (!active) {
      setParticles([]);
      return;
    }

    const counts = {
      low: { flames: 2, embers: 1, smoke: 0, interval: 200 },
      medium: { flames: 5, embers: 3, smoke: 1, interval: 80 },
      high: { flames: 10, embers: 5, smoke: 2, interval: 40 },
    };

    const config = counts[intensity];

    const spawnBatch = () => {
      const batch: FireParticle[] = [];
      for (let i = 0; i < config.flames; i++) batch.push(createFlameParticle(intensity));
      for (let i = 0; i < config.embers; i++) batch.push(createEmberParticle());
      for (let i = 0; i < config.smoke; i++) batch.push(createSmokeParticle());
      setParticles(prev => [...prev, ...batch]);
    };

    // Initial burst
    spawnBatch();
    spawnTimerRef.current = window.setInterval(spawnBatch, config.interval);

    // Physics update
    const update = () => {
      setParticles(prev =>
        prev
          .map(p => ({
            ...p,
            x: p.x + p.velocity.x * 0.4,
            y: p.y + p.velocity.y * 0.4,
            velocity: {
              x: p.velocity.x * 0.98 + (Math.random() - 0.5) * 0.3,
              y: p.velocity.y * (p.type === 'smoke' ? 0.99 : 0.97),
            },
            life: p.life + 1,
            opacity: p.opacity * (1 - p.life / p.maxLife),
          }))
          .filter(p => p.life < p.maxLife && p.y > -10)
      );
      animFrameRef.current = requestAnimationFrame(update);
    };

    animFrameRef.current = requestAnimationFrame(update);

    return () => {
      clearInterval(spawnTimerRef.current);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [active, intensity]);

  if (!active) return null;

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}>
      {particles.map(p => {
        const progress = p.life / p.maxLife;
        const currentOpacity = Math.max(0, p.opacity * (1 - progress));
        const glow = p.type === 'flame'
          ? `0 0 ${p.size * 2}px ${p.color}80, 0 0 ${p.size * 4}px ${p.color}40`
          : p.type === 'ember'
            ? `0 0 ${p.size}px ${p.color}60`
            : 'none';

        return (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              opacity: currentOpacity,
              boxShadow: glow,
              transform: p.type === 'smoke'
                ? `scale(${1 + progress * 2})`
                : undefined,
              borderRadius: p.type === 'smoke' ? '50%' : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
