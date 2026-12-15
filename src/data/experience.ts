export type Job = {
  role: string;
  company?: string;
  date: string;
  description: string[];
};

export type TechCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Tools";

export const TECH_STACK: { category: TechCategory; items: string[] }[] = [
  {
    category: "Languages",
    items: ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js"],
  },
  {
    category: "Databases",
    items: ["MySQL", "SQLite"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "JMeter", "Figma"],
  },
];

export const EXPERIENCE: Job[] = [
  {
    role: "Full-stack Developer",
    company: "Personal Projects/ School Projects / Local Clients ",
    date: "Ongoing",
    description: [
      "Build personal web applications, developing features across the frontend and backend.",
      "Connect applications to APIs and databases to support their core functionality.",
      "Strengthen my software development skills by planning, building, and refining projects.",
    ],
  },
];
