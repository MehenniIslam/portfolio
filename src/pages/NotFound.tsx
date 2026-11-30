import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SplitText } from "@/components/Reveal";

export default function NotFound() {
  return (
    <section className="container flex min-h-[100svh] flex-col justify-center pt-24">
      <p className="label mb-6 animate-fade-up" style={{ animationDelay: "0.6s" }}>
        <span className="text-red">(Erreur)</span> — Page introuvable
      </p>
      <h1 className="display-xl">
        <SplitText text="4" delay={650} />
        <SplitText text="0" delay={700} className="text-violet" />
        <SplitText text="4" delay={750} />
      </h1>
      <p className="mt-8 max-w-md text-lg text-muted-foreground animate-fade-up" style={{ animationDelay: "1s" }}>
        Cette page est sortie du terrain. Mais on ne lâche rien : retour à l'accueil.
      </p>
      <div className="mt-10 animate-fade-up" style={{ animationDelay: "1.1s" }}>
        <Link to="/" className="btn btn-violet">
          <ArrowLeft className="h-5 w-5" /> Accueil
        </Link>
      </div>
    </section>
  );
}
