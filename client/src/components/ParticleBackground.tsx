import { useEffect, useRef } from "react";

// Fixed positions keep the brighter particles mostly clear of the copy.
const points = [
  [4, 20],
  [37, 9],
  [52, 61],
  [81, 12],
  [65, 54],
  [95, 43],
  [49, 29],
  [8, 68],
  [25, 82],
  [57, 16],
  [91, 73],
  [72, 64],
  [41, 51],
  [61, 87],
  [98, 9],
  [86, 94],
];

export default function ParticleBackground() {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = field.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute("data-visible", entry.isIntersecting);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={field}
      aria-hidden="true"
      className="hero-particles pointer-events-none absolute inset-0 -z-10"
    >
      {points.map(([x, y], i) => (
        <span
          key={x}
          style={{
            left: x + "%",
            top: y + "%",
            animationDelay: -i * 2.7 + "s",
          }}
        />
      ))}
    </div>
  );
}
