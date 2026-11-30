import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { imageBgClass, imageClasses, projects } from "@/data/projects";

/** Aperçu flottant qui suit la souris au survol d'une ligne (desktop). */
const HoverPreview = ({ index }: { index: number | null }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pos = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let frame = 0;
    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };
    const loop = () => {
      cur.x += (pos.x - cur.x) * 0.12;
      cur.y += (pos.y - cur.y) * 0.12;
      if (ref.current) ref.current.style.transform = `translate(${cur.x}px, ${cur.y}px)`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block" aria-hidden>
      <div
        className={`-translate-x-1/2 -translate-y-1/2 h-64 w-80 overflow-hidden rounded-xl bg-white transition-all duration-500 [transition-timing-function:cubic-bezier(0.2,0.9,0.1,1)] ${
          index === null ? "scale-50 opacity-0 rotate-6" : "scale-100 opacity-100 -rotate-3"
        }`}
      >
        {projects.map((p, i) => (
          <img
            key={p.slug}
            src={p.image}
            alt=""
            className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
              imageClasses(p)
            } ${index === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <PageHeader index="02" label="Projets" title="Projets" accent={`(${String(projects.length).padStart(2, "0")})`}>
        Mes réalisations, académiques et perso. Survole une ligne pour l'aperçu, clique pour le détail.
      </PageHeader>

      <section className="container pb-24 md:pb-36" onMouseLeave={() => setHovered(null)}>
        <HoverPreview index={hovered} />

        <div className="hidden md:grid grid-cols-[80px_1fr_220px_60px] gap-6 border-b border-border pb-4 label">
          <span>N°</span>
          <span>Projet</span>
          <span>Catégorie</span>
          <span />
        </div>

        <ul>
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 80}>
              <Link
                to={`/projets/${p.slug}`}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                data-cursor="Ouvrir"
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[80px_1fr_220px_60px] items-center gap-x-6 gap-y-3 border-b border-border py-8 md:py-10"
              >
                <span className="font-mono text-sm text-red order-first md:order-none">0{i + 1}</span>
                <span className="col-span-2 md:col-span-1 font-display text-[clamp(1.6rem,7vw,4.5rem)] font-extrabold uppercase tracking-tight transition-all duration-500 group-hover:translate-x-4 group-hover:text-violet">
                  {p.title}
                </span>
                <span className="text-muted-foreground">
                  {p.category}
                  {p.award && <span className="ml-2 text-red">★</span>}
                  {p.status && <span className="ml-2 text-violet">● {p.status}</span>}
                </span>
                <span className="grid h-12 w-12 place-items-center justify-self-end rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>

                {/* Image visible sur mobile (pas de survol) */}
                <span className={`col-span-2 mt-2 block aspect-video overflow-hidden rounded-xl lg:hidden ${imageBgClass(p)}`}>
                  <img
                    src={p.image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full ${imageClasses(p)}`}
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
