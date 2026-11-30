import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

const sections = [
  {
    title: "Édition du site",
    body: (
      <>
        <p>
          Ce site est le portfolio personnel de <strong className="text-foreground">{site.name}</strong>.
        </p>
        <p>Contact : islam.mehenni-meghraoui@etudiant.univ-reims.fr</p>
      </>
    ),
  },
  {
    title: "Hébergement",
    body: (
      <p>
        Ce site est hébergé par <strong className="text-foreground">Vercel Inc.</strong>
      </p>
    ),
  },
  {
    title: "Propriété intellectuelle",
    body: (
      <p>
        L'ensemble du contenu (textes, code, design) est la propriété de {site.name}. Toute reproduction est
        interdite sans accord écrit.
      </p>
    ),
  },
  {
    title: "Cookies & données",
    body: (
      <p>
        Ce site n'utilise aucun cookie de traçage publicitaire. Les données envoyées via le formulaire de contact
        sont utilisées exclusivement pour le traitement de votre demande.
      </p>
    ),
  },
];

export default function MentionsLegales() {
  return (
    <>
      <PageHeader index="06" label="Légal" title="Mentions" accent="légales" />

      <section className="container pb-24 md:pb-32">
        <div className="border-t border-border">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="grid gap-4 border-b border-border py-10 md:grid-cols-[80px_1fr_2fr] md:gap-10">
                <span className="font-mono text-sm text-red">0{i + 1}</span>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight">{s.title}</h2>
                <div className="space-y-2 text-lg text-muted-foreground">{s.body}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
