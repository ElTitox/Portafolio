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
  bio: "I like problems I can untangle by building and testing, whether it’s getting a sensor to behave or making a daily workflow easier. At AthlonX, I write code with the team and lead the development of our platform for players and coaches.",
  github: "https://github.com/ElTitox",
  linkedin: "https://www.linkedin.com/in/eltitox/",
  email: "jose.gutierrez31.work@gmail.com",
};

export const firstGlobalResults =
  "https://first.global/press-releases/a-beautiful-week-in-panama-the-2025-first-global-challenge-concludes-awards-announced/";

export const wroVehiclePhoto =
  "https://github.com/ElTitox/WRO---RoboRangers--2024/blob/HEAD/v-photos/Vista_del_lado_derecho_del_robot2.jpg";

export const categories = ["Robotics", "Embedded systems", "Web", "Tools & automation"] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  context: string;
  categories: readonly Category[];
  description: string;
  role: string;
  technologies: readonly string[];
  repository?: string;
  website?: string;
  cover?:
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
    repository: "https://github.com/ElTitox/WRO---RoboRangers--2024",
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
  {
    slug: "canon-t7i-shutter-wifi",
    title: "Canon T7i Shutter Wi-Fi",
    context: "Camera utility",
    categories: ["Tools & automation"],
    description: "A command-line tool that reads the shutter count and camera details of a Canon EOS Rebel T7i over Wi-Fi.",
    role: "Developer",
    technologies: ["JavaScript", "Node.js", "PTP/IP"],
    repository: "https://github.com/ElTitox/canon-t7i-shutter-wifi",
    sections: [
      {
        title: "Reading camera data over Wi-Fi",
        text: "I built a Node.js reader that pairs with the camera over PTP/IP and reports the shutter count alongside details such as firmware, battery level, and storage. The tool uses Node.js built-ins and runs from the terminal.",
      },
      {
        title: "Compatibility",
        text: "The repository documents a Wi-Fi test on Windows with an EOS Rebel T7i running firmware 1.1.0. The reader recognizes the same camera family under its EOS 800D and EOS Kiss X9i regional names.",
      },
    ],
  },
  {
    slug: "smart-wallet-discord",
    title: "Smart Wallet for Discord",
    context: "Open-source fork",
    categories: ["Tools & automation"],
    description: "A Discord adaptation of Smart Wallet for logging income and expenses and running simple financial calculations.",
    role: "Developer of the Discord adaptation",
    technologies: ["Python", "Discord.py", "Gemini API", "SQLite", "yfinance"],
    repository: "https://github.com/ElTitox/smart-wallet-discord",
    sections: [
      {
        title: "Adapting an existing project",
        text: "I adapted Isaías Reyes’s Smart Wallet bot from Telegram to Discord after his CONTECS 2026 workshop on tool calling. The fork credits his original project and uses its financial assistant as a starting point.",
      },
      {
        title: "How the bot works",
        text: "The bot uses Gemini tool calls to turn messages into operations such as recording expenses in SQLite or looking up market quotes with yfinance. The repository also includes a version with fallback Gemini models for unavailable endpoints and rate limits.",
      },
    ],
  },
  {
    slug: "face-recognition",
    title: "FaceRecognition",
    context: "Computer vision adaptation",
    categories: ["Embedded systems", "Tools & automation"],
    description: "An adaptation of an existing Python facial-expression project for a prototype involving Arduino.",
    role: "Developer of the Arduino adaptation",
    technologies: ["Python", "OpenCV", "MediaPipe", "Arduino"],
    repository: "https://github.com/ElTitox/FaceRecognition",
    sections: [
      {
        title: "My contribution",
        text: "I worked from an existing computer vision project and adapted it for an Arduino circuit. My changes focused on I²C communication and gave me a way to explore how a vision system could interact with hardware.",
      },
    ],
  },
  {
    slug: "athlonx",
    title: "AthlonX",
    context: "Team project",
    categories: ["Web"],
    description: "A sports team platform for organizing training, tracking attendance, and reviewing player performance.",
    role: "Team programmer and platform lead",
    technologies: ["Next.js", "React", "TypeScript", "Supabase"],
    website: "https://athlonx.world/",
    sections: [
      {
        title: "What the team is building",
        text: "AthlonX brings together training schedules, attendance, performance statistics, and team communication. Players, coaches, and managers have views suited to their roles.",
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
