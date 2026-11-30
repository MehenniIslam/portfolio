import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navLinks, site } from "@/data/site";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border">
      {/* Grand appel à l'action */}
      <Link
        to="/contact"
        data-cursor="Écrire"
        className="group container flex flex-col md:flex-row md:items-end justify-between gap-6 py-20 md:py-28"
      >
        <div>
          <p className="label mb-6">(Un projet ? Une alternance ?)</p>
          <p className="display-lg">
            On bosse
            <br />
            <span className="text-violet transition-colors duration-500 group-hover:text-red">ensemble ?</span>
          </p>
        </div>
        <span className="grid h-24 w-24 md:h-36 md:w-36 shrink-0 place-items-center rounded-full bg-red text-white transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
          <ArrowUpRight className="h-10 w-10 md:h-14 md:w-14" strokeWidth={1.5} />
        </span>
      </Link>

      <div className="container grid gap-10 border-t border-border py-10 md:grid-cols-3 md:items-center">
        <div className="flex items-center gap-4">
          <Logo className="h-10" />
          <div className="text-sm text-muted-foreground">
            <p>
              © {year} {site.name}
            </p>
            <Link to="/mentions-legales" className="link-underline hover:text-foreground">
              Mentions légales
            </Link>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center" aria-label="Pied de page">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="link-underline text-sm text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-violet hover:text-violet"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-violet hover:text-violet"
          >
            <Linkedin className="h-4 w-4" /> LinkedIn
          </a>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="grid h-11 w-11 place-items-center rounded-full bg-violet text-ink transition-colors hover:bg-red hover:text-white"
            aria-label="Retour en haut"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
