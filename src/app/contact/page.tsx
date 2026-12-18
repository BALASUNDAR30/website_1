import { Suspense } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Container, PageHero } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { hasGithub, hasRealEmail, hasYoutube, site, whatsappLink } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Contact",
  "Discuss a bioinformatics, AI, automation, website, database or analytics project with me.",
  "/contact",
);

export default function Contact() {
  return (
    <>
      <PageHero
        variant="ripples"
        eyebrow="Contact"
        title="Let's Discuss Your Next Project."
        text="Whether you are a researcher looking for computational support, a startup exploring AI-driven solutions or a business seeking digital development and analytics, I would be pleased to discuss your requirements."
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.4fr_0.6fr]">
        <Suspense fallback={<div className="min-h-[40rem]" aria-busy="true" />}>
          <ContactForm fallbackEmail={hasRealEmail ? site.email : ""} whatsappNumber={site.whatsappNumber} />
        </Suspense>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-soft p-6">
            <h2 className="mb-3 text-lg">Direct contact</h2>
            {hasRealEmail && (
              <p className="mb-3 flex items-center gap-2 text-sm"><Mail size={16} aria-hidden="true" />
                <a className="font-medium text-sky hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            )}
            <p className="flex items-center gap-2 text-sm"><MessageCircle size={16} aria-hidden="true" />
              <a className="font-medium text-sky hover:underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsappDisplay}</a>
            </p>
            <p className="mt-3 text-sm">
              <a className="font-medium text-sky hover:underline" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              {hasGithub && <> · <a className="font-medium text-sky hover:underline" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a></>}
              {hasYoutube && <> · <a className="font-medium text-sky hover:underline" href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></>}
            </p>
          </div>
          <div className="rounded-2xl border border-line p-6">
            <h2 className="mb-4 text-lg">What happens next</h2>
            <ol className="space-y-4 text-sm">
              {[
                ["You send an enquiry", "Describe your goal, your data and any deadline."],
                ["I review it", "I reply by email and, if useful, suggest a short call."],
                ["Agree the scope", "Together we define the work, the expertise needed and the plan."],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy font-display text-xs font-bold text-white">{i + 1}</span>
                  <span><strong className="block">{t}</strong><span className="text-muted">{d}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </Container>
    </>
  );
}
