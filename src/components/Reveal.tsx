import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
}

/** Fait apparaître son contenu (fondu + montée) quand il entre dans l'écran. */
export const Reveal = ({ children, as: Tag = "div", className = "", delay = 0 }: RevealProps) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-1000 [transition-timing-function:cubic-bezier(0.2,0.9,0.1,1)] motion-reduce:transition-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

/** Texte dont chaque lettre monte depuis un masque (les mots ne se coupent jamais). */
export const SplitText = ({
  text,
  className = "",
  delay = 0,
  stagger = 35,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) => {
  let n = 0;
  return (
    <span className={className} aria-label={text} role="text">
      {text.split(" ").map((word, w, words) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden>
          {word.split("").map((char) => {
            const i = n++;
            return (
              <span key={i} className="mask">
                <span className="inline-block animate-letter-up" style={{ animationDelay: `${delay + i * stagger}ms` }}>
                  {char}
                </span>
              </span>
            );
          })}
          {w < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </span>
  );
};
