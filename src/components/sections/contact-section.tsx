import { AtSign, GitBranch, Link2, Play, Music2 } from "lucide-react";
import { EMAIL, GITHUB_PROFILE, LINKED_IN_PROFILE } from "@/data/social-links";
import RollingLink from "../rolling-link";
import Section from "../section";

const CONTACT_LINKS = [
  {
    href: `mailto:${EMAIL}`,
    label: EMAIL,
    icon: AtSign,
  },
  {
    href: GITHUB_PROFILE,
    label: "GitHub",
    icon: GitBranch,
  },
  {
    href: LINKED_IN_PROFILE,
    label: "LinkedIn",
    icon: Link2,
  },
  {
    href: "https://www.youtube.com/@aplusacademy1",
    label: "YouTube · Aplus Academy (education)",
    icon: Play,
  },
  {
    href: "https://www.youtube.com/@yitbarekk",
    label: "YouTube · Personal channel",
    icon: Play,
  },
  {
    href: "https://www.tiktok.com/@yitbarekk21",
    label: "TikTok",
    icon: Music2,
  },
];

export default function ContactSection({ id }: { id?: string }) {
  return (
    <Section id={id} sectionNumber={4} sectionTitle="📩 Contact">
      <p className="mb-6 max-w-xl text-xl font-mono sm:text-2xl">
        Have a development project or collaboration in mind? I&apos;d be glad
        to hear about it.
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CONTACT_LINKS.map(({ href, label, icon: Icon }) => (
          <div
            key={href}
            className="flex min-w-0 items-center gap-3 rounded-md border border-foreground/15 px-4 py-3 transition-colors hover:border-primary/50 hover:bg-primary/5"
          >
            <Icon className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <RollingLink
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="min-w-0 break-words font-mono text-sm font-semibold leading-snug text-primary focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base"
            >
              {label}
            </RollingLink>
          </div>
        ))}
      </div>
    </Section>
  );
}
