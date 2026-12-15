import type { Metadata } from "next";
import SocialActions from "@/components/social-actions";
import Link from "next/link";
import Section from "@/components/section";
import { SITE_URL } from "@/data/site";
import { BlogByline, WrittenBy } from "@/components/blog-author";

const articleUrl = `${SITE_URL.replace(/\/$/, "")}/blogs/css-history-and-modern-use/`;

export const metadata: Metadata = {
  title: "CSS: Styling the Modern Web",
  description:
    "Explore CSS's history, evolution, key features, and modern role in web design and layout.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    url: articleUrl,
    title: "CSS: Styling the Modern Web",
    description:
      "Explore CSS's history, evolution, key features, and modern role in web design and layout.",
  },
};

export default function CSSHistoryPage() {
  return (
    <main className="py-16 md:py-24">
      <Section>
        <article className="mx-auto max-w-3xl">
          <Link href="/blogs" className="text-sm text-blue-600 hover:underline">
            ← Back to writing
          </Link>

          <header className="mt-8 mb-12 border-b border-muted pb-8">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-600">
              CSS · Technology
            </p>

            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span aria-hidden="true">🎨 </span>CSS: Styling the Modern Web
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-foreground/70">
              How a stylesheet language for separating content and presentation
              became a powerful system for layout, motion, and design.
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
                1. Introduction: What Is CSS?
              </h2>

              <p>
                CSS, short for Cascading Style Sheets, is the language used to
                describe how HTML content should be presented. It controls
                colors, typography, spacing, layout, responsive behavior, and
                animation.
              </p>

              <p className="mt-4">
                CSS separates structure from presentation. HTML defines what
                content is, and CSS defines how it should look. This separation
                makes it possible to restyle an entire website by editing a
                single stylesheet instead of editing markup on every page.
              </p>

              <p className="mt-4">
                Modern CSS is much more than decoration. It includes a layout
                system with flexbox and grid, support for custom properties,
                animation, transitions, media queries, container queries, and
                responsive design features that shape how web pages appear on
                screens of every size.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                2. The History of CSS
              </h2>

              <h3 className="mb-2 text-xl font-medium">
                The beginning: 1994–1996
              </h3>

              <p>
                In the early web, styling was limited to HTML attributes such as
                font, color, and center. As pages grew more complex, developers
                needed a dedicated way to control presentation. In 1994, Håkon
                Wium Lie proposed the idea of cascading style sheets.
              </p>

              <p className="mt-4">
                CSS1 was published by the W3C in 1996. It introduced basic
                selectors, fonts, colors, and text properties. Its guiding idea
                was separation of concerns between content and presentation.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                CSS2 and browser quirks
              </h3>

              <p>
                CSS2, published in 1998, added media types, positioning,
                z-index, and more advanced layout controls. However, browser
                inconsistencies made CSS difficult to use reliably in production
                for many years. Developers relied on hacks and shims to achieve
                consistent results.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                CSS3 and modular standards
              </h3>

              <p>
                CSS3 shifted the language from a single specification to a
                collection of modules. Modules such as selectors, backgrounds,
                borders, colors, transitions, animations, and media queries
                could evolve independently. This modular approach accelerated
                progress and allowed new features to ship without waiting for
                one large revision.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Modern CSS: layouts, variables, and beyond
              </h3>

              <p>
                Flexbox and grid transformed layout design, replacing float
                hacks and table layouts. Custom properties introduced variables
                to CSS. Container queries, logical properties, nesting,{" "}
                <code>:has()</code>, and improved color functions such as{" "}
                <code>oklch()</code> and <code>color-mix()</code> continue to
                expand what CSS can do without JavaScript.
              </p>

              <p className="mt-4">
                CSS remains a living standard under the CSS Working Group, and
                features are frequently added based on real-world needs and
                interoperable implementation.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">3. How CSS Works</h2>

              <p>
                CSS uses rules that target elements via selectors and apply
                properties and values. A browser parses stylesheets, matches
                selectors against the DOM, and computes the final style for each
                element according to the cascade, specificity, and inheritance.
              </p>

              <pre className="overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {`/* Type selector */
.card {
  padding: 1.5rem;
  border-radius: 0.75rem;
  background: var(--surface);
}

/* Class selector combined with a pseudo-class */
.card:hover {
  transform: translateY(-2px);
  transition: transform 0.2s ease;
}`}
              </pre>

              <p>
                The cascade determines which rule wins when several rules target
                the same property. Specificity ranks selectors by importance,
                and inheritance passes certain properties from parent to child.
                The box model describes how content, padding, border, and margin
                combine to define an element&apos;s space.
              </p>

              <p className="mt-4">
                Layout is handled primarily through normal flow, flexbox, and
                grid. Responsive design uses media queries and fluid units such
                as percentages, <code>rem</code>, and <code>fr</code> to adapt
                layouts to different viewports.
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
                    links, and forms.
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
                CSS bridges the structural content of HTML and the interactive
                behavior of JavaScript, defining how the page is visually
                experienced.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                5. Modern Uses of CSS
              </h2>

              <h3 className="mb-2 text-xl font-medium">
                Responsive web design
              </h3>

              <p>
                Media queries, container queries, and fluid sizing allow a
                single page to adapt to phones, tablets, laptops, and large
                displays. Layouts reflow, type scales adjust, and navigation can
                change from a list to a menu without JavaScript.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Design systems and design tokens
              </h3>

              <p>
                Custom properties make it practical to build design systems with
                centralized tokens for color, spacing, radius, typography, and
                motion. Tokens can be themed dynamically and shared across
                frameworks.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Layout composition
              </h3>

              <p>
                Flexbox and grid power dashboards, galleries, sidebars, cards,
                and complex page layouts. Grid subgrid and container queries
                improve how components respond to their own containers rather
                than only the viewport.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Motion and transitions
              </h3>

              <p>
                Transitions, keyframe animations, and scroll-driven animations
                allow CSS to express motion and interaction feedback. When
                combined with CSS variables, animation systems can be simple,
                accessible, and performant.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Theming and dark mode
              </h3>

              <p>
                The <code>prefers-color-scheme</code> media query and custom
                properties make dark mode and theming straightforward. CSS also
                includes logical properties that adapt to writing direction and
                international layouts.
              </p>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                CSS in JavaScript frameworks and tooling
              </h3>

              <p>
                CSS Modules, Tailwind, styled-components, and utility-first
                frameworks provide different approaches to authoring styles.
                Modern bundlers and tooling can process CSS, purge unused rules,
                and optimize output for production.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                6. Important CSS Concepts
              </h2>

              <p>
                Learning modern CSS involves more than memorizing properties.
                Some essential concepts include:
              </p>

              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Selectors and specificity:</strong> targeting elements
                  and understanding rule precedence.
                </li>
                <li>
                  <strong>Box model:</strong> controlling content, padding,
                  border, and margin with <code>box-sizing</code>.
                </li>
                <li>
                  <strong>Flexbox and grid:</strong> building reliable layout
                  systems for diverse content.
                </li>
                <li>
                  <strong>Custom properties:</strong> defining reusable,
                  themable values for colors, spacing, and typography.
                </li>
                <li>
                  <strong>Responsive design:</strong> using media queries,
                  container queries, and fluid units.
                </li>
                <li>
                  <strong>Cascade layers and nesting:</strong> organizing styles
                  with <code>@layer</code> and native nesting.
                </li>
                <li>
                  <strong>Accessibility and motion:</strong> respecting{" "}
                  <code>prefers-reduced-motion</code> and maintaining contrast
                  and focus visibility.
                </li>
              </ul>

              <p className="mt-4">
                These concepts are the foundation for building interfaces that
                are attractive, maintainable, and accessible.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                7. Advantages and Limitations
              </h2>

              <h3 className="mb-2 text-xl font-medium">Advantages</h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>Separates structure and presentation cleanly.</li>
                <li>Enables responsive layouts without JavaScript.</li>
                <li>Supports theming through custom properties.</li>
                <li>Improves performance with declarative animations.</li>
                <li>Universally supported by modern browsers.</li>
              </ul>

              <h3 className="mt-6 mb-2 text-xl font-medium">
                Limitations and challenges
              </h3>

              <ul className="list-disc space-y-2 pl-6">
                <li>
                  The cascade can become difficult to reason about at large
                  scale.
                </li>
                <li>
                  Different authoring approaches (utility, modules, component)
                  have tradeoffs.
                </li>
                <li>
                  Some advanced features require careful fallback strategies.
                </li>
                <li>
                  Design and browser support decisions must consider
                  accessibility and performance.
                </li>
              </ul>

              <p className="mt-4">
                Careful structure, naming, and adoption of tools such as CSS
                layers and design tokens help address many of these challenges.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                8. The Future of CSS
              </h2>

              <p>
                CSS continues to evolve rapidly. Recent features such as
                container queries, <code>:has()</code>, nesting, view
                transitions, scroll-driven animations, and advanced color
                functions are changing how interfaces are built. CSS is
                increasingly capable of handling behaviors that once required
                JavaScript.
              </p>

              <p className="mt-4">
                Future work includes more powerful conditional rules,
                improvements to accessibility-related styling, further advances
                in layout, and stronger integration with component-driven
                architectures. Standardization is collaborative and driven by
                real-world interoperability.
              </p>

              <p className="mt-4">
                The most useful long-term skill is not simply memorizing
                properties. It is understanding the cascade, specificity,
                layout, typography, motion, and accessibility principles that
                make style systems reliable and expressive.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                9. Build an E-commerce Website
              </h2>

              <p>
                This e-commerce build is a practical example of styling a
                multi-page website. Notice how layout, spacing, typography, and
                responsive rules shape the storefront experience.
              </p>

              <div className="mt-6 aspect-video overflow-hidden rounded-xl border border-muted">
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/OJylccx7m-w"
                  title="Building an e-commerce website"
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
                CSS began as a way to separate presentation from HTML content.
                It developed into a powerful styling and layout system
                supporting responsive design, theming, motion, and accessible
                interfaces across modern web applications.
              </p>

              <p className="mt-4">
                For anyone learning web development, CSS is the counterpart to
                HTML. Progress comes from understanding the cascade, practicing
                layout with flexbox and grid, writing responsive styles, testing
                accessibility, and learning how each feature fits into a
                maintainable design system.
              </p>
            </section>
            <SocialActions title="CSS: Styling the Modern Web" />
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
