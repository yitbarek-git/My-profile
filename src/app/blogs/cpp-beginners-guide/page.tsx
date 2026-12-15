import type { Metadata } from "next";
import Link from "next/link";
import SocialActions from "@/components/social-actions";
import Section from "@/components/section";
import { BlogByline, WrittenBy } from "@/components/blog-author";
import { SITE_URL } from "@/data/site";

const articleUrl =
  SITE_URL.replace(/\/$/, "") + "/blogs/cpp-beginners-guide/";

export const metadata: Metadata = {
  title: "C++ Programming: A Beginner's Guide | Yitbarek.K",
  description:
    "A practical introduction to C++ fundamentals, syntax, functions, classes, and beginner project ideas, with three video lessons.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    url: articleUrl,
    title: "C++ Programming: A Beginner's Guide",
    description:
      "Learn C++ fundamentals, functions, and object-oriented programming with examples and video lessons.",
  },
};

const videos = [
  {
    title: "C++ Programming Tutorial - Part 1",
    src: "https://www.youtube.com/embed/YjSlnZJs4mk",
  },
  {
    title: "C++ Programming Tutorial - Part 2",
    src: "https://www.youtube.com/embed/x62EkeGPusQ",
  },
  {
    title: "Functions in C++",
    src: "https://www.youtube.com/embed/ou66aTAFeEc",
  },
];

export default function CppBeginnersGuidePage() {
  return (
    <main className="py-16 md:py-24">
      <Section>
        <article className="mx-auto max-w-3xl">
          <Link href="/blogs" className="text-sm text-blue-600 hover:underline">
            ← Back to blog and writing
          </Link>

          <header className="mt-8 mb-12 border-b border-muted pb-8">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-600">
              C++ · Programming · Beginner Guide
            </p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span aria-hidden="true">⚙️ </span>C++ Programming: A Beginner&apos;s Guide
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-foreground/70">
              Learn the building blocks of C++, from your first program to
              functions, collections, and classes, with video lessons to follow
              along.
            </p>
            <BlogByline
              date="December 11, 2026"
              dateTime="2026-12-11"
              readTime="9 min read"
            />
          </header>

          <div className="space-y-10 text-base leading-8 text-foreground/85">
            <section>
              <h2 className="mb-4 text-2xl font-semibold">1. What Is C++?</h2>
              <p>
                C++ is a general-purpose programming language used for software
                ranging from command-line programs to games and
                performance-sensitive systems. It provides tools for working
                with data, organizing program behavior, and managing resources.
              </p>
              <p className="mt-4">
                C++ is compiled: source code is translated into a program for a
                target system before it runs. Learning it builds a strong
                foundation in types, control flow, functions, and how software
                is organized.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                2. C++ Video Lessons
              </h2>
              <p>
                Follow these videos alongside the written guide. Pause to try
                each idea in your own editor, and change the examples to see
                what happens.
              </p>
              <div className="mt-6 space-y-8">
                {videos.map((video) => (
                  <div key={video.src}>
                    <h3 className="mb-3 text-xl font-medium">{video.title}</h3>
                    <div className="aspect-video overflow-hidden rounded-xl border border-muted">
                      <iframe
                        className="h-full w-full"
                        src={video.src}
                        title={video.title}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                3. Your First C++ Program
              </h2>
              <p>
                To get started, install a compiler such as GCC or Clang, or use
                an IDE that includes one. Save your source code in a file with
                the <code>.cpp</code> extension, then compile and run it. The
                exact commands depend on your system.
              </p>
              <p className="mt-4">
                This small program prints a greeting to the console:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"#include <iostream>\n\nint main() {\n    std::cout << \"Hello, world!\\n\";\n    return 0;\n}"}
              </pre>
              <p className="mt-4">
                <code>#include &lt;iostream&gt;</code> provides standard input
                and output tools. <code>std::cout</code> writes text to the
                console, and <code>main</code> is where the program begins.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                4. Variables and Types
              </h2>
              <p>
                Variables give values names. C++ uses types to describe what
                kind of value a variable stores, such as a whole number, a
                decimal, a true-or-false value, or text.
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = \"Sam\";\n    int projects = 3;\n    double hours = 2.5;\n    bool isLearning = true;\n\n    std::cout << name << \" has \" << projects << \" projects.\\n\";\n    return 0;\n}"}
              </pre>
              <p className="mt-4">
                Common types include <code>int</code> for whole numbers,
                <code> double</code> for decimal numbers, <code>bool</code> for
                true-or-false values, and <code>std::string</code> for text.
                Choose a type that fits the data you need to represent.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                5. Conditions and Loops
              </h2>
              <p>
                Conditions let a program choose what to do. Loops repeat
                instructions while a condition is true or for each item in a
                sequence.
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"int score = 72;\n\nif (score >= 60) {\n    std::cout << \"Passed\\n\";\n} else {\n    std::cout << \"Keep practicing\\n\";\n}\n\nfor (int number = 1; number <= 3; ++number) {\n    std::cout << number << \"\\n\";\n}"}
              </pre>
              <p className="mt-4">
                The <code>if</code> statement chooses a branch based on a
                condition. The <code>for</code> loop repeats while its
                condition remains true. Make sure loops can reach a stopping
                point.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                6. Functions and Reusable Code
              </h2>
              <p>
                Functions group instructions under a name so you can reuse them
                and divide a larger task into smaller steps. A function can
                accept parameters and return a result.
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"int add(int first, int second) {\n    return first + second;\n}\n\nint main() {\n    int total = add(4, 6);\n    std::cout << total << \"\\n\";\n    return 0;\n}"}
              </pre>
              <p className="mt-4">
                The <code>add</code> function receives two integers and returns
                their sum. Clear names and focused functions make programs
                easier to follow and maintain.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                7. Collections and Classes
              </h2>
              <p>
                Collections store multiple values. The standard library&apos;s{" "}
                <code>std::vector</code> is a useful starting point because it
                can grow as you add items. Classes let you define types that
                group related data and functions.
              </p>
              <p className="mt-4">
                As you progress, learn how to use standard library containers,
                define classes, and work with references and pointers. These
                features help you represent data and manage how parts of a
                program interact.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                8. A Practical Learning Path
              </h2>
              <ol className="list-decimal space-y-3 pl-6">
                <li>Install a compiler and run a simple program.</li>
                <li>Practice types, variables, expressions, and input/output.</li>
                <li>Learn conditions, loops, and functions.</li>
                <li>Try standard containers such as strings and vectors.</li>
                <li>Build small projects, such as a calculator or quiz.</li>
                <li>Explore classes, references, pointers, and resource handling.</li>
              </ol>
              <p className="mt-4">
                Write and run code yourself as you learn. Start with small
                programs, add one new idea at a time, and read compiler errors
                carefully when something goes wrong.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">9. Conclusion</h2>
              <p>
                C++ offers a path from basic programming concepts to software
                that works close to the system. Its types, functions, and
                standard library provide a broad set of tools for building
                applications.
              </p>
              <p className="mt-4">
                Begin with the fundamentals and use the video lessons as a
                companion to practice. Small projects, careful debugging, and
                steady learning will help you build a solid foundation.
              </p>
            </section>

            <SocialActions title="C++ Programming: A Beginner's Guide" />
            <WrittenBy />

            <footer className="border-t border-muted pt-6">
              <p className="text-sm text-foreground/70">
                Learn the fundamentals. Practice consistently. Build useful
                software.
              </p>
              <Link
                href="/blogs"
                className="mt-5 inline-block font-medium text-blue-600 hover:underline"
              >
                ← More articles
              </Link>
            </footer>
          </div>
        </article>
      </Section>
    </main>
  );
}
