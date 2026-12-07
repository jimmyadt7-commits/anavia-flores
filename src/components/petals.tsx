import type { CSSProperties } from "react";

// Posiciones deterministas (evita diferencias de hidratación)
const PETALS = Array.from({ length: 16 }, (_, i) => {
  const seed = (i * 37 + 11) % 100;
  return {
    left: `${(i * 61 + 7) % 100}%`,
    duration: `${11 + (seed % 9)}s`,
    delay: `${(i * 1.3) % 12}s`,
    scale: 0.6 + ((seed % 5) * 0.15),
    drift: `${((i % 2 === 0 ? 1 : -1) * (40 + (seed % 80)))}px`,
  };
});

export function Petals({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: p.left,
              animationDuration: p.duration,
              animationDelay: p.delay,
              width: `${14 * p.scale}px`,
              height: `${18 * p.scale}px`,
              "--drift": p.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
