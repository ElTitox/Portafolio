const givenName = "José";
const familyName = "Gutiérrez";

export const profile = {
  name: `${givenName} ${familyName}`,
  givenName,
  familyName,
  initials: "JG",
  location: "Panama",
  specialty: "Software Engineering & Robotics",
  introduction:
    "I study Software Engineering at the Technological University of Panama and build robots, embedded systems, and web applications.",
  bio: "I’ve studied Software Engineering at the Technological University of Panama (UTP) since 2026. I also volunteered with FUNDESTEAM as a LEGO Mindstorms programming tutor.",
  github: "https://github.com/ElTitox",
  linkedin: "https://www.linkedin.com/in/eltitox/",
};

export const firstGlobalResults =
  "https://first.global/press-releases/a-beautiful-week-in-panama-the-2025-first-global-challenge-concludes-awards-announced/";

export const wroVehiclePhoto =
  "https://github.com/ElTitox/WRO---RoboRangers--2024/blob/HEAD/v-photos/Vista_del_lado_derecho_del_robot2.jpg";

export const categories = ["Robotics", "Embedded systems", "Web"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  context: string;
  categories: readonly Category[];
  description: string;
  role: string;
  technologies: readonly string[];
  cover:
    | { kind: "photo"; src: string; alt: string; credit?: string }
    | { kind: "competition" | "app"; title: string; caption: string };
  sections: readonly { title: string; text: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "first-global-2025",
    title: "FIRST Global Challenge",
    context: "Team Panama, 2025",
    categories: ["Robotics"],
    description: "Driving and mechanical work on Team Panama’s competition robot.",
    role: "Lead driver and mechanic",
    technologies: ["Robot mechanisms", "Competition operation"],
    cover: { kind: "photo", src: "/images/first-global-2025.webp", alt: "Robots competing on the FIRST Global Challenge field" },
    sections: [
      {
        title: "My contribution",
        text: "I was the lead driver and worked on the robot’s mechanical systems. Our team built a claw driven by two motors and a climbing mechanism with gears and rope.",
      },
      {
        title: "Adapting on the field",
        text: "When the climbing mechanism went out of alignment, we adjusted our match strategy to work around it.",
      },
      {
        title: "Team results",
        text: "Panama won gold in the finals alongside Venezuela, Mexico, and Cameroon. Team Panama also received bronze in the Jackie Bezos Award for International Enthusiasm.",
      },
    ],
  },
  {
    slug: "autonomous-vehicle",
    title: "Autonomous Vehicle",
    context: "WRO Future Engineers, 2024",
    categories: ["Robotics", "Embedded systems"],
    description: "A competition vehicle with servo steering and ultrasonic navigation.",
    role: "Programmer and mechanic, RoboRangers",
    technologies: ["Arduino UNO", "C/C++", "L298N", "Ultrasonic sensors"],
    cover: {
      kind: "photo",
      src: "/images/roborangers-wro-2024.webp",
      alt: "Side view of the RoboRangers robot with its ultrasonic sensors and wiring",
      credit: wroVehiclePhoto,
    },
    sections: [
      {
        title: "Vehicle control",
        text: "The Arduino UNO reads three ultrasonic sensors, one in front and two on the sides. A servo controls the steering, and an L298N drives the traction motor.",
      },
      {
        title: "Computer vision experiments",
        text: "I explored ESP32-CAM and Nicla Vision camera modules for color detection. I also tested HSV color segmentation with OpenCV and serial communication with Arduino.",
      },
      {
        title: "Competition",
        text: "I competed in Future Engineers with RoboRangers, and we reached the World Robot Olympiad national final in Panama.",
      },
    ],
  },
  {
    slug: "gamevault",
    title: "GameVault",
    context: "Personal project",
    categories: ["Web"],
    description: "A sign-up and sign-in flow built with Next.js.",
    role: "Web development",
    technologies: ["Next.js", "React", "Tailwind CSS", "Supabase", "PostgreSQL"],
    cover: { kind: "app", title: "Sign in", caption: "Create an account" },
    sections: [
      {
        title: "Authentication flow",
        text: "I worked on the sign-in and registration screens with Next.js, React, and Tailwind CSS to practice building an authentication flow for a web app.",
      },
      {
        title: "Data",
        text: "I used Supabase and PostgreSQL as part of the project.",
      },
    ],
  },
];

export const skills = [
  { name: "Programming", tools: "Python, C/C++, JavaScript" },
  { name: "Hardware", tools: "Arduino, ESP32, ultrasonic sensors" },
  {
    name: "Web and data",
    tools: "React, Next.js, Tailwind CSS, SQL, PostgreSQL, Supabase",
  },
  { name: "Version control", tools: "Git, GitHub" },
];
