import type { Metadata } from "next";
import { SITE_URL } from "@/constants";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Yitbarek.K's selected web development and software projects, including Ethiomarket, Anchor Solution, and a C++ restaurant system.",
  alternates: {
    canonical: `${SITE_URL.replace(/\/$/, "")}/projects`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL.replace(/\/$/, "")}/projects`,
    title: "Projects | Yitbarek.K",
    description:
      "Selected web development and software projects by Yitbarek.K.",
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
