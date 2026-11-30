import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { Reveal, SplitText } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { imageClasses, projects } from "@/data/projects";

/* ---------- Mot qui change ---------- */

const words = ["interfaces", "animations", "jeux vidéo", "sites web"];

const RotatingWord = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="mask align-bottom">
      <span key={i} className="inline-block animate-word-in text-violet">
        {words[i]}
      </span>
    </span>
  );
};

/* ---------- Badge rond qui tourne ---------- */

const RotatingBadge = () => (
  <Link
    to="/projets"
    data-cursor="Voir"
    className="group relative grid h-36 w-36 md:h-44 md:w-44 place-items-center"
    aria-label="Voir les projets"
  >
    <svg viewBox="0 0 200 200" className="absolute inset-0 animate-spin-slow" aria-hidden>
      <defs>
        <path id="circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      </defs>
      <text fontFamily="'JetBrains Mono', monospace" fontSize="15" letterSpacing="5" fill="hsl(var(--foreground))">
        <textPath href="#circle">DÉVELOPPEUR • DESIGNER • ANIMATEUR •</textPath>
      </text>
    </svg>
    <span className="grid h-16 w-16 md:h-20 md:w-20 place-items-center rounded-full bg-violet text-ink transition-all duration-500 group-hover:bg-red group-hover:text-white group-hover:scale-110">
      <ArrowDownRight className="h-8 w-8 transition-transform duration-500 group-hover:-rotate-45" />
    </span>
  </Link>
);

/* ---------- Compteurs ---------- */

const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Projets sur GitHub" },
  { value: "04", label: "Langues parlées" },
  { value: "2ᵉ", label: "Coupe NSI de la Marne" },
  { value: "00", label: "Abandon", red: true },
];

/* ---------- Services ---------- */

const services = [
  {
    title: "Développement",
    text: "Web, C++ et mobile : des applis solides, du back au front. Python, PHP, SQL, Symfony, React, SwiftUI.",
  },
  {
    title: "Design d'interface",
    text: "Des interfaces claires, avec du caractère, pensées pour être agréables à utiliser.",
  },
  {
    title: "Animation",
    text: "Du mouvement qui guide l'œil et donne du rythme : transitions, micro-interactions, effets au scroll.",
  },
];

export default function Home() {
  const featured = projects.slice(0, 2);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-32">
        <div className="container">
          <div className="mb-8 flex items-center justify-between animate-fade-up" style={{ animationDelay: "0.6s" }}>
            <p className="label">(Portfolio — 2026)</p>
            <p className="label hidden sm:block">Étudiant en informatique · IUT</p>
          </div>

          <h1 className="display-xl">
            <SplitText text="Islam" delay={700} />
            <br />
            <span className="inline-flex items-end gap-[0.06em]">
              <SplitText text="Mehenni" delay={900} className="text-stroke" />
              <span
                className="mb-[0.12em] inline-block h-[0.16em] w-[0.16em] bg-red animate-fade-up"
                style={{ animationDelay: "1.3s" }}
              />
            </span>
          </h1>

          <div className="mt-12 grid items-end gap-10 md:grid-cols-[1fr_auto]">
            <p
              className="max-w-xl font-display text-2xl md:text-4xl font-semibold leading-tight animate-fade-up"
              style={{ animationDelay: "1.2s" }}
            >
              Développeur, designer & animateur. Je crée des <RotatingWord /> qui ont du caractère.
            </p>
            <div className="animate-fade-up justify-self-start md:justify-self-end" style={{ animationDelay: "1.4s" }}>
              <RotatingBadge />
            </div>
          </div>
        </div>
      </section>

      {/* ===== BANDEAUX CROISÉS ===== */}
      <section className="relative py-16 md:py-24 overflow-hidden" aria-label="Domaines">
        <Marquee
          items={["Développement", "Design UI", "Animation", "Jeux vidéo"]}
          className="bg-violet text-ink py-4 text-3xl md:text-5xl -rotate-3 scale-110"
        />
        <Marquee
          items={["Never give up", "Code", "Foot", "Volley", "Salle"]}
          reverse
          className="bg-red text-white py-4 text-3xl md:text-5xl rotate-2 scale-110 -mt-6"
        />
      </section>

      {/* ===== INTRO ===== */}
      <section className="container py-20 md:py-32">
        <Reveal>
          <p className="label mb-10">
            <span className="text-red">(01)</span> — Qui je suis
          </p>
        </Reveal>
        <Reveal delay={100}>
          <p className="max-w-5xl font-display text-3xl md:text-6xl font-bold leading-[1.1] tracking-tight">
            Étudiant en informatique, je construis des choses qui <span className="text-violet">marchent</span> et
            qui <span className="text-red">claquent</span>. Sur le terrain comme devant l'écran, je lâche rien.
          </p>
        </Reveal>
        <Reveal delay={200} className="mt-12">
          <div className="flex flex-wrap gap-4">
            <Link to="/a-propos" className="btn btn-outline">
              En savoir plus <ArrowUpRight className="h-5 w-5" />
            </Link>
            <a href={site.cvFr} download className="btn btn-violet">
              <Download className="h-5 w-5" /> Mon CV
            </a>
          </div>
        </Reveal>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="container py-10 md:py-20">
        <Reveal>
          <p className="label mb-10">
            <span className="text-red">(02)</span> — Ce que je fais
          </p>
        </Reveal>
        <div className="border-t border-border">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="group relative isolate grid gap-4 overflow-hidden border-b border-border py-8 lg:grid-cols-[120px_1.4fr_1fr] lg:items-center md:py-12">
                {/* Remplissage violet au survol */}
                <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-violet transition-transform duration-500 [transition-timing-function:cubic-bezier(0.7,0,0.2,1)] group-hover:scale-y-100" />
                <span className="font-mono text-sm text-red transition-colors group-hover:text-ink lg:pl-4">
                  0{i + 1}
                </span>
                <h3 className="font-display text-[clamp(1.5rem,6.5vw,3rem)] lg:text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold uppercase tracking-tight transition-colors group-hover:text-ink">
                  {s.title}
                </h3>
                <p className="text-lg text-muted-foreground transition-colors group-hover:text-ink lg:pr-4">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== PROJETS EN VEDETTE ===== */}
      <section className="container py-20 md:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="label mb-6">
              <span className="text-red">(03)</span> — Projets choisis
            </p>
            <h2 className="display-lg">
              Mes <span className="text-violet">projets</span>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <Link to="/projets" className="btn btn-violet">
              Tout voir <ArrowUpRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 150} className={i === 1 ? "md:mt-24" : ""}>
              <Link to={`/projets/${p.slug}`} data-cursor="Ouvrir" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card">
                  <img
                    src={p.image}
                    alt={`Aperçu du projet ${p.title}`}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-700 [transition-timing-function:cubic-bezier(0.2,0.9,0.1,1)] group-hover:scale-105 ${
                      imageClasses(p)
                    }`}
                  />
                  {p.status && (
                    <span className="absolute right-4 top-4 rounded-full bg-violet px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-ink">
                      ● {p.status}
                    </span>
                  )}
                  {p.award && (
                    <span className="absolute left-4 top-4 rounded-full bg-red px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-white">
                      ★ {p.award}
                    </span>
                  )}
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-violet">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-muted-foreground">{p.category}</p>
                  </div>
                  <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== CHIFFRES ===== */}
      <section className="container pb-24 md:pb-32">
        <div className="grid grid-cols-2 border-l border-t border-border md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="border-b border-r border-border p-6 md:p-10">
              <p className={`font-display text-6xl md:text-8xl font-extrabold tracking-tighter ${s.red ? "text-red" : ""}`}>
                {s.value}
              </p>
              <p className="label mt-3">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
