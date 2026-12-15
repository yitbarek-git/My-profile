"use client";

import { Menu, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import { useSound } from "./hooks/use-sound";
import MobileMenu from "./mobile-menu";
import RollingLink from "./rolling-link";

const links = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "📩 Contact" },
  { href: "/gear", label: "My Gear" },
  { href: "/blogs", label: "Blog & Writing" },
];

function ToggleButton({
  className,
  onClick,
  ariaLabel,
  children,
}: {
  className?: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  const { play } = useSound();
  return (
    <button
      aria-label={ariaLabel}
      className={`${className} min-h-11 min-w-11 rounded p-2 transition-colors hover:bg-primary/15 hover:text-primary md:min-h-8 md:min-w-8`}
      onMouseEnter={() => play("hover")}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function SoundToggleButton() {
  const { muted, setMuted, play } = useSound();

  function toggleSound() {
    play("click");
    setMuted(!muted);
  }

  return (
    <ToggleButton
      onClick={toggleSound}
      ariaLabel={muted ? "Turn sound on" : "Turn sound off"}
    >
      {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
    </ToggleButton>
  );
}

function ThemeToggleButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const { play } = useSound();

  if (!isMounted) {
    return null;
  }

  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    play("click");
    const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
    const documentWithTransition = document as Document & {
      startViewTransition?: (update: () => void) => unknown;
    };
    const { clientX, clientY } = event;
    const radius = Math.hypot(
      Math.max(clientX, window.innerWidth - clientX),
      Math.max(clientY, window.innerHeight - clientY),
    );

    document.documentElement.style.setProperty("--theme-x", `${clientX}px`);
    document.documentElement.style.setProperty("--theme-y", `${clientY}px`);
    document.documentElement.style.setProperty("--theme-radius", `${radius}px`);

    const isTouchDevice = window.matchMedia(
      "(hover: none) and (pointer: coarse)",
    ).matches;

    if (documentWithTransition.startViewTransition && !isTouchDevice) {
      documentWithTransition.startViewTransition(() => setTheme(nextTheme));
    } else {
      setTheme(nextTheme);
    }
  }

  return (
    <ToggleButton
      onClick={toggleTheme}
      ariaLabel={resolvedTheme === "dark" ? "Use light mode" : "Use dark mode"}
    >
      {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </ToggleButton>
  );
}

function MenuButton({ onClick }: { onClick: () => void }) {
  const { play } = useSound();
  return (
    <ToggleButton
      className="block md:hidden"
      onClick={() => {
        play("open");
        onClick();
      }}
      ariaLabel="Open menu"
    >
      <Menu size={16} />
    </ToggleButton>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav
        className="container w-[calc(100%-2rem)] max-w-none sticky font-mono top-2 z-999 flex items-center justify-between rounded border border-foreground/15 bg-background/90 px-4 py-3 backdrop-blur"
      >
        <RollingLink className="font-bold tracking-tight" href="/">
        Yitbarek.K
        </RollingLink>

        <div className="hidden flex-1 items-center justify-center gap-3 text-sm md:flex md:gap-4 lg:gap-5">
          {links.map((link) => (
            <RollingLink href={link.href} key={link.href}>
              {link.label}
            </RollingLink>
          ))}
        </div>

        <div className="flex items-center gap-1 border-l border-foreground/15 pl-3">
          <MenuButton onClick={() => setMenuOpen(true)} />
          <ThemeToggleButton />
          <SoundToggleButton />
        </div>
      </nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={links}
      />
    </>
  );
}
