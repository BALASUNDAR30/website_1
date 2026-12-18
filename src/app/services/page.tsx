import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, CheckList, FinalCta, PageHero, Section } from "@/components/ui";
import { DivisionArt, divisionTheme } from "@/components/DivisionIcon";
import { divisions } from "@/content/services";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Services",
  "Bioinformatics and computational research is my core work; AI, automation, web development and analytics projects are delivered with specialist collaborators.",
  "/services",
);

export default function Services() {
  return (
    <>
      <PageHero
        variant="orbits"
        eyebrow="Services"
        title="How I Can Help."
        text="Bioinformatics is my core work. For AI, automation, web and analytics projects I bring in specialist collaborators and tell you clearly who does what."
      />
      {divisions.map((d, i) => {
        const t = divisionTheme[d.key];
        return (
          <Section key={d.slug} tone={i % 2 ? "soft" : "white"} id={d.slug}>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div className={`min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className={`rounded-2xl ${t.soft} p-8`}>
                  <DivisionArt k={d.key} className="mx-auto h-56 w-auto max-w-full" />
                </div>
              </div>
              <div>
                <span className={`inline-flex items-center gap-2 font-accent text-sm font-bold ${t.text}`}>
                  <t.Icon size={20} aria-hidden="true" /> {d.key === "bio" ? "Core expertise" : "With specialist collaborators"}
                </span>
                <h2 className="mt-2 text-3xl">{d.title}</h2>
                <p className="mt-3 text-lg text-muted">{d.intro}</p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-base">What I do</h3>
                    <CheckList items={d.groups.map((g) => g.title)} />
                  </div>
                  <div>
                    <h3 className="mb-3 text-base">Who it is for</h3>
                    <CheckList items={d.audience} />
                  </div>
                </div>
                <div className="mt-6">
                  <h3 className="mb-3 text-base">Typical applications</h3>
                  <CheckList items={d.applications} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href={d.href} arrow>{d.cardCta}</Button>
                  <Link href="/contact" className="inline-flex items-center gap-1 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
                    Start a project <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Section>
        );
      })}
      <FinalCta />
    </>
  );
}
