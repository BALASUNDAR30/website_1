import { PageHero, Section } from "@/components/ui";

export type LegalSection = { h: string; p: string[] };

export function LegalPage({ eyebrow, title, updated, sections }: { eyebrow: string; title: string; updated: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero variant="waves" eyebrow={eyebrow} title={title} text={`Last updated: ${updated}`} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            This page is a plain-language draft written for the site owner. Have it reviewed against the laws that apply to you
            before relying on it.
          </p>
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="mb-3 text-2xl">{s.h}</h2>
              <div className="space-y-3 text-lg text-ink/85">{s.p.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}</div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
