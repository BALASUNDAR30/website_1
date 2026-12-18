"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ArticleArt } from "./art";
import { Pill } from "./ui";
import { articles, categories } from "@/content/articles";

export function InsightsList() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!s || `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(s)),
    );
  }, [q, cat]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4">
        <label className="relative block max-w-md">
          <span className="sr-only">Search articles</span>
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-lg border border-line bg-surface py-3 pl-10 pr-4 outline-none focus:border-brand"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-1.5 font-accent text-sm font-semibold transition-colors ${cat === c ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink hover:border-brand"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{list.length} articles shown</p>
      {list.length === 0 ? (
        <p className="rounded-xl border border-line p-8 text-center text-muted">No articles match your search.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-surface transition-shadow hover:shadow-lg">
              <ArticleArt index={articles.indexOf(a)} className="h-40 border-b border-line" />
              <div className="p-6">
                <div className="mb-3 flex flex-wrap gap-2">
                  <Pill tone="teal">{a.category}</Pill>
                  {a.status === "draft" && <Pill tone="amber">Draft</Pill>}
                </div>
                <h2 className="text-lg group-hover:text-sky">{a.title}</h2>
                <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
