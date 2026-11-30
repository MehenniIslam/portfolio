export const site = {
  name: "Islam Mehenni Meghraoui",
  github: "https://github.com/MehenniIslam",
  linkedin: "https://www.linkedin.com/in/islam-mehenni-43a431263/",
  email: "islamkhalilmehennimeghraoui@gmail.com",
  phone: "06 23 66 95 18",
  phoneHref: "tel:0623669518",
  location: "Reims (51100)",
  license: "Permis B",
  cvFr: "/CV-Info-Mehenni-Meghraoui_Islam.pdf",
  cvEn: "/Mehenni-Meghraoui-Islam.pdf",
};

export const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/projets", label: "Projets" },
  { to: "/a-propos", label: "À propos" },
  { to: "/competences", label: "Compétences" },
  { to: "/contact", label: "Contact" },
];

export interface Skill {
  label: string;
  percent: number;
  /** Texte affiché à la place du pourcentage (ex. niveau de langue) */
  level?: string;
}

export const programming: Skill[] = [
  { label: "Python", percent: 85 },
  { label: "HTML", percent: 85 },
  { label: "CSS", percent: 70 },
  { label: "SQL", percent: 65 },
  { label: "PHP", percent: 55 },
  { label: "C++", percent: 50 },
];

export const languages: Skill[] = [
  { label: "Français", percent: 100, level: "Natif" },
  { label: "Espagnol", percent: 85, level: "C1/B2" },
  { label: "Anglais", percent: 75, level: "B2" },
  { label: "Arabe", percent: 75, level: "B2" },
];

export const frameworks = ["Symfony", "React", "SwiftUI"];
export const tools = ["Git", "Bash / Linux", "VS Code", "PHPStorm", "Oracle DB"];

export const softSkills = [
  { title: "Calme & sang-froid", text: "Rester lucide et efficace sous la pression." },
  { title: "Patience & analyse", text: "Prendre le temps d'analyser chaque problème pour trouver la meilleure solution." },
  { title: "Gestion du stress", text: "Une résilience acquise dans les situations critiques, en sport comme en projet." },
  { title: "Esprit d'équipe", text: "Des valeurs de cohésion renforcées par le foot au FC Tinqueux." },
];
