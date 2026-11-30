export const site = {
  name: "Islam Mehenni Meghraoui",
  github: "https://github.com/MehenniIslam",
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
  { label: "Français", percent: 95 },
  { label: "Arabe", percent: 85 },
  { label: "Anglais", percent: 80 },
  { label: "Espagnol", percent: 80 },
];
