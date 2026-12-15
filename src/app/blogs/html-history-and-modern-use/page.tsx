import type { Metadata } from "next";
import SocialActions from "@/components/social-actions";
import Link from "next/link";
import Section from "@/components/section";
import { SITE_URL } from "@/data/site";
import { BlogByline, WrittenBy } from "@/components/blog-author";

const articleUrl = `${SITE_URL.replace(/\/$/, "")}/blogs/html-history-and-modern-use/`;

export const metadata: Metadata = {
  title: "HTML: The Backbone of the Web",
  description:
    "Explore HTML's history, evolution, key features, and modern role in web development.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    url: articleUrl,
    title: "HTML: The Backbone of the Web",
    description:
      "Explore HTML's history, evolution, key features, and modern role in web development.",
  },
};

export default function HTMLHistoryPage() {
  return (
    <main className="py-16 md:py-24">
      <Section>
        <article className="mx-auto max-w-3xl">
          <Link href="/blogs" className="text-sm text-blue-600 hover:underline">
            ← Back to writing
          </Link>

          <header className="mt-8 mb-12 border-b border-muted pb-8">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-600">
              HTML · Technology
            </p>

            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span aria-hidden="true">🌐 </span>HTML: The Backbone of the Web
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-foreground/70">
              How a simple markup language for scientific documents became the
              structural foundation of every page on the web.
            </p>

            <BlogByline
              date="October 25, 2026"
              dateTime="2026-10-25"
              readTime="8 min read"
            />
          </header>

          <div className="space-y-10 text-base leading-8 text-foreground/85">
            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                1. Introduction: What Is HTML?
              </h2>

              <p>
                HTML, short for HyperText Markup Language, is the standard
                markup language used to structure content on the web. It is not
                a programming language; instead, it describes the meaning and
                organization of content using elements such as headings,
                paragraphs, lists, links, images, and forms.
              </p>

              <p className="mt-4">
                HTML forms the skeleton of a web page. CSS handles presentation,
                and JavaScript adds behavior, but HTML defines what the content
                is. A heading is marked as a heading, a navigation menu is
                marked as navigation, and a button is marked as a button.
              </p>

              <p className="mt-4">
                This semantic structure helps browsers render pages, search
                engines understand content, and assistive technologies such as
                screen readers present information accessibly.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                2. The History of HTML
              </h2>

              <h3 className="mb-2 text-xl font-medium">
                The beginning: 1989–1991
              </h3>

              <p>
                HTML was invented by Tim Berners-Lee at CERN as part of his
                proposal for a hypertext system that would become the World Wide
                Web. The goal was to allow researchers to share and link
                documents across computers.
              </p>

              <p className="mt-4">
                The first version of HTML was very simple, consisting of a small
                set of tags for headings, paragraphs, and links. It included the
                anchor element, which made hyperlinks possible, and the concept
                of linking documents together became the defining feature of the
                web.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Standardization: HTML 2.0 to 4.01
              </h3>

              <p>
                As the web grew, informal browser conventions gave way to formal
                specifications. HTML 2.0 was published in 1995 as the first
                standardized version. HTML 3.2 and HTML 4.0 followed, adding
                tables, forms, stylesheets support, and richer structure. HTML
                4.01 became widely used and remained a reference point for many
                years.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                XHTML and the push for strictness
              </h3>

              <p>
                Around 2000, XHTML attempted to reformulate HTML as an XML
                application, requiring stricter syntax and well-formed markup.
                While it improved consistency, it also proved rigid for real
                pages and complicated browser compatibility.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                HTML5 and the modern web
              </h3>

              <p>
                HTML5, developed through the WHATWG and finalized as a living
                standard, introduced semantic elements such as{" "}
                <code>header</code>, <code>nav</code>, <code>article</code>,{" "}
                <code>section</code>, and <code>footer</code>. It also added
                native support for audio, video, canvas graphics, form
                validation, and more, reducing the need for plugins and
                workarounds.
              </p>

              <p className="mt-4">
                Today HTML is maintained as a living standard, meaning it is
                continuously refined instead of being published in fixed
                numbered versions.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">3. How HTML Works</h2>

              <p>
                HTML documents are made of elements, each described by tags. A
                tag usually has an opening and a closing form, and elements can
                contain text, attributes, and other elements. Attributes provide
                additional information such as an image source, a link
                destination, or a form field name.
              </p>

              <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {`<article>
  <h2>Learning HTML</h2>
  <p>
    HTML gives structure to content.
    <a href="https://developer.mozilla.org">Learn more</a>.
  </p>
</article>`}
              </pre>

              <p>
                When the browser receives an HTML document, it parses the markup
                and constructs the Document Object Model (DOM), a tree-like
                representation of the page. The browser then renders the DOM
                visually, applying CSS and executing JavaScript that may read or
                modify it.
              </p>

              <p className="mt-4">
                HTML is forgiving. Browsers are designed to recover from many
                kinds of invalid markup so that pages still render. However,
                writing clean and semantic HTML remains important for
                maintainability, accessibility, and search visibility.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                4. The Three Main Web Technologies
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium">HTML — Structure</h3>
                  <p>
                    Defines elements such as headings, paragraphs, images,
                    links, lists, forms, and semantic regions.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium">CSS — Presentation</h3>
                  <p>
                    Controls colors, spacing, layouts, typography, responsive
                    behavior, and animations.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium">JavaScript — Behavior</h3>
                  <p>
                    Handles events, calculations, validation, dynamic content,
                    data fetching, and application logic.
                  </p>
                </div>
              </div>

              <p className="mt-4">
                HTML provides the content and structure that CSS and JavaScript
                operate on. Without HTML, there would be nothing to style or
                script.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                5. Modern Uses of HTML
              </h2>

              <h3 className="mb-2 text-xl font-medium">
                Web pages and applications
              </h3>

              <p>
                Every website renders HTML, whether it is authored directly or
                generated by a framework such as Next.js, React, Astro, or
                server-side templating. HTML remains the output format of the
                web, even when developers use higher-level tools.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Semantic and accessible documents
              </h3>

              <p>
                Modern HTML emphasizes semantics and accessibility. Landmark
                elements, form labels, ARIA attributes where necessary, and
                appropriate heading hierarchy help screen readers and search
                engines interpret content correctly.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Rich media and interactive content
              </h3>

              <p>
                HTML provides native elements for images, audio, video, and
                canvas graphics, as well as form controls for user input. Modern
                HTML supports built-in validation attributes and dialog elements
                that previously required JavaScript libraries.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Emails and documents
              </h3>

              <p>
                HTML is also used in HTML email, in documentation generators,
                and as an export format from word processors. HTML is one of the
                most widely shared document formats in the world.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                6. Important HTML Concepts
              </h2>

              <p>
                Learning HTML involves more than memorizing tags. Some essential
                concepts include:
              </p>

              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Document structure:</strong> using{" "}
                  <code>doctype</code>, <code>html</code>, <code>head</code>,
                  and <code>body</code> to define the page skeleton.
                </li>
                <li>
                  <strong>Semantic elements:</strong> choosing{" "}
                  <code>header</code>, <code>nav</code>, <code>main</code>,{" "}
                  <code>article</code>, and <code>section</code> meaningfully.
                </li>
                <li>
                  <strong>Links and navigation:</strong> using <code>a</code>{" "}
                  elements and understanding relative and absolute URLs.
                </li>
                <li>
                  <strong>Forms and inputs:</strong> collecting user data with
                  appropriate input types and labels.
                </li>
                <li>
                  <strong>Media elements:</strong> embedding images, audio, and
                  video with proper alternative text and fallbacks.
                </li>
                <li>
                  <strong>Accessibility:</strong> writing markup that assistive
                  technologies can interpret reliably.
                </li>
                <li>
                  <strong>Metadata:</strong> providing titles, descriptions,
                  viewport settings, and canonical URLs for search engines and
                  browsers.
                </li>
              </ul>

              <p className="mt-4">
                These concepts support both the technical and human aspects of
                building web pages.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                7. Advantages and Limitations
              </h2>

              <h3 className="mb-2 text-xl font-medium">Advantages</h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Universally supported by all browsers.</li>
                <li>Simple to learn and to read.</li>
                <li>Provides native accessibility support when used well.</li>
                <li>Improves SEO with semantic structure and metadata.</li>
                <li>Works with any backend language or framework.</li>
              </ul>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Limitations and challenges
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>
                  Cannot perform programming logic without CSS or JavaScript.
                </li>
                <li>
                  Static by default; dynamic behavior requires other
                  technologies.
                </li>
                <li>
                  Browser quirks can make strict validation and consistency
                  challenging.
                </li>
                <li>
                  Poorly chosen markup can hurt accessibility and maintenance.
                </li>
              </ul>

              <p className="mt-4">
                HTML is often paired with CSS and JavaScript, and increasingly
                with templating languages and frameworks that generate HTML from
                reusable components.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                8. The Future of HTML
              </h2>

              <p>
                HTML continues to evolve as a living standard. Recent additions
                include dialog elements, popover support, declarative web
                components, and improved form controls. These features reduce
                the need for JavaScript in common UI patterns.
              </p>

              <p className="mt-4">
                Web components and custom elements allow developers to define
                reusable, encapsulated UI elements that work across frameworks.
                These capabilities will likely shape how HTML is used in large
                applications.
              </p>

              <p className="mt-4">
                The most useful long-term skill is not simply memorizing tags.
                It is understanding document structure, semantics,
                accessibility, and how markup interacts with styles, scripts,
                and user agents.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                9. Build a Portfolio Website
              </h2>

              <p>
                Follow this portfolio build to see how HTML structure comes
                together in a complete website. Pay attention to how the page
                content is grouped into sections and how headings organize the
                information.
              </p>

              <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-muted">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/4GGDFfJa-48"
                  title="Building a portfolio website"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">10. Conclusion</h2>

              <p>
                HTML began as a modest markup language for sharing scientific
                documents and grew into the structural foundation of the entire
                web. Its evolution reflects the growth of the web itself: from
                static pages to complex, accessible, data-driven applications.
              </p>

              <p className="mt-4">
                For anyone learning web development, HTML is the natural
                starting point. Progress comes from understanding structure and
                semantics, writing clean markup, testing accessibility, and
                learning how each element supports the technologies that build
                on top of it.
              </p>
            </section>
            <SocialActions title="HTML: The Backbone of the Web" />
            <WrittenBy />
            <footer className="border-t border-muted pt-6">
              <p className="text-sm text-foreground/70">
                Keep learning. Keep building. Understand the code you write.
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
