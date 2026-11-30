interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
}

/** Bandeau de mots qui défile en boucle. */
export const Marquee = ({ items, reverse = false, className = "" }: MarqueeProps) => (
  <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
    <div className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex">
          {[...items, ...items].map((item, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 font-display font-extrabold uppercase tracking-tight">
              {item}
              <span className="text-[0.6em]">✺</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
