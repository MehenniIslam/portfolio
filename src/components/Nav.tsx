import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { navLinks } from "@/data/site";

export const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloque le scroll quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled && !open ? "bg-background/80 backdrop-blur-lg border-b border-border" : "border-b border-transparent"
        }`}
      >
        <div className="container flex h-20 items-center justify-between">
          <Link to="/" aria-label="Accueil" className="h-9 relative z-[55]">
            <Logo className="h-9" withName />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
            {navLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `group flex items-baseline gap-1.5 text-sm font-semibold transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`font-mono text-[10px] ${isActive ? "text-red" : "text-muted-foreground"}`}>
                      0{i + 1}
                    </span>
                    <span className="relative">
                      {link.label}
                      <span
                        className={`absolute -bottom-1 left-0 h-px w-full bg-violet origin-left transition-transform duration-500 ${
                          isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-red animate-pulse-ring" />
            Ouvert aux opportunités
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative z-[55] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full bg-violet"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            <span className={`h-0.5 w-5 bg-ink transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-ink transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      {/* Menu plein écran (mobile) */}
      <div
        className={`fixed inset-0 z-[52] bg-background md:hidden transition-[clip-path] duration-700 [transition-timing-function:cubic-bezier(0.8,0,0.1,1)] ${
          open ? "[clip-path:circle(150%_at_100%_0)]" : "[clip-path:circle(0%_at_100%_0)] pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav className="container flex h-full flex-col justify-center gap-2" aria-label="Menu mobile">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                `flex items-baseline gap-4 border-b border-border py-4 font-display text-5xl font-extrabold uppercase tracking-tight ${
                  isActive ? "text-violet" : ""
                }`
              }
            >
              <span className="font-mono text-sm text-red">0{i + 1}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};
