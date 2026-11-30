interface LogoProps {
  className?: string;
  /** Affiche le nom à côté du monogramme */
  withName?: boolean;
}

/**
 * Monogramme "IM" : carré violet, lettres noires, petit carré rouge
 * qui déborde dans le coin. Couleurs pleines.
 */
export const Logo = ({ className = "", withName = false }: LogoProps) => (
  <span className={`inline-flex items-center gap-3 ${className}`}>
    <svg viewBox="0 0 48 48" className="h-full w-auto" aria-hidden>
      <rect x="0" y="0" width="40" height="40" rx="6" fill="hsl(var(--violet))" />
      <text
        x="19"
        y="28"
        textAnchor="middle"
        fontFamily="Syne, sans-serif"
        fontWeight="800"
        fontSize="21"
        letterSpacing="-1"
        fill="hsl(var(--ink))"
      >
        IM
      </text>
      <rect x="34" y="34" width="14" height="14" fill="hsl(var(--red))" />
    </svg>
    {withName && (
      <span className="font-display font-bold text-lg leading-none tracking-tight">
        islam<span className="text-red">.</span>
      </span>
    )}
  </span>
);
