import SocialActions from "@/components/social-actions";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { SITE_URL } from "@/data/site";
import RollingLink from "@/components/rolling-link";
import { BlogByline, WrittenBy } from "@/components/blog-author";

const articleUrl = `${SITE_URL.replace(/\/$/, "")}/blogs/use-ai-dont-get-used-by-ai/`;

const title = "Use AI, Don’t Get Used by AI";
const description =
  "AI can make you faster—but if you stop learning and accept everything it gives you, you become dependent on it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: articleUrl,
  },
  openGraph: {
    type: "article",
    url: articleUrl,
    title,
    description,
  },
};

export default function BlogPostPage() {
  return (
    <main className="py-16 md:py-24">
      <article className="container max-w-4xl">
        {/* Back link */}
        <div className="inline-flex items-center gap-2 text-sm text-foreground/60">
          <ArrowLeft size={16} aria-hidden="true" />
          <RollingLink
            href="/blogs"
            className="transition-colors hover:text-primary"
          >
            Back to writing
          </RollingLink>
        </div>

        {/* Header */}
        <header className="mt-12 md:mt-16 pb-10 md:pb-14 border-b border-foreground/15">
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-primary mb-5">
            Perspective · AI
          </p>

          <h1 className="max-w-3xl font-mono text-3xl font-medium leading-[1.15] tracking-tight sm:text-5xl">
            <span aria-hidden="true">💡 </span>{title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-foreground/70 leading-relaxed">
            {description}
          </p>

          <BlogByline
            date="September 25, 2026"
            dateTime="2026-09-25"
            readTime="4 min read"
          />
        </header>

        {/* Body */}
        <div className="max-w-2xl mx-auto pt-12 md:pt-16 text-lg leading-8 text-foreground/85">
          <p className="mb-6">During my previous job, my boss once told me:</p>

          <blockquote className="my-10 md:my-12 border-l-4 border-primary pl-6 md:pl-8">
            <p className="font-mono text-lg md:text-xl leading-relaxed text-foreground/90 italic">
              “No one is manually coding anymore.”
            </p>
          </blockquote>

          <p className="mb-6">
            As a junior developer who was still new to the field, I didn’t
            believe it at first.
          </p>

          <p className="mb-6">
            I thought, “Why should I rely on AI when I might eventually forget
            how to write code?”
          </p>

          <p className="mb-6">
            My boss gave us a free Claude subscription, and during that time, we
            were using Sonnet 4 and Opus 4.6.
          </p>

          <p className="mb-6">
            The more we used AI in our daily development, the more I started to
            understand what he meant.
          </p>

          <p className="mb-6">
            AI didn’t make coding unnecessary. It changed how I approached
            coding.
          </p>

          <p className="mb-6">
            Instead of spending time writing repetitive boilerplate, I could ask
            AI to help me generate it.
          </p>

          <p className="mb-6">
            Instead of spending hours trying to understand an unfamiliar error,
            I could use AI to help me investigate it.
          </p>

          <p className="mb-6">
            Instead of starting everything from scratch, I could use AI to
            explore different approaches.
          </p>

          <p className="mb-6">But there was one thing I learned:</p>

          {/* Standout line */}
          <p className="my-10 md:my-12 text-center font-mono text-xl md:text-2xl font-medium text-foreground border-y border-foreground/15 py-8 md:py-10">
            Don’t let AI do the thinking for you.
          </p>

          <p className="mb-6">
            That’s when I realized that the skill isn’t necessarily about
            writing every single line of code manually anymore.
          </p>

          <p className="mb-6">
            It’s about understanding the problem, knowing what you want to
            build, reviewing what AI produces, and knowing when the answer is
            wrong.
          </p>

          <p className="mb-6">AI can make you faster.</p>

          <p className="mb-6">
            <strong className="font-semibold text-foreground">BUT</strong> if
            you stop learning and simply accept everything AI gives you, you’re
            no longer using AI to improve yourself. You’re becoming dependent on
            it.
          </p>

          <p className="mt-12 md:mt-16 mb-4 text-foreground/70">
            Remember these words:
          </p>
        </div>

        {/* Closing punchline — full width for impact */}
        <div className="max-w-2xl mx-auto mt-8 text-center">
          <p className="font-mono text-2xl md:text-4xl leading-tight text-primary font-medium">
            Use AI.
            <br />
            Don’t get used by AI.
          </p>
        </div>
        <SocialActions title="Use AI, Don’t Get Used by AI" />
        <WrittenBy />
      </article>
    </main>
  );
}
