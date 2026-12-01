export const profile = {
  name: "José Gutiérrez",
  github: "https://github.com/ElTitox",
  linkedin: "https://www.linkedin.com/in/eltitox/",
};

export const firstGlobalResults =
  "https://first.global/press-releases/a-beautiful-week-in-panama-the-2025-first-global-challenge-concludes-awards-announced/";

export const categories = ["Robótica", "Sistemas embebidos", "Web"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  context: string;
  categories: readonly Category[];
  description: string;
  role: string;
  technologies: readonly string[];
  sections: readonly { title: string; text: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "first-global-2025",
    title: "FIRST Global Challenge",
    context: "Team Panamá, 2025",
    categories: ["Robótica"],
    description: "Conducción y mecánica del robot de Team Panamá.",
    role: "Piloto principal y mecánico",
    technologies: ["Mecánica de robots", "Operación en competencia"],
    sections: [
      {
        title: "Mi aporte",
        text: "Fui el piloto principal y trabajé en la mecánica del robot. El equipo preparó una garra accionada por dos motores y un mecanismo de trepado con engranajes y cuerda.",
      },
      {
        title: "Ajuste en pista",
        text: "Cuando el trepado se desalineaba, ajustamos la estrategia de competencia para operar el robot con esa limitación.",
      },
      {
        title: "Resultado del equipo",
        text: "Panamá ganó el oro en las finales junto a Venezuela, México y Camerún. Team Panamá también recibió el bronce del Jackie Bezos Award for International Enthusiasm.",
      },
    ],
  },
  {
    slug: "vehiculo-autonomo",
    title: "Vehículo autónomo",
    context: "WRO Future Engineers, 2024",
    categories: ["Robótica", "Sistemas embebidos"],
    description: "Dirección por servo y navegación con sensores ultrasónicos.",
    role: "Programador y mecánico, RoboRangers",
    technologies: ["Arduino UNO", "C/C++", "L298N", "Ultrasonido"],
    sections: [
      {
        title: "Control del vehículo",
        text: "El Arduino UNO lee tres sensores ultrasónicos, uno frontal y dos laterales. Un servomotor controla la dirección y un L298N maneja el motor de tracción.",
      },
      {
        title: "Pruebas de visión",
        text: "Exploré módulos de cámara como ESP32-CAM y Nicla Vision para detectar colores. También probé segmentación HSV con OpenCV y comunicación serie con Arduino.",
      },
      {
        title: "Competencia",
        text: "Competí en Future Engineers con RoboRangers y llegamos a la final nacional de la World Robot Olympiad de Panamá.",
      },
    ],
  },
  {
    slug: "gamevault",
    title: "GameVault",
    context: "Proyecto personal",
    categories: ["Web"],
    description: "Registro e inicio de sesión con Next.js.",
    role: "Desarrollo web",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
    ],
    sections: [
      {
        title: "El flujo de acceso",
        text: "Trabajé en las pantallas de inicio de sesión y registro con Next.js, React y Tailwind CSS. El proyecto me permitió practicar el flujo de acceso de una aplicación web.",
      },
      {
        title: "Datos",
        text: "Utilicé Supabase y PostgreSQL como parte del proyecto.",
      },
    ],
  },
];

export const skills = [
  { name: "Programación", tools: "Python, C/C++ y JavaScript" },
  { name: "Hardware", tools: "Arduino, ESP32 y sensores ultrasónicos" },
  {
    name: "Web y datos",
    tools: "React, Next.js, Tailwind CSS, SQL, PostgreSQL y Supabase",
  },
  { name: "Control de versiones", tools: "Git y GitHub" },
];
