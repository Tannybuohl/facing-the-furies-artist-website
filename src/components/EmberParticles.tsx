import React from 'react';

export const EmberParticles: React.FC = () => {
  const particles = Array.from({ length: 18 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((_, i) => {
        const size = Math.random() * 4 + 2;
        const left = Math.random() * 100;
        const duration = Math.random() * 6 + 4;
        const delay = Math.random() * 5;
        const color = i % 2 === 0 ? '#FF6B1A' : '#E8A317';

        return (
          <div
            key={i}
            className="absolute rounded-full opacity-0"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              bottom: '-20px',
              backgroundColor: color,
              boxShadow: `0 0 ${size * 2}px ${color}`,
              animation: `emberFloat ${duration}s ease-in-out infinite`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
};
