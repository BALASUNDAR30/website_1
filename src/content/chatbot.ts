/**
 * Rule-based quick-help bot content. Every answer is drawn from this site's own
 * content; nothing here claims clients, prices, results or partnerships.
 * Edit freely. `keywords` drive free-text matching.
 */
import { site, whatsappLink } from "./site";

export type ChatLink = { label: string; href: string };
export type Topic = {
  id: string;
  label: string; // quick-reply button text
  keywords: string[];
  answer: string;
  links: ChatLink[];
};

export const greeting =
  "Hello! I'm the website's quick-help assistant. I can point you to the right service or page. What are you looking for?";

export const topics: Topic[] = [
  {
    id: "bio",
    label: "Bioinformatics support",
    keywords: ["bioinformatics", "ngs", "rna", "seq", "rnaseq", "genome", "genomic", "assembly", "annotation", "gwas", "sequencing", "omics", "variant", "single", "cell", "spatial", "metagenomics", "microbiome", "nextflow", "snakemake", "pipeline", "pipelines", "atac", "chip", "phd", "lab", "research"],
    answer:
      "Bioinformatics is Bala's own core work. It covers bulk and single-cell RNA-seq, spatial transcriptomics, variant calling, long-read genome assembly, GWAS, metagenomics, ChIP/ATAC-seq, multi-omics integration, protein structure and docking, and automated Nextflow/Snakemake pipelines, for universities, labs, PhD scholars and biotech teams.",
    links: [
      { label: "Bioinformatics services", href: "/services/bioinformatics" },
      { label: "Request support", href: "/contact" },
    ],
  },
  {
    id: "courses",
    label: "Courses",
    keywords: ["course", "courses", "learn", "learning", "lesson", "lessons", "tutorial", "tutorials", "basic", "intermediate", "advanced", "locked", "free", "class", "classes"],
    answer:
      "There is a Courses section. Basic lessons are free to read on the site (Linux for bioinformatics, RNA-seq fundamentals and Python for biologists so far). Intermediate and advanced levels are locked: you can see the outline and request access, and Bala will get in touch.",
    links: [
      { label: "Browse courses", href: "/courses" },
      { label: "Request access", href: "/contact?service=Course%20access%20request" },
    ],
  },
  {
    id: "students",
    label: "Student project guidance",
    keywords: ["student", "students", "bsc", "msc", "phd", "thesis", "dissertation", "project", "mentor", "mentoring", "guidance", "workshop", "training", "academic"],
    answer:
      "Bala offers academic project guidance for BSc, MSc and PhD students: choosing and scoping a topic, analysis planning, hands-on help with datasets, interpreting results, mentoring and workshops. It is guidance to help you understand and own your work; he doesn't write theses or submit work on your behalf.",
    links: [
      { label: "Academic project guidance", href: "/services/bioinformatics" },
      { label: "Ask about my project", href: "/contact?service=Academic%20Project%20Guidance%20%28BSc%20%2F%20MSc%20%2F%20PhD%29" },
    ],
  },
  {
    id: "ai",
    label: "AI & automation",
    keywords: ["ai", "ml", "machine", "learning", "automation", "automate", "predictive", "prediction", "workflow", "intelligent"],
    answer:
      "AI, machine learning and automation work is delivered with specialist collaborators. It includes custom AI/ML applications, prediction systems, workflow and process automation, and decision-support tools.",
    links: [
      { label: "AI & automation services", href: "/services/ai-automation" },
      { label: "Discuss an AI/ML project", href: "/contact" },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    keywords: ["industry", "industries", "sector", "sectors", "agri", "agriculture", "farm", "healthcare", "manufacturing", "retail", "finance", "europe", "european"],
    answer:
      "AI and automation work is not limited to one sector. Whether it is agriculture, healthcare, manufacturing, retail, finance or education, it starts from your problem and your data. It is delivered with specialist collaborators, and international clients are welcome. No existing partnerships or past results are claimed in any sector.",
    links: [{ label: "AI & automation for any industry", href: "/services/ai-automation" }],
  },
  {
    id: "web",
    label: "Website or database",
    keywords: ["website", "web", "site", "database", "mysql", "app", "application", "portfolio", "development", "developer"],
    answer:
      "Website and database work is delivered with specialist collaborators: corporate and business websites, responsive web applications, MySQL databases, scientific database development and information management systems.",
    links: [
      { label: "Web & analytics services", href: "/services/web-analytics" },
      { label: "Discuss a digital project", href: "/contact" },
    ],
  },
  {
    id: "analytics",
    label: "Dashboards & analytics",
    keywords: ["dashboard", "analytics", "report", "reporting", "visualization", "visualisation", "data", "bi", "metrics"],
    answer:
      "Business analytics covers dashboards, data visualization, data interpretation, performance reporting and analytical workflows, for startups, SMEs, entrepreneurs and research organizations.",
    links: [{ label: "Business analytics", href: "/services/web-analytics" }],
  },
  {
    id: "projects",
    label: "Projects",
    keywords: ["project", "projects", "portfolio", "experience", "case"],
    answer:
      "The project portfolio is being prepared and is marked as awaiting for now. Bala would rather publish nothing than show work that isn't ready. If you have a project in mind, send a short description through the enquiry form.",
    links: [{ label: "View projects", href: "/projects" }],
  },
  {
    id: "founder",
    label: "About Bala",
    keywords: ["founder", "bala", "sundar", "who", "linkedin", "owner", "lead"],
    answer: `This site is Bala's personal profile. ${site.founder.name} is a ${site.founder.role.toLowerCase()} working in genomics, NGS analysis and scientific database development.`,
    links: [
      { label: "About Bala", href: "/about" },
      { label: "LinkedIn", href: site.linkedin },
    ],
  },
  {
    id: "team",
    label: "Collaborators",
    keywords: ["team", "collaborator", "collaborators", "staff", "employees", "partners", "company", "registered"],
    answer:
      "This is Bala's individual practice. Bala does the bioinformatics himself, and AI/ML and web/analytics work is delivered with specialist collaborators on a project basis. They are not employees or partners.",
    links: [{ label: "How Bala works", href: "/about#how-i-work" }],
  },
  {
    id: "price",
    label: "Pricing & timelines",
    keywords: ["price", "pricing", "cost", "quote", "budget", "fee", "fees", "rate", "charge", "timeline", "how long", "deadline", "turnaround"],
    answer:
      "I can't quote prices or timelines here, since they depend on the data, scope and expertise involved. Send a short description through the enquiry form and Bala will discuss it with you.",
    links: [{ label: "Send an enquiry", href: "/contact" }],
  },
  {
    id: "contact",
    label: "Contact / WhatsApp",
    keywords: ["contact", "email", "mail", "whatsapp", "phone", "call", "talk", "reach", "start", "hire", "enquiry", "inquiry", "help"],
    answer: `The quickest ways to reach Bala: the enquiry form, or WhatsApp on ${site.whatsappDisplay}.`,
    links: [
      { label: "Enquiry form", href: "/contact" },
      { label: "Chat on WhatsApp", href: whatsappLink() },
    ],
  },
];

export const fallback: Topic = {
  id: "fallback",
  label: "",
  keywords: [],
  answer:
    "I'm not sure about that one, and I'd rather not guess. A person can help: send an enquiry or message Bala on WhatsApp.",
  links: [
    { label: "Enquiry form", href: "/contact" },
    { label: "Chat on WhatsApp", href: whatsappLink() },
  ],
};

/** Pick the best topic for free text, or the fallback. */
export function match(input: string): Topic {
  const words = input.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const tokens = new Set(words.split(/\s+/).filter(Boolean));
  let best: Topic | null = null;
  let bestScore = 0;
  for (const t of topics) {
    let score = 0;
    for (const k of t.keywords) {
      if (k.includes(" ") ? words.includes(k) : tokens.has(k)) score += 1;
    }
    if (score > bestScore) {
      best = t;
      bestScore = score;
    }
  }
  return best ?? fallback;
}
