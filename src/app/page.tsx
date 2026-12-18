import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, BrainCircuit, GraduationCap, Microscope, Dna, FileText, LayoutDashboard, Mail, MessageCircle } from "lucide-react";
import { Button, Container, Section, SectionHeading } from "@/components/ui";
import { HeroVisual } from "@/components/art";
import { Reveal } from "@/components/Reveal";
import { HeroBackground } from "@/components/HeroBackground";
import { ServicePanels } from "@/components/home/ServicePanels";
import { PathFinder } from "@/components/home/PathFinder";
import { hasRealEmail, site, whatsappLink } from "@/content/site";
import { heroImage } from "@/lib/images";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  `${site.name} | Bioinformatics, AI & Digital Solutions`,
  "Bala Sundar Muthukumar, bioinformatician: single-cell, spatial, variants, metagenomics and pipelines, plus AI, automation, websites and analytics with specialist collaborators.",
  "/",
);

const academic = [
  { level: "BSc project", icon: BookOpen, tag: "Your first research project", items: ["Choosing and scoping a topic", "Learning Linux, Python and R basics", "A guided analysis on a manageable dataset", "Report and presentation structure"] },
  { level: "MSc dissertation", icon: GraduationCap, tag: "A thesis with real analysis", items: ["Dissertation design and analysis plan", "RNA-seq, variants, assembly or GWAS guidance", "Interpreting and visualising results", "Structuring chapters and methods"] },
  { level: "PhD research", icon: Microscope, tag: "Ongoing research mentoring", items: ["Study design and research roadmap", "Advanced analyses: single-cell, multi-omics", "Reproducible, automated pipelines", "Paper-writing and review support"] },
];

export default function Home() {
  const hero = heroImage();
  const channels = [
    { icon: FileText, title: "Send an enquiry", text: "Describe your project in the form.", href: "/contact", cta: "Open the form" },
    { icon: MessageCircle, title: "Chat on WhatsApp", text: site.whatsappDisplay, href: whatsappLink(), cta: "Start a chat" },
    ...(hasRealEmail ? [{ icon: Mail, title: "Email me", text: site.email, href: `mailto:${site.email}`, cta: "Write an email" }] : []),
  ];
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-soft">
        <HeroBackground variant="network" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="eyebrow mb-4">{site.tagline}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem]">
              Turning Biological Data into Answers.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ink/80 sm:text-xl">
              I&apos;m {site.name}, a bioinformatician. I help researchers, students and businesses make sense of genomic data and
              turn it into results they can trust and reuse.
            </p>
            <p className="mt-4 max-w-2xl text-muted">
              Bioinformatics is my core work. For AI, automation, web and analytics projects I bring in specialist collaborators,
              and I always tell you who does what.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/services" arrow>See How I Can Help</Button>
              <Button href="/contact" variant="secondary">Start a Project</Button>
            </div>
          </div>
          {hero ? (
            <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:ml-auto lg:mr-0">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-3xl bg-brand/15" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
                <Image
                  src={hero}
                  alt={`${site.founder.name}, ${site.founder.role}, in front of a backdrop of DNA, a data network and an analytics dashboard`}
                  width={1122}
                  height={1402}
                  priority
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 448px, 90vw"
                  className="h-auto w-full"
                />
              </div>
              {[
                { icon: Dna, label: "Bioinformatics", pos: "left-2 top-[14%] sm:-left-8" },
                { icon: BrainCircuit, label: "AI & Automation", pos: "left-2 top-[46%] sm:-left-10" },
                { icon: LayoutDashboard, label: "Web & Analytics", pos: "left-2 top-[74%] sm:-left-6" },
              ].map(({ icon: Icon, label, pos }) => (
                <span key={label} className={`absolute ${pos} inline-flex items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-2 font-accent text-xs font-semibold text-ink shadow-lg backdrop-blur`}>
                  <Icon size={15} className="text-sky" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          ) : (
            <HeroVisual className="hidden sm:block" />
          )}
        </Container>
      </section>

      {/* 1. SERVICES */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="What I do"
            title="Bioinformatics at the core, specialists when you need more"
            text="Hover or tap an area to see what it covers."
          />
        </Reveal>
        <Reveal delay={0.1}><ServicePanels /></Reveal>
      </Section>

      {/* 2. PATH FINDER */}
      <Section tone="soft">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <Reveal>
            <SectionHeading eyebrow="Find your path" title="Got a problem? I’ll map the way." text="Two taps. No forms. Tell me who you are and what you need, and I’ll point you to the right expertise, with your enquiry ready to send." />
          </Reveal>
          <Reveal delay={0.1}><PathFinder /></Reveal>
        </div>
      </Section>

      {/* ACADEMIC PROJECTS */}
      <Section>
        <Reveal>
          <SectionHeading
            eyebrow="For students and scholars"
            title="From first project to final thesis"
            text="Guidance for BSc, MSc and PhD projects in bioinformatics and computational biology, from choosing a topic to interpreting your results."
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-3">
          {academic.map((a, i) => (
            <Reveal key={a.level} delay={0.08 * i}>
              <div className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-lg">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-sky transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <a.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="text-xl">{a.level}</h3>
                <p className="mt-1 text-sm text-muted">{a.tag}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">
                  {a.items.map((t) => (
                    <li key={t} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
                <Link href={`/contact?service=${encodeURIComponent("Academic Project Guidance (BSc / MSc / PhD)")}`} className="mt-6 inline-flex items-center gap-2 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
                  Ask about {a.level} guidance <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">Guidance and mentoring that help you understand and own your work. I do not write theses or submit work on your behalf.</p>
      </Section>

      {/* 4. CLOSING CTA */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-navy p-8 text-white sm:p-12">
              <div className="grid-bg absolute inset-0 opacity-20" aria-hidden="true" />
              <div className="relative">
                <p className="eyebrow !text-blue-200">Let&apos;s talk</p>
                <h2 className="mt-3 max-w-2xl text-3xl !text-white sm:text-4xl">Have an Idea or a Technical Challenge?</h2>
                <p className="mt-4 max-w-2xl text-lg text-blue-100">
                  Let&apos;s work together to transform your research or business objectives into practical solutions.
                </p>
                <div className={`mt-8 grid gap-4 ${channels.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
                  {channels.map((c) => {
                    const external = c.href.startsWith("http") || c.href.startsWith("mailto:");
                    const inner = (
                      <>
                        <c.icon size={22} className="text-blue-200" aria-hidden="true" />
                        <span className="mt-4 block font-display text-lg font-bold">{c.title}</span>
                        <span className="mt-1 block break-words text-sm text-blue-100">{c.text}</span>
                        <span className="mt-5 inline-flex items-center gap-2 font-accent text-sm font-semibold">
                          {c.cta} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </>
                    );
                    const cls = "group block rounded-2xl border border-white/15 bg-white/10 p-6 transition-colors hover:bg-white/20";
                    return external ? (
                      <a key={c.title} href={c.href} className={cls} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                    ) : (
                      <Link key={c.title} href={c.href} className={cls}>{inner}</Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
