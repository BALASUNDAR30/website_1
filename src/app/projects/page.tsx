import Link from "next/link";
import { ArrowRight, Hourglass } from "lucide-react";
import { FinalCta, PageHero, Pill, Section } from "@/components/ui";
import { ProjectArt } from "@/components/art";
import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

export const metadata = {
  ...pageMeta(
  "Projects & Portfolio",
  "My project portfolio is being prepared. Projects will be published here once they are ready to share.",
  "/projects",
),
  ...(projects.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

export default function Projects() {
  return (
    <>
      <PageHero
        variant="scatter"
        eyebrow="Projects & portfolio"
        title="Research, Development and Practical Innovation."
        text="My project portfolio is being prepared. Completed projects will be published here as soon as they are ready to share."
      />
      {projects.length === 0 && (
        <Section>
          <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-soft p-8 text-center sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-sky">
              <Hourglass size={26} aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-2xl sm:text-3xl">Projects awaiting.</h2>
            <p className="mt-4 text-lg text-muted">
              I am just getting started and my first projects are on the way. I would rather publish nothing than
              show work that isn&apos;t ready. Have a project in mind? Be one of the first.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="group inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark">
                Start a project <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link href="/services" className="inline-flex items-center rounded-lg border border-ink/20 px-6 py-3 font-accent text-sm font-semibold hover:border-brand hover:text-sky">
                Explore services
              </Link>
            </div>
          </div>
        </Section>
      )}
      {projects.length > 0 && <Section>
        <div className="space-y-10">
          {projects.map((p) => (
            <article key={p.slug} className="grid overflow-hidden rounded-2xl border border-line md:grid-cols-[0.8fr_1.2fr]">
              <div className="border-b border-line md:border-b-0 md:border-r">
                <ProjectArt kind={p.art} className="h-full w-full" title={`Illustrative schematic for ${p.title}`} />
                <p className="bg-soft px-4 py-2 text-xs text-muted">Illustrative schematic, not project data.</p>
              </div>
              <div className="p-7 sm:p-9">
                <ul className="mb-3 flex flex-wrap gap-2">{p.category.map((c) => <li key={c}><Pill tone="teal">{c}</Pill></li>)}</ul>
                <h2 className="text-2xl">{p.title}</h2>
                <p className="mt-3 text-muted">{p.overview}</p>
                <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  <div><dt className="font-bold">Technical approach</dt><dd className="mt-1 text-muted">{p.areas.join(" · ")}</dd></div>
                  <div><dt className="font-bold">Tools and technologies</dt><dd className="mt-1 text-muted">{p.tools}</dd></div>
                  <div className="sm:col-span-2"><dt className="font-bold">My contribution ({p.contributionType.toLowerCase()})</dt><dd className="mt-1 text-muted">{p.contribution}</dd></div>
                </dl>
                <Link href={`/projects/${p.slug}`} className="group mt-6 inline-flex items-center gap-2 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
                  View project details <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>}
      <FinalCta />
    </>
  );
}
