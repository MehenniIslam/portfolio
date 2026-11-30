import { useEffect, useRef, useState } from "react";

/**
 * Curseur custom : un point rouge qui suit la souris
 * et un anneau violet qui suit avec du retard.
 * Il grossit au survol des liens et boutons. Désactivé sur tactile.
 */
export const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { ...mouse };
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      }
      const target = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      setHovering(!!target);
      setLabel(target?.dataset.cursor ?? "");
    };

    const loop = () => {
      ring.x += (mouse.x - ring.x) * 0.15;
      ring.y += (mouse.y - ring.y) * 0.15;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px)`;
      }
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="pointer-events-none fixed left-0 top-0 z-[70]" aria-hidden>
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-300 ease-out ${
            label
              ? "h-24 w-24 bg-violet border-transparent"
              : hovering
              ? "h-14 w-14 border border-violet bg-violet/10"
              : "h-9 w-9 border border-foreground/40"
          }`}
        >
          {label && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink">{label}</span>
          )}
        </div>
      </div>
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[71]" aria-hidden>
        <div
          className={`-translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-red transition-opacity ${
            label ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </>
  );
};
