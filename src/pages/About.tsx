import { Link } from "react-router-dom";
import { ArrowUpRight, Dumbbell, Palette, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { PlayerCard } from "@/components/PlayerCard";
import { FootBall, VolleyBall } from "@/components/Balls";

const passions = [
  {
    title: "Football",
    text: "Finisseur, el Nueve, au FC Tinqueux : je suis là pour conclure les actions et mettre le ballon au fond.",
    icon: <FootBall className="h-8 w-8" />,
  },
  {
    title: "Volley",
    text: "Réflexes super rapides : aucun ballon ne touche le sol sans que j'aie tout tenté.",
    icon: <VolleyBall className="h-8 w-8" />,
  },
  {
    title: "La salle",
    text: "J'abandonne pas. Jusqu'à la dernière rep, à chaque séance.",
    icon: <Dumbbell className="h-8 w-8" strokeWidth={1.8} />,
  },
  {
    title: "Design & animation",
    text: "Composer, jouer avec le mouvement, donner du rythme à une page.",
    icon: <Palette className="h-8 w-8" strokeWidth={1.8} />,
  },
  {
    title: "Anime",
    text: "Les rivaux, les entraînements, les comebacks impossibles.",
    icon: <Sparkles className="h-8 w-8" strokeWidth={1.8} />,
  },
];

export default function About() {
  return (
    <>
      <PageHeader index="03" label="À propos" title="Le" accent="joueur">
        Développeur le jour, sportif le soir. Voilà qui se cache derrière l'écran.
      </PageHeader>

      {/* Bio + carte */}
      <section className="container grid items-start gap-16 pb-24 md:pb-32 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal>
            <p className="font-display text-3xl md:text-5xl font-bold leading-[1.1] tracking-tight">
              Je suis <span className="text-violet">Islam</span>, étudiant en informatique à l'IUT. J'aime
              construire des choses qui marchent <span className="text-red">et</span> qui ont de la gueule.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-10 max-w-xl text-lg text-muted-foreground">
              Du code propre, des interfaces soignées, des animations qui donnent envie de scroller. Mon jeu{" "}
              <strong className="text-foreground">Bubble Survivor</strong> a décroché la{" "}
              <strong className="text-red">2ᵉ place à la Coupe NSI de la Marne</strong>, et ce n'est que le début.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Je me spécialise en <strong className="text-foreground">développement web et C++</strong>, avec une
              vraie envie d'aller vers la <strong className="text-violet">cybersécurité</strong>.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Ma devise vient du sport : <strong className="text-foreground">never give up</strong>. Un bug, un
              match serré ou une dernière série, c'est le même mental.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="btn btn-violet">
              Me contacter <ArrowUpRight className="h-5 w-5" />
            </Link>
            <Link to="/competences" className="btn btn-outline">
              Mes compétences
            </Link>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <PlayerCard />
        </Reveal>
      </section>

      {/* Citation */}
      <section className="border-y border-border bg-violet text-ink">
        <div className="container py-20 md:py-28">
          <Reveal>
            <p className="label !text-ink/60 mb-8">(Devise)</p>
            <p className="display-lg">
              « Never
              <br />
              give up. »
            </p>
          </Reveal>
        </div>
      </section>

      {/* Hors écran */}
      <section className="container py-24 md:py-32">
        <Reveal>
          <p className="label mb-6">
            <span className="text-red">(Hors écran)</span> — Passions
          </p>
          <h2 className="display-lg mb-14">
            Ce qui me <span className="text-violet">fait vibrer</span>
          </h2>
        </Reveal>

        <div className="border-t border-border">
          {passions.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <div className="group grid grid-cols-[auto_1fr] items-center gap-6 border-b border-border py-7 md:grid-cols-[80px_auto_1fr_1fr] md:gap-10">
                <span className="hidden md:block font-mono text-sm text-red">0{i + 1}</span>
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-card text-foreground transition-all duration-500 group-hover:-rotate-6 group-hover:bg-red group-hover:text-white">
                  {p.icon}
                </span>
                <h3 className="font-display text-[clamp(1.3rem,5.5vw,3rem)] font-extrabold uppercase tracking-tight transition-colors duration-500 group-hover:text-violet">
                  {p.title}
                </h3>
                <p className="col-span-2 md:col-span-1 text-muted-foreground md:text-lg">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
