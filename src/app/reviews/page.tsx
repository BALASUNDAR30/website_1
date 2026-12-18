import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, MessageSquareQuote, ShieldCheck, Star } from "lucide-react";
import { Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { reviews } from "@/content/reviews";
import { hasRealEmail, site, whatsappLink } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = {
  ...pageMeta(
  "Customer Reviews",
  "Reviews from researchers, students and businesses I have worked with, published only with the reviewer's permission.",
  "/reviews",
),
  ...(reviews.length === 0 ? { robots: { index: false, follow: true } } : {}),
};

const feedbackHref = `/contact?service=${encodeURIComponent("Share a review or feedback")}`;

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        variant="network"
        eyebrow="Customer reviews"
        title="What People Say About Working With Me."
        text="Honest feedback from researchers, students and businesses, shown in their own words and only with their permission."
      />

      <Section>
        {reviews.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={`${r.name}-${i}`} delay={0.07 * (i % 3)}>
                <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg">
                  <MessageSquareQuote size={28} className="text-teal" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-lg leading-relaxed">&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-4">
                    <span className="block font-display font-bold">{r.name}</span>
                    <span className="block text-sm text-muted">
                      {r.role}{r.organization ? `, ${r.organization}` : ""}
                    </span>
                    <span className="mt-2 inline-block rounded-full bg-soft px-3 py-1 text-xs font-medium text-sky">{r.service}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-soft p-8 text-center sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/10 text-sky">
                <Star size={26} aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl sm:text-3xl">My first reviews will appear here.</h2>
              <p className="mt-4 text-lg text-muted">
                I am just getting started, and I would rather show no reviews than invent any. Every review on this page
                will be a real one, from a real person who has agreed to share it.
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
          </Reveal>
        )}
      </Section>

      <Section tone="soft">
        <Reveal>
          <SectionHeading eyebrow="Worked with me?" title="Share your experience" text="Your feedback helps others decide, and helps me improve. Choose whichever way is easiest." />
        </Reveal>
        <div className={`grid gap-5 ${hasRealEmail ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {[
            { icon: MessageSquareQuote, title: "Use the form", text: "Send your review through the contact form.", href: feedbackHref, cta: "Write a review" },
            { icon: MessageCircle, title: "WhatsApp", text: site.whatsappDisplay, href: whatsappLink(), cta: "Send a message" },
            ...(hasRealEmail ? [{ icon: Mail, title: "Email", text: site.email, href: `mailto:${site.email}?subject=Review`, cta: "Write an email" }] : []),
          ].map((c, i) => {
            const external = c.href.startsWith("http") || c.href.startsWith("mailto:");
            const cls = "group block h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg";
            const inner = (
              <>
                <c.icon size={22} className="text-sky" aria-hidden="true" />
                <span className="mt-4 block font-display text-lg font-bold">{c.title}</span>
                <span className="mt-1 block break-words text-sm text-muted">{c.text}</span>
                <span className="mt-5 inline-flex items-center gap-2 font-accent text-sm font-semibold text-sky">
                  {c.cta} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </>
            );
            return (
              <Reveal key={c.title} delay={0.08 * i}>
                {external ? <a href={c.href} className={cls} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{inner}</a> : <Link href={c.href} className={cls}>{inner}</Link>}
              </Reveal>
            );
          })}
        </div>
        <Container className="mt-10 !px-0">
          <p className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5 text-sm text-muted">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
            <span>
              My review promise: reviews are published word for word, with the reviewer&apos;s permission, and never edited or
              invented. If you ask me to remove yours, I will.
            </span>
          </p>
        </Container>
      </Section>
    </>
  );
}
