import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Button, CheckList, FinalCta, PageHero, Pill, Section, SectionHeading } from "@/components/ui";
import { DivisionArt, divisionTheme } from "@/components/DivisionIcon";
import { NetworkArt } from "@/components/art";
import { divisions, getDivision } from "@/content/services";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return divisions.map((d) => ({ slug: d.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDivision((await params).slug);
  if (!d) return {};
  return pageMeta(d.seoTitle, d.seoDescription, d.href);
}

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDivision((await params).slug);
  if (!d) notFound();
  const t = divisionTheme[d.key];
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: d.title,
    description: d.seoDescription,
    serviceType: d.title,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <PageHero variant={({ bio: "sequence", ai: "neural", web: "bars" } as const)[d.key as "bio"|"ai"|"web"]} eyebrow={d.title} title={d.headline} text={d.intro}>
        <Button href="/contact" arrow>{d.pageCta}</Button>
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {d.groups.map((g, i) => (
            <div key={g.title} className={`rounded-2xl border border-line p-7 ${d.groups.length % 2 === 1 && i === d.groups.length - 1 ? "md:col-span-2" : ""}`}>
              <div className="mb-4 flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-lg font-display text-sm font-extrabold ${t.soft} ${t.text}`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <h2 className="text-xl">{g.title}</h2>
              </div>
              {g.note && <p className="mb-4 text-muted">{g.note}</p>}
              <CheckList items={g.items} columns={d.groups.length % 2 === 1 && i === d.groups.length - 1} />
            </div>
          ))}
        </div>
      </Section>

      {d.key === "ai" && (
        <Section tone="soft">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="International collaboration" title="Specialist collaboration, international outlook" />
              <p className="-mt-6 text-lg text-muted">
                This work is delivered with specialist collaborators, and I am open to international clients in any
                industry or region. No client relationships or partnerships are claimed here; I am simply open to
                conversations with any organization exploring AI and automation.
              </p>
            </div>
            <NetworkArt className="w-full rounded-2xl border border-line bg-surface p-4" />
          </div>
        </Section>
      )}

      <Section tone={d.key === "ai" ? "white" : "soft"}>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-2xl">Who I work with</h2>
            <ul className="flex flex-wrap gap-2">
              {d.audience.map((a) => <li key={a}><Pill>{a}</Pill></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-2xl">Typical applications</h2>
            <CheckList items={d.applications} />
          </div>
        </div>
        <DivisionArt k={d.key} className="mx-auto mt-12 hidden h-44 w-auto opacity-70 lg:block" />
      </Section>

      <FinalCta title="Ready to talk it through?" label={d.pageCta} />
    </>
  );
}
