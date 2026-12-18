import Image from "next/image";
import { UserRound } from "lucide-react";
import { Button, FinalCta, PageHero, Pill, Placeholder, Section, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { approach } from "@/content/services";
import { site, whatsappLink } from "@/content/site";
import { profileImage } from "@/lib/images";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "About",
  "Bala Sundar Muthukumar is a bioinformatician working in genomics, NGS analysis, genome assembly and annotation, and scientific database development.",
  "/about",
);

const bio = [
  "I'm a bioinformatician with an interest in computational biology, genomics, data science and technology-driven problem solving.",
  "My work sits at the intersection of life sciences and computing. I have experience in NGS data analysis, genome assembly, genome annotation, transcriptomics and genomic research.",
  "In my earlier research I was involved in computational work on a panel of 156 Setaria italica accessions: genotype data analysis, population structure assessment, genome-wide association studies and candidate gene annotation.",
  "I have also been involved in genome assembly and annotation workflows for Vigna mungo, and in collaborative scientific database development and data visualization.",
  "Beyond computational biology, I like building practical digital tools, such as scientific databases and web platforms, that help researchers and businesses make use of their data.",
];

const skills = [
  { title: "Bioinformatics", items: ["NGS Analysis", "RNA-seq", "Genome Assembly", "Genome Annotation", "GWAS", "Comparative Genomics", "Pan-genomics", "Multi-omics"] },
  { title: "Programming & Computing", items: ["Python", "R", "Bash", "Linux"] },
  { title: "Data & Development", items: ["MySQL", "Scientific Database Development", "Data Visualization", "Web Technologies"] },
];

const interests = ["Computational Biology", "Genomics", "Transcriptomics", "Systems Biology", "AI in Life Sciences", "Multi-omics Integration", "Scientific Database Development"];

export default function About() {
  const profile = profileImage();
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.founder.name,
    jobTitle: site.founder.role,
    sameAs: [site.linkedin, site.github, site.youtube].filter(Boolean),
    knowsAbout: ["Bioinformatics", "Genomics", "NGS data analysis", "Genome assembly", "GWAS"],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <PageHero
        variant="helix"
        eyebrow="About me"
        title={`Hi, I'm ${site.name}.`}
        text="A bioinformatician who works with genomic data, and builds practical digital solutions around it."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            {profile ? (
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-soft">
                <Image src={profile} alt={`Portrait of ${site.name}`} fill priority sizes="(min-width: 1024px) 400px, 100vw" className="object-cover" />
              </div>
            ) : (
              <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-2xl border border-line bg-soft text-muted" role="img" aria-label="Portrait placeholder">
                <UserRound size={96} strokeWidth={1} aria-hidden="true" />
                <span className="mt-2 text-sm">Professional portrait to be added</span>
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              <Button href={site.linkedin}>LinkedIn</Button>
              <Button href="/contact" variant="secondary">Contact me</Button>
              <Button href={whatsappLink()} variant="secondary">WhatsApp</Button>
            </div>
            {!profile && <Placeholder>Save your portrait as <code>public/profile.jpg</code>; it appears here automatically.</Placeholder>}
          </aside>
          <div>
            <h2 className="mb-6 text-3xl">My story</h2>
            <div className="space-y-5 text-lg text-ink/85">
              {bio.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="soft" id="how-i-work">
        <Reveal>
          <SectionHeading eyebrow="How I work" title="Bioinformatics myself, specialists for the rest" />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-surface p-8">
              <h3 className="text-xl">What I do myself</h3>
              <p className="mt-3 text-muted">
                Bioinformatics and computational research is my own work: I plan, run and interpret the analysis, and I explain
                it in plain language so you can reuse it.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-line bg-surface p-8">
              <h3 className="text-xl">When a project needs more</h3>
              <p className="mt-3 text-muted">
                For AI, automation, web development or analytics projects, I bring in specialist collaborators and tell you
                clearly who does what. They work with me on a project basis; they are not employees, co-founders or equity
                partners.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="My approach" title="How a project runs" />
        <ol className="grid gap-4 md:grid-cols-5">
          {approach.map((a, i) => (
            <li key={a.title} className="rounded-2xl border border-line p-5">
              <span className="font-display text-3xl font-extrabold text-teal">{i + 1}</span>
              <h3 className="mt-1 text-base">{a.title}</h3>
              <p className="mt-2 text-left text-sm text-muted">{a.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow="Technical skills" title="What I work with" />
        <div className="grid gap-6 md:grid-cols-3">
          {skills.map((s) => (
            <div key={s.title} className="rounded-2xl border border-line bg-surface p-7">
              <h3 className="mb-4 text-lg">{s.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => <li key={i}><Pill tone="teal">{i}</Pill></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <h3 className="mb-4 text-xl">Research interests</h3>
          <ul className="flex flex-wrap gap-2">
            {interests.map((i) => <li key={i}><Pill>{i}</Pill></li>)}
          </ul>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
