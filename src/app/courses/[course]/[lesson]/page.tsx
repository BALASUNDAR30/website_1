import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Lock } from "lucide-react";
import { Container } from "@/components/ui";
import { LessonBody } from "@/components/LessonBody";
import { courses, getCourse } from "@/content/courses";
import { pageMeta } from "@/lib/meta";

export function generateStaticParams() {
  return courses.flatMap((c) => c.basic.map((l) => ({ course: c.slug, lesson: l.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const p = await params;
  const l = getCourse(p.course)?.basic.find((x) => x.slug === p.lesson);
  return l ? pageMeta(`${l.title} | ${getCourse(p.course)!.title}`, l.summary, `/courses/${p.course}/${l.slug}`) : {};
}

export default async function LessonPage({ params }: { params: Promise<{ course: string; lesson: string }> }) {
  const p = await params;
  const c = getCourse(p.course);
  const idx = c ? c.basic.findIndex((x) => x.slug === p.lesson) : -1;
  if (!c || idx < 0) notFound();
  const l = c.basic[idx];
  const prev = c.basic[idx - 1];
  const next = c.basic[idx + 1];

  return (
    <Container className="grid gap-10 py-12 lg:grid-cols-[18rem_1fr] lg:py-16">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <Link href={`/courses/${c.slug}`} className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-sky hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> {c.title}
        </Link>
        <nav aria-label="Lessons" className="rounded-2xl border border-line bg-soft p-3">
          <p className="px-3 pb-2 pt-1 font-accent text-xs font-bold uppercase tracking-wider text-muted">Basic lessons</p>
          <ol className="space-y-1">
            {c.basic.map((x, i) => (
              <li key={x.slug}>
                <Link href={`/courses/${c.slug}/${x.slug}`} aria-current={i === idx ? "page" : undefined} className={`flex gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${i === idx ? "bg-brand font-semibold text-white" : "hover:bg-white"}`}>
                  <span className="font-bold">{i + 1}.</span><span>{x.title}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-3 space-y-1 border-t border-line pt-3 text-sm text-muted">
            {["Intermediate", "Advanced"].map((lv) => (
              <p key={lv} className="flex items-center gap-2 px-3 py-1"><Lock size={14} aria-hidden="true" /> {lv} (locked)</p>
            ))}
          </div>
        </nav>
      </aside>

      <article className="min-w-0 max-w-3xl">
        <p className="eyebrow mb-3">Lesson {idx + 1} of {c.basic.length}</p>
        <h1 className="text-3xl sm:text-4xl">{l.title}</h1>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted"><Clock size={14} aria-hidden="true" /> {l.minutes} min read</p>
        <div className="mt-8"><LessonBody blocks={l.body} /></div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={`/courses/${c.slug}/${prev.slug}`} className="group rounded-2xl border border-line p-5 hover:border-brand hover:shadow-md">
              <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted"><ArrowLeft size={14} aria-hidden="true" /> Previous</span>
              <span className="mt-1 block font-display font-bold">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/courses/${c.slug}/${next.slug}`} className="group rounded-2xl border border-line p-5 text-right hover:border-brand hover:shadow-md">
              <span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wider text-muted">Next <ArrowRight size={14} aria-hidden="true" /></span>
              <span className="mt-1 block font-display font-bold">{next.title}</span>
            </Link>
          ) : (
            <Link href={`/courses/${c.slug}`} className="rounded-2xl border border-brand/30 bg-brand/5 p-5 text-right hover:shadow-md">
              <span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wider text-sky"><Lock size={14} aria-hidden="true" /> Basic complete</span>
              <span className="mt-1 block font-display font-bold">See the locked intermediate and advanced levels</span>
            </Link>
          )}
        </div>
      </article>
    </Container>
  );
}
