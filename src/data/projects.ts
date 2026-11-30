import easportImg from "@/assets/Easport.png";
import easportVideo from "@/assets/Easport.mov";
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
  /** Fond derrière l'image quand elle est affichée en entier */
  imageBg?: "white" | "black";
  video?: string;
  status?: string;
  tags: string[];
  link: string;
  award?: string;
}

export const projects: Project[] = [
  {
    slug: "easport",
    title: "Easport",
    category: "App mobile iOS",
    status: "En cours",
    summary: "Application mobile de sport développée en SwiftUI.",
    description: [
      "Easport est une application mobile de sport que je développe en SwiftUI.",
      "Le projet est actuellement en cours de conception et de développement.",
    ],
    image: easportImg,
    contain: true,
    imageBg: "black",
    video: easportVideo,
    tags: ["SwiftUI", "iOS", "Mobile"],
    link: "https://github.com/MehenniIslam/Easport",
  },
  {
    slug: "bubble-survivor",
    title: "Bubble Survivor",
    category: "Jeu vidéo",
    summary: "Jeu de survie en terminal, en Python. 2ᵉ place à la Coupe NSI de la Marne.",
    description: [
      "Bubble Survivor est un jeu de survie en terminal que j'ai développé en Python, en programmation orientée objet.",
      "Le projet a obtenu la 2ᵉ place à la Coupe NSI de la Marne.",
    ],
    image: bubbleImg,
    contain: true,
    tags: ["Python", "POO", "Jeu", "Algorithmique"],
    link: "https://github.com/MehenniIslam/BubbleSurvivor",
    award: "2ᵉ place Coupe NSI de la Marne",
  },
  {
    slug: "pegsolitaire",
    title: "PegSolitaire",
    category: "Jeu & algorithme",
    summary: "Le jeu de billes classique, avec résolution automatique par algorithme.",
    description: [
      "Le jeu de billes classique : l'objectif est de sauter les billes pour n'en laisser qu'une seule sur le plateau.",
      "Développé en Python, avec un algorithme capable de résoudre le puzzle automatiquement.",
    ],
    image: pegsolitaireImg,
    tags: ["Python", "Algorithme", "Logique"],
    link: "https://github.com/MehenniIslam/Pegsolitaire",
  },
  {
    slug: "base-de-donnees-jo",
    title: "Base JO",
    category: "Base de données",
    summary: "Base de données SQL complète sur les Jeux olympiques.",
    description: [
      "Conception SQL complète d'une base de données sur les Jeux olympiques : tables, relations et requêtes complexes.",
      "Les données sont générées à partir de fichiers CSV.",
    ],
    image: sqlDbImg,
    contain: true,
    tags: ["SQL", "Conception", "SGBD"],
    link: "https://github.com/MehenniIslam/SQL_BaseDonne",
  },
  {
    slug: "vm-linux",
    title: "VM Linux",
    category: "Système & réseau",
    summary: "Une machine virtuelle Linux configurée de A à Z.",
    description: [
      "Configuration complète d'une machine virtuelle Linux, de A à Z : système, réseau et paquets.",
      "Mise en place d'un environnement de développement complet.",
    ],
    image: vmLinuxImg,
    contain: true,
    tags: ["Linux", "Réseau", "Administration"],
    link: "https://github.com/MehenniIslam/VM",
  },
];

/** Classes pour afficher l'image d'un projet (recadrée ou entière). */
export const imageClasses = (p: Project) =>
  p.contain
    ? `object-contain p-8 [image-rendering:pixelated] ${p.imageBg === "black" ? "bg-black" : "bg-white"}`
    : "object-cover";

export const imageBgClass = (p: Project) => (p.imageBg === "black" ? "bg-black" : "bg-white");
