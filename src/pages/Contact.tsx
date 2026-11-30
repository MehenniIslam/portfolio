import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Download, Github, Linkedin, Loader2 } from "lucide-react";
import emailjs from "emailjs-com";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    emailjs
      .sendForm("service_mu9ozq5", "template_v8szh2k", e.currentTarget, "LbbIRCJY3KXuxCAuO")
      .then(
        () => {
          toast.success("Message envoyé ! Je te réponds vite.");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error(error);
          toast.error("Oups, l'envoi a échoué. Réessaye plus tard.");
        }
      )
      .finally(() => setSending(false));
  };

  return (
    <>
      <PageHeader index="05" label="Contact" title="Parlons" accent="en.">
        Un stage, une alternance, un projet ou juste une idée : écris-moi, je réponds vite.
      </PageHeader>

      <section className="container grid gap-16 pb-24 md:pb-32 lg:grid-cols-[1fr_2fr]">
        <Reveal className="space-y-10">
          <div>
            <p className="label mb-3">Je cherche</p>
            <p className="font-display text-2xl font-bold">Stage · Alternance · Projets en équipe</p>
          </div>
          <div>
            <p className="label mb-3">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="link-underline break-all font-display text-lg md:text-xl font-bold hover:text-violet"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="label mb-3">Téléphone</p>
            <a href={site.phoneHref} className="link-underline font-display text-2xl font-bold hover:text-violet">
              {site.phone}
            </a>
          </div>
          <div>
            <p className="label mb-3">Infos</p>
            <p className="font-display text-xl font-bold">
              {site.location} · {site.license}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline !px-5 !py-3 !text-sm">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline !px-5 !py-3 !text-sm">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
          <div>
            <p className="label mb-3">Mon CV</p>
            <div className="flex flex-wrap gap-3">
              <a href={site.cvFr} download className="btn btn-violet !px-5 !py-3 !text-sm">
                <Download className="h-4 w-4" /> CV français
              </a>
              <a href={site.cvEn} download className="btn btn-outline !px-5 !py-3 !text-sm">
                <Download className="h-4 w-4" /> CV English
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red animate-pulse-ring" />
            <span className="label">Ouvert aux opportunités</span>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <form onSubmit={onSubmit} className="space-y-10">
            <label className="block">
              <span className="label">
                <span className="text-red">01</span> — Ton nom
              </span>
              <input
                className="field"
                name="name"
                autoComplete="name"
                placeholder="Jean Dupont"
                value={form.name}
                onChange={onChange}
                required
              />
            </label>
            <label className="block">
              <span className="label">
                <span className="text-red">02</span> — Ton email
              </span>
              <input
                className="field"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="jean@exemple.com"
                value={form.email}
                onChange={onChange}
                required
              />
            </label>
            <label className="block">
              <span className="label">
                <span className="text-red">03</span> — Ton message
              </span>
              <textarea
                className="field min-h-[160px] resize-y"
                name="message"
                placeholder="Salut Islam, j'ai un projet…"
                value={form.message}
                onChange={onChange}
                required
              />
            </label>

            <button type="submit" disabled={sending} className="btn btn-violet disabled:opacity-60 disabled:pointer-events-none">
              {sending ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Envoi…
                </>
              ) : (
                <>
                  Envoyer <ArrowUpRight className="h-5 w-5" />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </section>
    </>
  );
}
