import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Bug, Dices, Dumbbell, Palette, RotateCw, Volleyball, Zap } from "lucide-react";

const stats = [
  { label: "Code", short: "COD", value: 80 },
  { label: "Design", short: "DES", value: 85 },
  { label: "Animation", short: "ANI", value: 80 },
  { label: "Équipe", short: "EQP", value: 95 },
  { label: "Endurance", short: "END", value: 90 },
  { label: "Mental", short: "MEN", value: 100 },
  { label: "Chance", short: "CHA", value: 100 },
];

const overall = Math.round(stats.reduce((s, x) => s + x.value, 0) / stats.length);

const point = (i: number, r: number) => {
  const a = (Math.PI * 2 * i) / stats.length - Math.PI / 2;
  return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
};

const Radar = () => (
  <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label="Graphique radar des statistiques">
    {[0.25, 0.5, 0.75, 1].map((k) => (
      <polygon
        key={k}
        points={stats.map((_, i) => point(i, 76 * k).join(",")).join(" ")}
        fill="none"
        stroke="hsl(var(--foreground) / 0.12)"
      />
    ))}
    <polygon
      points={stats.map((s, i) => point(i, (s.value / 100) * 76).join(",")).join(" ")}
      fill="hsl(var(--violet) / 0.35)"
      stroke="hsl(var(--violet))"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {stats.map((s, i) => {
      const [x, y] = point(i, (s.value / 100) * 76);
      return <circle key={`dot-${s.short}`} cx={x} cy={y} r="3" fill="hsl(var(--red))" />;
    })}
    {stats.map((s, i) => {
      const [x, y] = point(i, 92);
      return (
        <text
          key={`label-${s.short}`}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9"
          fill="hsl(var(--muted-foreground))"
        >
          {s.short}
        </text>
      );
    })}
  </svg>
);

const face = "flip-face relative overflow-hidden rounded-3xl border border-border bg-card p-6";

const Front = () => (
  <div className={face}>
    <div className="flex items-start justify-between">
      <div>
        <p className="font-display text-7xl font-extrabold leading-none tracking-tighter">{overall}</p>
        <p className="label mt-1">Général</p>
      </div>
      <div className="text-right">
        <p className="rounded-full bg-violet px-3 py-1 font-mono text-xs font-medium uppercase tracking-widest text-ink">
          ATT · DEV
        </p>
        <p className="label mt-2">Saison 2026</p>
      </div>
    </div>

    <div className="my-5 flex items-center gap-4">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-red font-display text-3xl font-extrabold text-white">
        9
      </div>
      <div>
        <p className="font-display text-2xl font-bold tracking-tight">Islam M.</p>
        <p className="label">Never give up</p>
      </div>
    </div>

    <div className="px-6">
      <Radar />
    </div>

    <div className="mt-3 grid grid-cols-2 gap-2">
      {stats.map((s) => {
        const lucky = s.label === "Chance";
        return (
          <div
            key={s.label}
            className={`flex items-center justify-between rounded-xl px-3 py-2 ${
              lucky ? "col-span-2 bg-red text-white" : "bg-muted"
            }`}
          >
            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              {lucky && <Dices className="h-4 w-4" />}
              {s.label}
            </span>
            <span className="font-display text-lg font-extrabold">{s.value}</span>
          </div>
        );
      })}
    </div>

    <p className="label mt-5 flex items-center justify-center gap-2">
      <RotateCw className="h-3.5 w-3.5" /> Clique pour retourner
    </p>
  </div>
);

const moves = [
  { icon: Volleyball, name: "Réflexes éclair", desc: "Super rapide sur chaque ballon au volley" },
  { icon: Zap, name: "El Nueve", desc: "Le finisseur qui conclut, au foot" },
  { icon: Dumbbell, name: "J'abandonne pas", desc: "Jusqu'à la dernière rep, à la salle" },
  { icon: Bug, name: "Debug express", desc: "Aucun bug ne survit" },
  { icon: Palette, name: "Pixel parfait", desc: "Design et animation au millimètre" },
];

const Back = () => (
  <div className={`${face} flip-back flex flex-col`}>
    <div className="flex items-center justify-between">
      <p className="font-display text-xl font-bold tracking-tight">Fiche secrète</p>
      <p className="label">N° 001/001</p>
    </div>

    <div className="mt-5 rounded-2xl bg-violet p-5 text-ink">
      <p className="font-mono text-[11px] uppercase tracking-widest opacity-70">Coup spécial</p>
      <p className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight">Never give up</p>
      <p className="mt-2 text-sm font-medium">Quand le score est contre moi, toutes mes stats passent au max.</p>
    </div>

    <p className="label mt-6 mb-3">Techniques</p>
    <ul className="space-y-2">
      {moves.map(({ icon: Icon, name, desc }) => (
        <li key={name} className="flex items-center gap-3 rounded-xl bg-muted px-3 py-2.5">
          <Icon className="h-5 w-5 shrink-0 text-red" />
          <div className="leading-tight">
            <p className="text-sm font-bold">{name}</p>
            <p className="text-xs text-muted-foreground">{desc}</p>
          </div>
        </li>
      ))}
    </ul>

    <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
      <div className="rounded-xl bg-muted px-3 py-2.5">
        <p className="label !text-[10px]">Carburant</p>
        <p className="font-bold">Sport · Défis</p>
      </div>
      <div className="rounded-xl bg-red px-3 py-2.5 text-white">
        <p className="font-mono text-[10px] uppercase tracking-widest opacity-80">Faiblesse</p>
        <p className="font-bold">Abandonner ? Connais pas</p>
      </div>
    </div>

    <p className="label mt-auto pt-5 flex items-center justify-center gap-2">
      <RotateCw className="h-3.5 w-3.5" /> Retourner
    </p>
  </div>
);

/** Carte joueur : s'incline en suivant la souris, se retourne au clic. */
export const PlayerCard = () => {
  const tiltRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  return (
    <div className="mx-auto w-full max-w-sm" style={{ perspective: "1200px" }}>
      <div
        ref={tiltRef}
        onMouseMove={onMove}
        onMouseLeave={() => tiltRef.current && (tiltRef.current.style.transform = "")}
        className="transition-transform duration-200 ease-out"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          role="button"
          tabIndex={0}
          data-cursor={flipped ? "Recto" : "Verso"}
          aria-pressed={flipped}
          aria-label={flipped ? "Carte joueur, verso. Activer pour voir le recto" : "Carte joueur, recto. Activer pour voir le verso"}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={onKey}
          className={`flip-inner grid rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-4 focus-visible:ring-offset-background ${
            flipped ? "is-flipped" : ""
          }`}
        >
          <Front />
          <Back />
        </div>
      </div>
    </div>
  );
};
