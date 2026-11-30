import type { ReactNode } from "react";
import { SplitText } from "@/components/Reveal";

interface PageHeaderProps {
  index: string;
  label: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}

/** En-tête commun à toutes les pages intérieures. */
export const PageHeader = ({ index, label, title, accent, children }: PageHeaderProps) => (
  <section className="container pt-36 md:pt-44 pb-16 md:pb-24">
    <p className="label mb-8 animate-fade-up" style={{ animationDelay: "0.6s" }}>
      <span className="text-red">({index})</span> — {label}
    </p>
    <h1 className="display-xl">
      <SplitText text={title} delay={650} />
      {accent && (
        <>
          <br />
          <SplitText text={accent} delay={900} className="text-violet" />
        </>
      )}
    </h1>
    {children && (
      <div className="mt-10 max-w-2xl text-lg md:text-xl text-muted-foreground animate-fade-up" style={{ animationDelay: "1.1s" }}>
        {children}
      </div>
    )}
  </section>
);
