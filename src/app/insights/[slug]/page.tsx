import { HeroBackground } from "@/components/HeroBackground";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Container, FinalCta, Pill, Placeholder } from "@/components/ui";
import { ArticleArt } from "@/components/art";
import { articles, getArticle } from "@/content/articles";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMeta(a.title, a.excerpt, `/insights/${a.slug}`, a.status === "draft") : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const index = articles.indexOf(a);
  const related = articles.filter((r) => r.slug !== a.slug && r.category === a.category).concat(articles.filter((r) => r.slug !== a.slug && r.category !== a.category)).slice(0, 3);
  const url = encodeURIComponent(`${site.url}/insights/${a.slug}`);
  const title = encodeURIComponent(a.title);
  const share = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${url}&text=${title}` },
    { label: "Email", href: `mailto:?subject=${title}&body=${url}` },
  ];
  const ld = a.status === "published" && a.date ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    author: { "@type": "Person", name: a.author },
    datePublished: a.date,
  } : null;

  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <article>
        <header className="relative isolate overflow-hidden border-b border-line bg-soft">
        <HeroBackground variant="stream" />
          <Container className="relative max-w-3xl py-14 sm:py-20">
            <Link href="/insights" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-sky hover:underline">
              <ArrowLeft size={16} aria-hidden="true" /> All insights
            </Link>
            <div className="mb-4 flex flex-wrap gap-2">
              <Pill tone="teal">{a.category}</Pill>
              {a.status === "draft" && <Pill tone="amber">Draft</Pill>}
            </div>
            <h1 className="text-3xl sm:text-4xl">{a.title}</h1>
            <p className="mt-4 text-sm text-muted">
              By {a.author} · {a.date ? <time dateTime={a.date}>{new Date(a.date).toLocaleDateString("en-GB", { dateStyle: "long" })}</time> : "Publication date to be set"}
            </p>
          </Container>
        </header>
        <Container className="max-w-3xl py-12">
          <ArticleArt index={index} className="mb-10 h-56 rounded-2xl border border-line" />
          {a.status === "draft" && <div className="mb-8"><Placeholder>This article is a draft placeholder and is hidden from search engines.</Placeholder></div>}
          <div className="space-y-5 text-lg text-ink/85">{a.body.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <span className="font-accent text-sm font-semibold">Share:</span>
            {share.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-1.5 text-sm font-medium hover:border-brand hover:text-sky">{s.label}</a>
            ))}
          </div>
        </Container>
      </article>
      <section className="bg-soft py-14">
        <Container>
          <h2 className="mb-6 text-2xl">Related articles</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/insights/${r.slug}`} className="rounded-2xl border border-line bg-surface p-6 hover:shadow-lg">
                <p className="eyebrow mb-2">{r.category}</p>
                <h3 className="text-base">{r.title}</h3>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <FinalCta />
    </>
  );
}
