"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, UserRound, X } from "lucide-react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const subRef = useRef<HTMLDivElement>(null);

  // close menus on navigation (state adjusted during render, per React guidance)
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setSub(false);
  }

  // Escape closes menus; lock scroll when mobile menu is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSub(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (subRef.current && !subRef.current.contains(e.target as Node)) setSub(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[75rem] items-center justify-between gap-3 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center xl:flex">
          {nav.map((item) =>
            item.children ? (
              <div key={item.href} className="relative" ref={subRef}>
                <button
                  type="button"
                  aria-expanded={sub}
                  aria-haspopup="true"
                  onClick={() => setSub((s) => !s)}
                  className={`flex items-center gap-1 rounded-md px-2 py-2 font-accent text-sm font-semibold transition-colors hover:text-sky ${active(item.href) ? "text-sky" : "text-ink"}`}
                >
                  {item.label}
                  <ChevronDown size={14} className={`transition-transform ${sub ? "rotate-180" : ""}`} aria-hidden="true" />
                </button>
                {sub && (
                  <div className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-line bg-surface p-2 shadow-xl">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink hover:bg-soft hover:text-sky">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active(item.href) ? "page" : undefined}
                className={`rounded-md px-2 py-2 font-accent text-sm font-semibold transition-colors hover:text-sky ${active(item.href) ? "text-sky" : "text-ink"}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/login" aria-label="Login" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-line px-3 py-2.5 font-accent text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-sky sm:px-3.5">
            <UserRound size={17} aria-hidden="true" /> <span className="hidden sm:inline">Login</span>
          </Link>
          <Link
            href="/contact"
            className="hidden whitespace-nowrap rounded-lg bg-brand px-4 py-2.5 font-accent text-sm font-semibold text-white transition-colors hover:bg-brand-dark sm:inline-block"
          >
            Start a Project
          </Link>
          <button
            type="button"
            className="rounded-md p-2 text-ink xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-surface xl:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-6">
            <ul className="space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={`block rounded-lg px-3 py-3 font-display text-lg font-bold ${active(item.href) ? "bg-soft text-sky" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-2 ml-4 border-l border-line pl-3">
                      {item.children.slice(1).map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-lg px-3 py-2 text-[0.95rem] text-muted hover:text-sky">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link href="/login" className="mt-4 block rounded-lg border border-line px-5 py-3.5 text-center font-accent font-semibold text-ink">
              Login / My courses
            </Link>
            <Link href="/contact" className="mt-3 block rounded-lg bg-brand px-5 py-3.5 text-center font-accent font-semibold text-white">
              Start a Project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
