import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Reveal, SplitText } from "@/components/Reveal";
import { imageBgClass, projects } from "@/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) return <Navigate to="/projets" replace />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  // Taille du titre calculée selon le mot le plus long, pour ne jamais déborder
  const longest = Math.max(...project.title.split(" ").map((w) => w.length));
  const titleSize = `min(9rem, ${(84 / (longest * 0.95)).toFixed(2)}vw)`;

  return (
    <>
      <section className="container pt-32 md:pt-40">
        <Link
          to="/projets"
          className="group inline-flex items-center gap-2 label hover:text-foreground animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Tous les projets
        </Link>

        <p className="label mt-12 mb-6 animate-fade-up" style={{ animationDelay: "0.65s" }}>
          <span className="text-red">(0{index + 1})</span> — {project.category}
        </p>
        <h1 className="display-lg" style={{ fontSize: titleSize }}>
          <SplitText text={project.title} delay={700} stagger={30} />
        </h1>

        {/* Infos */}
        <div
          className="mt-14 grid gap-8 border-y border-border py-8 sm:grid-cols-3 animate-fade-up"
          style={{ animationDelay: "1.1s" }}
        >
          <div>
            <p className="label mb-2">Catégorie</p>
            <p className="font-semibold">{project.category}</p>
          </div>
          <div>
            <p className="label mb-2">Stack</p>
            <p className="font-semibold">{project.tags.join(" · ")}</p>
          </div>
          <div>
            <p className="label mb-2">{project.award ? "Distinction" : project.status ? "Statut" : "Code"}</p>
            <p className={`font-semibold ${project.award ? "text-red" : project.status ? "text-violet" : ""}`}>
              {project.award ? `★ ${project.award}` : project.status ? `● ${project.status}` : "Disponible sur GitHub"}
            </p>
          </div>
        </div>
      </section>

      {/* Visuel */}
      <section className="container py-14 md:py-20">
        <Reveal>
          <div className={`relative overflow-hidden rounded-3xl ${imageBgClass(project)}`}>
            <img
              src={project.image}
              alt={`Visuel du projet ${project.title}`}
              className={`w-full max-h-[75vh] ${
                project.contain ? "object-contain p-10 md:p-20 [image-rendering:pixelated]" : "object-cover"
              }`}
            />
          </div>
        </Reveal>
        {project.video && (
          <Reveal className="mt-8">
            <p className="label mb-4">
              <span className="text-red">●</span> Démo vidéo
            </p>
            <video
              src={project.video}
              controls
              playsInline
              preload="metadata"
              className="mx-auto max-h-[80vh] rounded-3xl border border-border bg-black"
            >
              Ton navigateur ne peut pas lire cette vidéo.
            </video>
          </Reveal>
        )}
      </section>

      {/* Description */}
      <section className="container grid gap-12 pb-24 md:grid-cols-[1fr_2fr] md:pb-32">
        <Reveal>
          <p className="label">
            <span className="text-red">(À propos)</span> — Le projet
          </p>
        </Reveal>
        <div>
          {project.description.map((para, i) => (
            <Reveal key={i} delay={i * 100}>
              <p className="mb-6 font-display text-2xl md:text-4xl font-semibold leading-snug tracking-tight">{para}</p>
            </Reveal>
          ))}
          <Reveal delay={200} className="mt-10">
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-violet">
              <Github className="h-5 w-5" /> Voir le code
            </a>
          </Reveal>
        </div>
      </section>

      {/* Projet suivant */}
      <Link
        to={`/projets/${next.slug}`}
        data-cursor="Suivant"
        className="group block border-t border-border"
      >
        <div className="container flex items-center justify-between gap-6 py-16 md:py-24">
          <div className="min-w-0">
            <p className="label mb-4">Projet suivant</p>
            <p className="font-display text-[clamp(1.25rem,5vw,4rem)] font-extrabold uppercase leading-none tracking-tight break-words transition-colors duration-500 group-hover:text-violet">{next.title}</p>
          </div>
          <span className="grid h-20 w-20 md:h-28 md:w-28 shrink-0 place-items-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white">
            <ArrowUpRight className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </>
  );
}
