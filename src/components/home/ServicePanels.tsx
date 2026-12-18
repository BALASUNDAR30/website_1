"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { divisions } from "@/content/services";
import { DivisionArt, divisionTheme } from "@/components/DivisionIcon";

/** Three divisions as panels: one expands on hover/focus/tap (desktop); all open on mobile. */
export function ServicePanels() {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-4 lg:h-[31rem] lg:flex-row">
      {divisions.map((d, i) => {
        const t = divisionTheme[d.key];
        const on = i === active;
        return (
          <article
            key={d.slug}
            onMouseEnter={() => setActive(i)}
            onFocusCapture={() => setActive(i)}
            onClick={() => setActive(i)}
            className={`group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-surface transition-[flex,box-shadow,border-color] duration-500 lg:flex-1 ${on ? "border-brand/40 shadow-xl lg:flex-[2.6]" : "border-line"}`}
          >
            <div className={`h-1.5 ${t.bar}`} />
            <DivisionArt k={d.key} className={`pointer-events-none absolute -bottom-6 -right-6 hidden h-56 w-auto transition-opacity duration-500 lg:block ${on ? "opacity-25" : "opacity-10"}`} />
            <div className="relative flex flex-1 flex-col p-7">
              <div className="flex items-center justify-between">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${t.soft} ${t.text}`}>
                  <t.Icon size={24} aria-hidden="true" />
                </span>
                <span className="font-display text-3xl font-extrabold text-line" aria-hidden="true">0{i + 1}</span>
              </div>
              <p className={`mt-5 text-left font-accent text-xs font-bold uppercase tracking-wider ${d.key === "bio" ? "text-sky" : "text-muted"}`}>
                {d.key === "bio" ? "Core expertise" : "With specialist collaborators"}
              </p>
              <h3 className="mt-1 text-xl">{d.title}</h3>
              <div className={`mt-4 flex flex-col transition-[opacity,max-height] duration-500 lg:overflow-hidden ${on ? "flex-1 opacity-100 lg:max-h-[24rem] lg:delay-200" : "lg:pointer-events-none lg:max-h-0 lg:opacity-0"}`}>
                <p className="max-w-md text-left text-muted">{d.cardDescription}</p>
                <ul className="mt-5 flex max-w-lg flex-wrap gap-2">
                  {d.cardServices.map((s) => (
                    <li key={s} className="rounded-full border border-line bg-soft px-3 py-1 font-accent text-xs font-semibold text-muted">{s}</li>
                  ))}
                </ul>
                <Link href={d.href} tabIndex={on ? 0 : -1} className="group/l mt-auto inline-flex items-center gap-2 pt-7 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
                  {d.cardCta}
                  <ArrowRight size={16} className="transition-transform group-hover/l:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
              {!on && <p className="mt-auto hidden pt-6 font-accent text-xs font-semibold uppercase tracking-wider text-muted lg:block">Hover to explore</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
