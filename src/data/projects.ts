export type Project = {
  name: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

export const PROJECTS: Project[] = [
  {
    name: "Ethiomarket",
    description:
      "A marketplace web application for browsing and connecting with products.",
    href: "https://github.com/yitbarek-git/Ethiomarket-app",
    image: "/ethiomarket.webp",
    imageAlt: "Ethiomarket project preview",
  },
  {
    name: "Anchor Solution",
    description:
      "An educational and vocational learning platform concept focused on practical skills training and learning resources.",
    href: "https://github.com/yitbarek-git/anchor_solutions",
    image: "/anchor-solution.webp",
    imageAlt: "Anchor Solution project preview",
  },
  {
    name: "Restaurant System",
    description:
      "A C++ restaurant management application for menu selection, order handling, and billing.",
    href: "https://github.com/yitbarek-git/restaurant-system",
    image: "/restaurant-system.webp",
    imageAlt: "Restaurant System project preview",
  },
];
