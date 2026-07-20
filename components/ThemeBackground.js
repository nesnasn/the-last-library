import { useMemo } from 'react';

export default function ThemeBackground({ theme }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: 10 + Math.random() * 80,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 4,
        size: 4 + Math.random() * 5,
      })),
    [theme]
  );

  return (
    <div
      className="fixed inset-0 -z-10 transition-all duration-1000 overflow-hidden"
      style={{ background: theme.background }}
    >
      <div
        className="absolute inset-0"
        style={{ background: theme.vignette }}
      />
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-float-glow"
          style={{
            left: `${p.left}%`,
            bottom: '20px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: theme.particleColor,
            boxShadow: `0 0 ${p.size}px ${p.size / 3}px ${theme.particleGlow}`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}