import Link from "next/link";
import { ArrowRight, BookOpen, Lock } from "lucide-react";
import { FinalCta, PageHero, Section } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { courses } from "@/content/courses";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Courses",
  "Free basic lessons in bioinformatics, with intermediate and advanced levels available on request. Linux, RNA-seq and Python for biologists.",
  "/courses",
);

export default function Courses() {
  return (
    <>
      <PageHero
        variant="sequence"
        eyebrow="Courses"
        title="Learn Bioinformatics, Step by Step."
        text="Basic lessons are free to read, like a tutorial blog. Intermediate and advanced levels are locked: ask for access and I'll get in touch."
      />

      <Section>
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: BookOpen, t: "Basic", d: "Free. Read the lessons right here, no sign-up." },
              { icon: Lock, t: "Intermediate", d: "Locked. Request access to unlock." },
              { icon: Lock, t: "Advanced", d: "Locked. Request access to unlock." },
            ].map((l) => (
              <div key={l.t} className="flex items-start gap-3 rounded-2xl border border-line bg-soft p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-sky"><l.icon size={20} aria-hidden="true" /></span>
                <div>
                  <p className="font-display font-bold">{l.t}</p>
                  <p className="text-left text-sm text-muted">{l.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {courses.map((c, i) => (
            <Reveal key={c.slug} delay={0.06 * (i % 2)}>
              <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl">{c.title}</h2>
                  <span className={`shrink-0 rounded-full px-3 py-1 font-accent text-xs font-bold ${c.status === "open" ? "bg-teal/15 text-teal-ink" : "bg-soft text-muted"}`}>
                    {c.status === "open" ? "Basic open" : "Planned"}
                  </span>
                </div>
                <p className="mt-2 text-muted">{c.summary}</p>
                <p className="mt-1 text-sm text-muted">For: {c.audience}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <BookOpen size={16} className="text-sky" aria-hidden="true" />
                    <span className="font-medium">Basic:</span>
                    <span className="text-muted">{c.basic.length ? `${c.basic.length} free lessons` : "coming soon"}</span>
                  </li>
                  <li className="flex items-center gap-2"><Lock size={16} className="text-muted" aria-hidden="true" /><span className="font-medium">Intermediate:</span><span className="text-muted">locked</span></li>
                  <li className="flex items-center gap-2"><Lock size={16} className="text-muted" aria-hidden="true" /><span className="font-medium">Advanced:</span><span className="text-muted">locked</span></li>
                </ul>
                <Link href={`/courses/${c.slug}`} className="group mt-6 inline-flex items-center gap-2 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
                  {c.status === "open" ? "Start learning" : "See the outline"}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted">
          Lesson drafts are being reviewed and will grow over time. No certificates, enrolment numbers or outcomes are claimed.
        </p>
      </Section>
      <FinalCta title="Want the locked levels, or a topic added?" text="Tell me what you want to learn and I will get in touch." label="Request access" href={`/contact?service=${encodeURIComponent("Course access request")}`} />
    </>
  );
}
