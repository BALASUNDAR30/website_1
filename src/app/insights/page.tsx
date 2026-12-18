import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { InsightsList } from "@/components/InsightsList";
import { articles } from "@/content/articles";
import { pageMeta } from "@/lib/meta";

export const metadata = {
  ...pageMeta(
    "Insights & Resources",
    "Articles on bioinformatics, NGS and omics, AI and machine learning, automation, web development, databases and data analytics.",
    "/insights",
  ),
  ...(articles.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function Insights() {
  return (
    <>
      <PageHero variant="stream" eyebrow="Insights & resources" title="Knowledge. Research. Innovation." />
      <Section>
        {articles.length > 0 ? (
          <InsightsList />
        ) : (
          <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-soft p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-sky"><PenLine size={26} aria-hidden="true" /></div>
            <h2 className="mt-5 text-2xl sm:text-3xl">Articles are on the way.</h2>
            <p className="mt-4 text-lg text-muted">I am writing practical guides on bioinformatics, data and automation. In the meantime, the free basic lessons in Courses are a good place to start.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/courses" className="group inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark">Browse courses <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
            </div>
          </div>
        )}
      </Section>
      <FinalCta />
    </>
  );
}
