import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Lock } from "lucide-react";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { courses, getCourse } from "@/content/courses";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }) {
  const c = getCourse((await params).course);
  return c ? pageMeta(c.title, c.summary, `/courses/${c.slug}`) : {};
}

const accessHref = (title: string, level: string) =>
  `/contact?service=${encodeURIComponent("Course access request")}&course=${encodeURIComponent(`${title} (${level})`)}`;

export default async function CoursePage({ params }: { params: Promise<{ course: string }> }) {
  const c = getCourse((await params).course);
  if (!c) notFound();
  return (
    <>
      <PageHero variant="sequence" eyebrow="Course" title={c.title} text={c.summary} />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="mb-1 flex items-center gap-2 text-2xl"><BookOpen size={22} className="text-sky" aria-hidden="true" /> Basic <span className="rounded-full bg-teal/15 px-3 py-0.5 font-accent text-xs font-bold text-teal-ink">Free</span></h2>
            <p className="mb-5 text-muted">For: {c.audience}</p>
            {c.basic.length > 0 ? (
              <ol className="space-y-3">
                {c.basic.map((l, i) => (
                  <li key={l.slug}>
                    <Link href={`/courses/${c.slug}/${l.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:shadow-md">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 font-display font-bold text-sky">{i + 1}</span>
                      <span className="flex-1">
                        <span className="block font-display font-bold">{l.title}</span>
                        <span className="block text-left text-sm text-muted">{l.summary}</span>
                      </span>
                      <span className="hidden items-center gap-1 text-xs text-muted sm:inline-flex"><Clock size={14} aria-hidden="true" /> {l.minutes} min</span>
                      <ArrowRight size={16} className="text-sky transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="rounded-2xl border border-dashed border-line bg-soft p-6 text-muted">The basic lessons for this course are being prepared. Request access below to be told when they are ready.</div>
            )}
          </div>

          <div className="space-y-5">
            {([["Intermediate", c.intermediate], ["Advanced", c.advanced]] as const).map(([level, items]) => (
              <div key={level} className="rounded-2xl border border-line bg-soft p-6">
                <h2 className="flex items-center gap-2 text-xl"><Lock size={18} className="text-muted" aria-hidden="true" /> {level} <span className="rounded-full bg-white px-3 py-0.5 font-accent text-xs font-bold text-muted">Locked</span></h2>
                <p className="mt-2 text-left text-sm text-muted">Outline only. The lessons are not published; unlock them with an access code.</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {items.map((t) => (
                    <li key={t} className="flex gap-2 text-muted"><Lock size={14} className="mt-1 shrink-0" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <Link href={`/learn/${c.slug}/${level.toLowerCase()}`} className="group inline-flex items-center gap-2 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
                    I have a code <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link href={accessHref(c.title, level)} className="font-accent text-sm font-semibold text-muted hover:text-sky">Request access</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <FinalCta title="Questions about this course?" text="Ask anything, or tell me what you would like covered." label="Get in touch" />
    </>
  );
}
