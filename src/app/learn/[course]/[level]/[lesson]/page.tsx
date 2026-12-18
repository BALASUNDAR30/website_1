import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { Container } from "@/components/ui";
import { LessonBody } from "@/components/LessonBody";
import { getCourse } from "@/content/courses";
import { premiumLessons } from "@/content/premium";
import { activeGrants, getUser, grantFor, isLevel } from "@/lib/auth";
import { authConfigured } from "@/lib/supabase/config";

export const metadata = { robots: { index: false, follow: false } };

export default async function PremiumLesson({ params }: { params: Promise<{ course: string; level: string; lesson: string }> }) {
  const p = await params;
  const course = getCourse(p.course);
  if (!course || !isLevel(p.level)) notFound();
  const level = p.level;
  const back = `/learn/${course.slug}/${level}`;
  const lessons = premiumLessons[course.slug]?.[level] ?? [];
  const idx = lessons.findIndex((l) => l.slug === p.lesson);
  if (idx < 0) notFound();

  // Access check happens on the server BEFORE any lesson text is rendered.
  if (!authConfigured()) redirect(back);
  const user = await getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`${back}/${p.lesson}`)}`);
  if (!grantFor(await activeGrants(), course.slug, level)) redirect(back);

  const l = lessons[idx];
  return (
    <Container className="max-w-3xl py-12 lg:py-16">
      <Link href={back} className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-sky hover:underline"><ArrowLeft size={16} aria-hidden="true" /> {course.title}: {level}</Link>
      <p className="eyebrow mb-3">Lesson {idx + 1} of {lessons.length}</p>
      <h1 className="text-3xl sm:text-4xl">{l.title}</h1>
      <p className="mt-3 flex items-center gap-2 text-sm text-muted"><Clock size={14} aria-hidden="true" /> {l.minutes} min read</p>
      <div className="mt-8"><LessonBody blocks={l.body} /></div>
    </Container>
  );
}
