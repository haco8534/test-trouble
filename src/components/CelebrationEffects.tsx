import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  velocity: { x: number; y: number };
  life: number;
  maxLife: number;
  type: 'pixel-burst' | 'pixel-confetti' | 'star';
}

export default function CelebrationEffects() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const colors = ['#33ffaa', '#ffcc00', '#ff66aa', '#44aaff', '#aa88ff', '#44ffcc'];
    let idCounter = 0;

    const launchBurst = () => {
      const x = 15 + Math.random() * 70;
      const y = 15 + Math.random() * 35;
      const newParticles: Particle[] = [];

      // Pixel burst — square particles
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16;
        const speed = 1 + Math.random() * 2.5;
        newParticles.push({
          id: idCounter++,
          x,
          y,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 4 + Math.floor(Math.random() * 3) * 2, // pixel-perfect: 4, 6, or 8
          velocity: {
            x: Math.cos(angle) * speed,
            y: Math.sin(angle) * speed,
          },
          life: 0,
          maxLife: 35 + Math.random() * 20,
          type: 'pixel-burst',
        });
      }

      // Pixel confetti — falling squares
      for (let i = 0; i < 4; i++) {
        newParticles.push({
          id: idCounter++,
          x: Math.random() * 100,
          y: -5,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: 6 + Math.floor(Math.random() * 2) * 2,
          velocity: {
            x: (Math.random() - 0.5) * 1.5,
            y: 0.5 + Math.random() * 1,
          },
          life: 0,
          maxLife: 100,
          type: 'pixel-confetti',
        });
      }

      // Retro stars
      for (let i = 0; i < 2; i++) {
        newParticles.push({
          id: idCounter++,
          x: 10 + Math.random() * 80,
          y: 10 + Math.random() * 80,
          color: '#ffcc00',
          size: 14 + Math.floor(Math.random() * 3) * 2,
          velocity: { x: 0, y: 0 },
          life: 0,
          maxLife: 25,
          type: 'star',
        });
      }

      setParticles((prev) => [...prev, ...newParticles]);
    };

    launchBurst();
    const interval = setInterval(launchBurst, 1800);

    const animInterval = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.velocity.x * 0.3,
            y: p.y + p.velocity.y * 0.3,
            velocity: {
              x: p.velocity.x * 0.97,
              y: p.velocity.y + (p.type === 'pixel-confetti' ? 0.02 : 0.01),
            },
            life: p.life + 1,
          }))
          .filter((p) => p.life < p.maxLife),
      );
    }, 30);

    return () => {
      clearInterval(interval);
      clearInterval(animInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {particles.map((p) => {
        const opacity = 1 - p.life / p.maxLife;

        if (p.type === 'star') {
          const scale =
            p.life < p.maxLife / 2
              ? p.life / (p.maxLife / 2)
              : 1 - (p.life - p.maxLife / 2) / (p.maxLife / 2);
          return (
            <div
              key={p.id}
              className="absolute font-pixel"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                opacity: opacity * scale,
                fontSize: `${p.size}px`,
                color: p.color,
                textShadow: `0 0 ${p.size / 2}px ${p.color}`,
              }}
            >
              ✦
            </div>
          );
        }

        // Pixel burst and confetti — both are simple squares (pixel-perfect!)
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
              opacity,
              boxShadow: p.type === 'pixel-burst' ? `0 0 ${p.size}px ${p.color}40` : 'none',
            }}
          />
        );
      })}
    </div>
  );
}
