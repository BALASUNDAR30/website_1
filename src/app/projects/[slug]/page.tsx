import { HeroBackground } from "@/components/HeroBackground";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Button, CheckList, FinalCta, Placeholder, Pill, Section, Container } from "@/components/ui";
import { ProjectArt } from "@/components/art";
import { getProject, projects } from "@/content/projects";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? pageMeta(p.title, p.seoDescription, `/projects/${p.slug}`) : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-line bg-soft">
        <HeroBackground variant="scatter" />
        <Container className="relative py-14 sm:py-20">
          <Link href="/projects" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-sky hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </Link>
          <ul className="mb-4 flex flex-wrap gap-2">{p.category.map((c) => <li key={c}><Pill tone="teal">{c}</Pill></li>)}</ul>
          <h1 className="max-w-4xl text-4xl sm:text-5xl">{p.title}</h1>
          <p className="mt-5 max-w-3xl text-lg text-muted">{p.overview}</p>
        </Container>
      </header>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-10">
            <div>
              <h2 className="mb-3 text-2xl">Technical approach</h2>
              <p className="text-lg text-muted">{p.approach}</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl">Focus areas</h2>
              <CheckList items={p.areas} />
            </div>
            <div>
              <h2 className="mb-3 text-2xl">My contribution</h2>
              <p className="mb-3"><Pill>{p.contributionType}</Pill></p>
              <p className="text-lg text-muted">{p.contribution}</p>
              <p className="mt-3 text-sm text-muted">{p.context}</p>
            </div>
            <div>
              <h2 className="mb-3 text-2xl">Tools and technologies</h2>
              <p className="text-muted">{p.tools}</p>
            </div>
            <Placeholder>Results, publications and outputs are not stated here. Add them only once verified.</Placeholder>
          </div>
          <div>
            <div className="overflow-hidden rounded-2xl border border-line">
              <ProjectArt kind={p.art} className="w-full" title={`Illustrative schematic for ${p.title}`} />
              <p className="bg-soft px-4 py-2 text-xs text-muted">Illustrative schematic, not project data.</p>
            </div>
            <div className="mt-6"><Button href="/contact" arrow>Discuss a similar project</Button></div>
          </div>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
