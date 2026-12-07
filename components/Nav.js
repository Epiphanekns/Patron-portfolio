"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/projets", label: "Projets" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-ink/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-mono text-sm text-chalk focus-ring">
          <span className="text-mint">~/</span>Epiphane_Dev
        </Link>

        <nav className="hidden gap-8 font-mono text-sm sm:flex">
          {LINKS.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`transition-colors focus-ring ${
                  isActive ? "text-amber" : "text-fog hover:text-chalk"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded border border-amber/40 px-3 py-1.5 font-mono text-xs text-amber transition-colors hover:bg-amber/10 sm:inline-block focus-ring"
        >
          me contacter
        </Link>

        <button
          className="text-fog sm:hidden focus-ring"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Ouvrir le menu"
        >
          <span className="font-mono text-sm">{open ? "[x]" : "[menu]"}</span>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-6 pb-4 font-mono text-sm sm:hidden">
          {LINKS.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`py-2 focus-ring ${isActive ? "text-amber" : "text-fog"}`}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
