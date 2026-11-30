import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/Cursor";

const titles: Record<string, string> = {
  "/": "Islam Mehenni Meghraoui — Portfolio",
  "/projets": "Projets — Islam Mehenni",
  "/a-propos": "À propos — Islam Mehenni",
  "/competences": "Compétences — Islam Mehenni",
  "/contact": "Contact — Islam Mehenni",
  "/mentions-legales": "Mentions légales — Islam Mehenni",
};

/** Rideau violet puis rouge qui se lève à chaque changement de page. */
const PageCurtain = () => (
  <div className="pointer-events-none fixed inset-0 z-[65]" aria-hidden>
    <div className="absolute inset-0 bg-red animate-curtain" style={{ animationDelay: "0.12s" }} />
    <div className="absolute inset-0 bg-violet animate-curtain" />
  </div>
);

export const Layout = () => {
  const { pathname } = useLocation();

  // Remonter en haut + titre de l'onglet à chaque page
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = titles[pathname] ?? (pathname.startsWith("/projets/") ? "Projet — Islam Mehenni" : titles["/"]);
  }, [pathname]);

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-violet focus:px-4 focus:py-2 focus:text-ink"
      >
        Aller au contenu
      </a>
      <Cursor />
      <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden>
        <div className="grain" />
      </div>
      <PageCurtain key={pathname} />
      <Nav />
      <main id="contenu" key={pathname}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
