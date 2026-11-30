import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { frameworks, languages, programming, softSkills, tools, type Skill } from "@/data/site";

/** Ligne de compétence : nom, pourcentage qui monte, barre fine. */
const SkillRow = ({ skill, index, color }: { skill: Skill; index: number; color: "violet" | "red" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1400, 1);
      setValue(Math.round(skill.percent * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [on, skill.percent]);

  return (
    <div ref={ref} className="group border-b border-border py-6">
      <div className="flex items-baseline justify-between gap-4">
        <span className="flex items-baseline gap-4">
          <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
          <span className="font-display text-[clamp(1.4rem,6.5vw,3rem)] font-extrabold uppercase tracking-tight transition-colors group-hover:text-violet">
            {skill.label}
          </span>
        </span>
        <span className="font-mono text-xl md:text-2xl tabular-nums">{skill.level ?? `${value}%`}</span>
      </div>
      <div
        className="mt-4 h-1 w-full bg-muted"
        role="meter"
        aria-valuenow={skill.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={skill.label}
      >
        <div
          className={`h-full ${color === "violet" ? "bg-violet" : "bg-red"}`}
          style={{
            width: on ? `${skill.percent}%` : "0%",
            transition: `width 1.4s cubic-bezier(0.2, 0.9, 0.1, 1) ${index * 80}ms`,
          }}
        />
      </div>
    </div>
  );
};


export default function Skills() {
  return (
    <>
      <PageHeader index="04" label="Compétences" title="Mes" accent="stats">
        Ce que je maîtrise aujourd'hui. Chaque projet fait monter les chiffres.
      </PageHeader>

      <section className="container grid gap-16 pb-24 md:pb-32 lg:grid-cols-2 lg:gap-24">
        <div>
          <Reveal>
            <p className="label mb-6">
              <span className="text-violet">●</span> Programmation
            </p>
          </Reveal>
          <div className="border-t border-border">
            {programming.map((s, i) => (
              <SkillRow key={s.label} skill={s} index={i} color="violet" />
            ))}
          </div>
        </div>
        <div>
          <Reveal>
            <p className="label mb-6">
              <span className="text-red">●</span> Langues
            </p>
          </Reveal>
          <div className="border-t border-border">
            {languages.map((s, i) => (
              <SkillRow key={s.label} skill={s} index={i} color="red" />
            ))}
          </div>
        </div>
      </section>

      <section className="container grid gap-16 pb-24 md:pb-32 lg:grid-cols-2 lg:gap-24">
        {[
          { title: "Frameworks", items: frameworks, dot: "text-violet" },
          { title: "Outils & logiciels", items: tools, dot: "text-red" },
        ].map((group, g) => (
          <Reveal key={group.title} delay={g * 100}>
            <p className="label mb-6">
              <span className={group.dot}>●</span> {group.title}
            </p>
            <div className="flex flex-wrap gap-3">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-5 py-2.5 font-display text-lg font-bold transition-colors hover:border-violet hover:bg-violet hover:text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container pb-24 md:pb-32">
        <Reveal>
          <p className="label mb-6">
            <span className="text-red">(Mental)</span> — Savoir-être
          </p>
          <h2 className="display-lg mb-14">
            Hors <span className="text-violet">code</span>
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {softSkills.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="group h-full rounded-3xl border border-border bg-card p-6 sm:p-8 transition-colors duration-500 hover:border-violet">
                <p className="font-mono text-sm text-red">0{i + 1}</p>
                <h3 className="mt-10 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
