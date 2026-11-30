import pegsolitaireImg from "@/assets/pegsolitaire.png";
import vmLinuxImg from "@/assets/vm-linux.png";
import sqlDbImg from "@/assets/sql-db.png";
import bubbleImg from "@/assets/buble.png";

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string[];
  image: string;
  /** Image à afficher en entier (logo, pixel art) plutôt que recadrée */
  contain?: boolean;
  tags: string[];
  link: string;
  award?: string;
}

export const projects: Project[] = [
  {
    slug: "bubble-survivor",
    title: "Bubble Survivor",
    category: "Jeu vidéo",
    summary: "Mon jeu vidéo en Python, récompensé par le titre de Lauréat de la Marne.",
    description: [
      "Bubble Survivor est un jeu vidéo que j'ai développé en Python, de la mécanique de jeu jusqu'au game design.",
      "Le projet a été récompensé par le titre de Lauréat de la Marne.",
    ],
    image: bubbleImg,
    contain: true,
    tags: ["Python", "Jeu vidéo", "Game design"],
    link: "https://github.com/MehenniIslam/BubbleSurvivor",
    award: "Lauréat de la Marne",
  },
  {
    slug: "pegsolitaire",
    title: "PegSolitaire",
    category: "Jeu & algorithme",
    summary: "Le jeu de billes classique, avec une logique automatique qui résout le puzzle.",
    description: [
      "Le jeu de billes classique : l'objectif est de sauter les billes pour n'en laisser qu'une seule sur le plateau.",
      "Développé en Python, avec une logique automatique capable de résoudre le puzzle.",
    ],
    image: pegsolitaireImg,
    tags: ["Python", "Jeu", "Algorithme"],
    link: "https://github.com/MehenniIslam/Pegsolitaire",
  },
  {
    slug: "vm-linux",
    title: "VM Linux",
    category: "Système",
    summary: "Une machine virtuelle Linux configurée de A à Z.",
    description: [
      "Machine virtuelle Linux configurée de A à Z : installation du système, gestion des utilisateurs, réseau et paquets.",
      "Mise en place d'un environnement de développement complet.",
    ],
    image: vmLinuxImg,
    contain: true,
    tags: ["Linux", "Virtualisation", "Admin système"],
    link: "https://github.com/MehenniIslam/VM",
  },
  {
    slug: "base-de-donnees-sql",
    title: "Base SQL",
    category: "Base de données",
    summary: "Conception d'une base relationnelle et de requêtes complexes.",
    description: [
      "Base de données créée en SQL : tables, relations, requêtes complexes et gestion des données.",
      "Un projet qui montre la conception et la manipulation d'une base structurée pour une application réelle.",
    ],
    image: sqlDbImg,
    contain: true,
    tags: ["SQL", "Modélisation", "Requêtes"],
    link: "https://github.com/MehenniIslam/SQL_BaseDonne",
  },
];
