interface BallProps {
  className?: string;
}

/** Ballon de volley dessiné en SVG (traits manga). */
export const VolleyBall = ({ className }: BallProps) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <circle cx="50" cy="50" r="46" fill="hsl(var(--paper))" stroke="hsl(var(--ink))" strokeWidth="5" />
    <path d="M50 4 C 30 30, 32 60, 50 96" fill="none" stroke="hsl(var(--ink))" strokeWidth="4" />
    <path d="M8 34 C 38 38, 64 54, 82 84" fill="none" stroke="hsl(var(--ink))" strokeWidth="4" />
    <path d="M92 36 C 66 44, 42 66, 30 92" fill="none" stroke="hsl(var(--ink))" strokeWidth="4" />
    <path d="M14 30 C 34 22, 44 12, 50 4" fill="hsl(var(--primary))" stroke="hsl(var(--ink))" strokeWidth="3" />
    <path d="M70 90 C 74 80, 82 74, 92 70" fill="none" stroke="hsl(var(--secondary))" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Ballon de foot dessiné en SVG. */
export const FootBall = ({ className }: BallProps) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <circle cx="50" cy="50" r="46" fill="hsl(var(--paper))" stroke="hsl(var(--ink))" strokeWidth="5" />
    <polygon points="50,32 66,44 60,63 40,63 34,44" fill="hsl(var(--ink))" />
    <path
      d="M50 32 V12 M66 44 L84 36 M60 63 L72 80 M40 63 L28 80 M34 44 L16 36"
      stroke="hsl(var(--ink))"
      strokeWidth="4"
      fill="none"
    />
    <path d="M38 10 L50 12 L62 10" stroke="hsl(var(--ink))" strokeWidth="4" fill="none" />
    <path d="M86 50 L84 36 L92 30" stroke="hsl(var(--ink))" strokeWidth="4" fill="none" />
    <path d="M8 30 L16 36 L14 50" stroke="hsl(var(--ink))" strokeWidth="4" fill="none" />
    <path d="M22 88 L28 80 L40 84" stroke="hsl(var(--ink))" strokeWidth="4" fill="none" />
    <path d="M60 84 L72 80 L78 88" stroke="hsl(var(--ink))" strokeWidth="4" fill="none" />
  </svg>
);
