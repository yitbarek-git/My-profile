import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore personal projects by Yitbarek.K, including the Ethiomarket web marketplace, Anchor Solution learning platform, and a C++ restaurant management system.",
  alternates: {
    canonical: `${SITE_URL.replace(/\/$/, "")}/projects/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL.replace(/\/$/, "")}/projects/`,
    title: "Projects | Yitbarek.K",
    description:
      "Personal web development and software projects by Yitbarek.K.",
  },
};

export default function ProjectsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
