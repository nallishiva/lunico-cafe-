import { useMemo } from "react";

const PETALS = 18;

export function SakuraPetals() {
  const petals = useMemo(
    () =>
      Array.from({ length: PETALS }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 12 + Math.random() * 14,
        size: 10 + Math.random() * 14,
        opacity: 0.4 + Math.random() * 0.5,
        rotate: Math.random() * 360,
        key: i,
      })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <svg
          key={p.key}
          width={p.size}
          height={p.size}
          viewBox="0 0 24 24"
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}vw`,
            opacity: p.opacity,
            animation: `sakura-fall ${p.duration}s linear ${p.delay}s infinite`,
            transform: `rotate(${p.rotate}deg)`,
            filter: "drop-shadow(0 0 6px oklch(0.86 0.09 10 / 0.5))",
          }}
        >
          <path
            d="M12 2c1.5 3 4 4.5 7 5-3 .5-5.5 2-7 5-1.5-3-4-4.5-7-5 3-.5 5.5-2 7-5z"
            fill="oklch(0.86 0.09 10)"
          />
        </svg>
      ))}
    </div>
  );
}
