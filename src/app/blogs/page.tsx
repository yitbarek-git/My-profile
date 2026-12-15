import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/section";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog(Writing) & Videos",
  description:
    "Programming guides and practical notes by Yitbarek.K on software development, Python, C++, AI, digital skills, and learning.",
  alternates: {
    canonical: `${SITE_URL.replace(/\/$/, "")}/blogs/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL.replace(/\/$/, "")}/blogs/`,
    title: "Blog(Writing) & Videos | Yitbarek.K",
    description:
      "Programming guides and practical notes on software development, Python, C++, AI, and learning.",
  },
};


const posts = [
  {
    slug: "use-ai-dont-get-used-by-ai",
    title: "Use AI, Don’t Get Used by AI",
    description:
      "A personal perspective on using AI as a learning and development aid while staying engaged in the work.",
    date: "Oct 19, 2026",
    dateTime: "2026-10-19",
    readTime: "4 min read",
    tag: "Perspective",
  },
  {
    slug: "html-history-and-modern-use",
    title: "HTML: The Backbone of the Web",
    description:
      "An introduction to HTML's development and its role in structuring pages on the web.",
    date: "Oct 25, 2026",
    dateTime: "2026-10-25",
    readTime: "8 min read",
    tag: "HTML",
  },
  {
    slug: "css-history-and-modern-use",
    title: "CSS: Styling the Modern Web",
    description:
      "A guide to how CSS evolved and how it shapes modern web layouts and visual design.",
    date: "Oct 25, 2026",
    dateTime: "2026-10-25",
    readTime: "8 min read",
    tag: "CSS",
  },
  {
    slug: "javascript-history-and-modern-use",
    title: "JavaScript: From a Simple Script to the Modern Web",
    description:
      "A practical overview of JavaScript, from its early history to its role in modern web development.",
    date: "Oct 25, 2026",
    dateTime: "2026-10-25",
    readTime: "9 min read",
    tag: "JavaScript",
  },
  {
    slug: "python-beginners-guide",
    title: "Python Programming: A Beginner's Guide",
    description:
      "A beginner-friendly introduction to Python fundamentals, everyday uses, and a tutorial in Amharic.",
    date: "Oct 29, 2026",
    dateTime: "2026-10-29",
    readTime: "8 min read",
    tag: "Python · Amharic",
  },
  {
    slug: "cpp-beginners-guide",
    title: "C++ Programming: A Beginner's Guide",
    description:
      "A practical introduction to C++ fundamentals, functions, classes, and beginner project ideas, with three video lessons.",
    date: "Dec 11, 2026",
    dateTime: "2026-12-11",
    readTime: "9 min read",
    tag: "C++",
  },
  {
    slug: "git-and-github-guide",
    title: "Git and GitHub: A Practical Beginner's Guide",
    description:
      "Learn the everyday Git workflow and how GitHub supports remote repositories and collaboration.",
    date: "Dec 11, 2026",
    dateTime: "2026-12-11",
    readTime: "9 min read",
    tag: "Git · GitHub",
  },
];


export default function BlogsPage() {
  return (
    <main className="py-16 md:py-24">
      <Section>
        {/* Header */}
        <header className="mb-14 md:mb-20 pb-10 border-b border-muted">
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-blue-600 mb-4">
            Programming · Technology · Learning
          </p>
          <h1 className="font-mono text-4xl md:text-5xl font-medium tracking-tight">
            📝 Blog(Writing) & Videos
          </h1>
          <p className="mt-5 text-lg md:text-xl text-foreground/70 leading-relaxed max-w-xl">
            I share practical guides and personal notes on programming, AI,
            digital skills, and learning as I build software.
          </p>
        </header>

        {/* Posts list */}
        <div className="max-w-3xl space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}/`}
              className="group block rounded-2xl border border-muted bg-muted/20 hover:bg-muted/40 hover:border-blue-500/30 transition-all p-6 md:p-8"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
                <span className="inline-flex items-center rounded-full border border-muted bg-background px-3 py-1 font-medium text-foreground/80">
                  {post.tag}
                </span>
                <span className="text-muted-foreground/40">•</span>
                <time dateTime={post.dateTime}>{post.date}</time>
                <span className="text-muted-foreground/40">•</span>
                <span>{post.readTime}</span>
              </div>

              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground group-hover:text-blue-600 transition-colors leading-snug">
                {post.title}
              </h2>

              <p className="mt-3 text-base text-foreground/70 leading-relaxed max-w-2xl">
                {post.description}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600">
                Read article
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </main>
  );
}
