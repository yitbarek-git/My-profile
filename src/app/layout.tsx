import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { SoundProvider } from "@/components/providers/sound-provider";
import "./globals.css";
import { publicAsset, SITE_URL } from "@/data/site";
import MouseEffects from "@/components/mouse-effects";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Yitbarek.K — Junior Full-stack Developer & Technology Creator",
    template: "%s | Yitbarek.K",
  },
  description:
    "Yitbarek.K is a junior full-stack developer building practical web applications, Python automation tools, and C++ projects, and sharing technology and learning content.",
  keywords: [
    "Yitbarek",
    "Yitbarek.K",
    "Full-stack Developer",
    "Web Developer",
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "MySQL",
    "Web Development",
    "Software Development",
    "Python Automation",
    "Technology Content Creator",
    "Programming Education",
  ],
  authors: [{ name: "Yitbarek.K" }],
  creator: "Yitbarek.K",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Yitbarek.K — Junior Full-stack Developer & Technology Creator",
    description:
      "Explore Yitbarek.K's web projects, Python automation, C++ work, and programming and technology content.",
    siteName: "Yitbarek.K",
    images: [
      {
        url: publicAsset("/me.webp"),
        width: 1200,
        height: 630,
        alt: "Yitbarek.K — Junior Full-stack Developer and Technology Creator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yitbarek.K — Junior Full-stack Developer & Technology Creator",
    description:
      "Web development, Python automation, C++ projects, and practical technology and learning content by Yitbarek.K.",
    images: [publicAsset("/me.webp")],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="dark"
          enableSystem={false}
        >
          <SoundProvider>
            <MouseEffects interactionMode="wavy" duration={0.3}>
              <Navbar />
              {children}
              <Footer />
            </MouseEffects>
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
