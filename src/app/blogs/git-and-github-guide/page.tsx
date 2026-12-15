import type { Metadata } from "next";
import Link from "next/link";
import SocialActions from "@/components/social-actions";
import Section from "@/components/section";
import { BlogByline, WrittenBy } from "@/components/blog-author";
import { SITE_URL } from "@/data/site";

const articleUrl =
  SITE_URL.replace(/\/$/, "") + "/blogs/git-and-github-guide/";

export const metadata: Metadata = {
  title: "Git and GitHub: A Practical Beginner's Guide | Yitbarek.K",
  description:
    "Learn how Git tracks project changes and how GitHub supports remote repositories, branches, and collaboration.",
  alternates: { canonical: articleUrl },
  openGraph: {
    type: "article",
    url: articleUrl,
    title: "Git and GitHub: A Practical Beginner's Guide",
    description:
      "A beginner-friendly guide to Git repositories, commits, branches, remotes, and collaborating on GitHub.",
  },
};

export default function GitAndGitHubGuidePage() {
  return (
    <main className="py-16 md:py-24">
      <Section>
        <article className="mx-auto max-w-3xl">
          <Link href="/blogs/" className="text-sm text-blue-600 hover:underline">
            ← Back to blog and writing
          </Link>

          <header className="mt-8 mb-12 border-b border-muted pb-8">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-600">
              Git · GitHub · Developer Tools
            </p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              <span aria-hidden="true">🔀 </span>Git and GitHub: A Practical Beginner&apos;s Guide
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-foreground/70">
              Learn to track changes in your projects with Git, then use GitHub
              to store repositories online and collaborate with other
              developers.
            </p>
            <BlogByline
              date="December 11, 2026"
              dateTime="2026-12-11"
              readTime="9 min read"
            />
          </header>

          <div className="space-y-10 text-base leading-8 text-foreground/85">
            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                1. What Are Git and GitHub?
              </h2>
              <p>
                Git is a version control system. It records changes to files so
                you can review the history, restore earlier versions, and work
                on separate branches. Git runs on your computer and can manage
                a project without an internet connection.
              </p>
              <p className="mt-4">
                GitHub is an online service for hosting Git repositories. It
                adds tools for sharing code and collaborating, including pull
                requests, issue tracking, and code review. Git and GitHub work
                together, but they are separate tools.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                2. Install Git and Set Your Identity
              </h2>
              <p>
                Install Git for your operating system, then open a terminal.
                Git records the name and email configured for each commit:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"git config --global user.name \"Your Name\"\ngit config --global user.email \"you@example.com\""}
              </pre>
              <p className="mt-4">
                These settings label commits; they do not sign you in to
                GitHub. Use an email address that you are comfortable
                associating with your commits, or use a GitHub-provided
                private email address if you prefer.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                3. Create a Repository and Save Changes
              </h2>
              <p>
                A repository, or repo, is a project folder whose changes Git
                tracks. Start a repository in an existing project, check its
                status, stage a file, and make your first commit:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"cd my-project\ngit init\ngit status\ngit add README.md\ngit commit -m \"Add project overview\""}
              </pre>
              <p className="mt-4">
                A commit is a saved checkpoint with a message. Git&apos;s
                working tree contains your current edits; staging selects
                which edits go into the next commit. Review <code>git status</code>{" "}
                before committing to see what is staged and what remains
                untracked or modified.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                4. Review and Compare Changes
              </h2>
              <p>
                Before staging work, inspect what changed. These commands help
                you review the current state and recent history:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"git status\ngit diff\ngit diff --staged\ngit log --oneline"}
              </pre>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  <code>git status</code> summarizes tracked, modified, and
                  untracked files.
                </li>
                <li>
                  <code>git diff</code> shows unstaged changes;
                  <code> git diff --staged</code> shows what is ready to
                  commit.
                </li>
                <li>
                  <code>git log</code> displays commits already recorded in the
                  repository.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                5. Use Branches to Work on Features
              </h2>
              <p>
                A branch is a separate line of work in the same repository.
                Branches let you make changes without immediately changing the
                main branch:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"git switch -c add-contact-section\n# make and commit your changes\ngit switch main\ngit merge add-contact-section"}
              </pre>
              <p className="mt-4">
                After checking out the target branch, <code>git merge</code>{" "}
                combines the branch&apos;s changes into it. If Git cannot
                combine edits automatically, it marks a merge conflict for you
                to resolve before completing the merge.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                6. Connect a Local Repository to GitHub
              </h2>
              <p>
                A remote is a named link to another copy of a repository. After
                creating an empty repository on GitHub, connect it to your
                local project and push the main branch:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"git remote add origin https://github.com/username/my-project.git\ngit branch -M main\ngit push -u origin main"}
              </pre>
              <p className="mt-4">
                The remote is commonly named <code>origin</code>. The first
                push publishes the branch and sets an upstream, so later pushes
                can usually use <code>git push</code>. GitHub may ask you to
                authenticate using a browser, SSH key, or credential manager.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                7. Clone, Pull, and Push
              </h2>
              <p>
                To get a copy of an existing GitHub project, clone it. To
                update your local branch with remote changes, pull; to publish
                your commits, push:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"git clone https://github.com/username/my-project.git\ncd my-project\ngit pull\ngit push"}
              </pre>
              <p className="mt-4">
                Pulling can create a merge commit or rebase your local commits,
                depending on your Git configuration. If you are collaborating,
                check your branch and working tree before pulling, and read any
                conflict messages carefully.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                8. Collaborate with Pull Requests
              </h2>
              <p>
                A common team workflow is to create a branch, commit a focused
                set of changes, push that branch to GitHub, and open a pull
                request. A pull request gives collaborators a place to discuss
                the changes, review code, and run checks before merging.
              </p>
              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>Create a branch for one task or feature.</li>
                <li>Commit clear, related changes.</li>
                <li>Push the branch to the shared GitHub repository.</li>
                <li>Open a pull request and explain what changed.</li>
                <li>Address feedback, then merge when the team is ready.</li>
              </ol>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">
                9. Ignore Generated and Private Files
              </h2>
              <p>
                A <code>.gitignore</code> file lists files Git should leave
                untracked. This is useful for generated output, dependencies,
                local settings, and secrets that should not be committed. For a
                typical web project, it might include:
              </p>
              <pre className="mt-4 overflow-x-auto rounded-xl bg-muted p-4 text-sm leading-6">
                {"node_modules/\n.next/\nout/\n.env\n.env.local"}
              </pre>
              <p className="mt-4">
                Ignore patterns depend on the project. Never commit passwords,
                API keys, or private credentials. If a secret has already been
                committed, deleting it in a later commit does not remove it
                from the repository history; rotate the exposed credential.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-semibold">10. Conclusion</h2>
              <p>
                Git helps you track and organize changes; GitHub makes it easier
                to host repositories and work with others. You can start with a
                few habits: check the status, review diffs, commit focused
                changes, and use branches for work you want to keep separate.
              </p>
              <p className="mt-4">
                With regular practice, the basic workflow becomes familiar and
                gives you a reliable record of how your projects change over
                time.
              </p>
            </section>

            <SocialActions title="Git and GitHub: A Practical Beginner's Guide" />
            <WrittenBy />

            <footer className="border-t border-muted pt-6">
              <p className="text-sm text-foreground/70">
                Track your work. Review changes. Collaborate with care.
              </p>
              <Link
                href="/blogs/"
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
