/**
 * Insights. Everything here is a DRAFT placeholder: no published research is claimed.
 * Set status to "published" and fill `date` and `body` to publish an article.
 * Draft articles are marked noindex and excluded from the sitemap.
 */
export const categories = [
  "Bioinformatics",
  "Computational Biology",
  "NGS and Omics",
  "AI and Machine Learning",
  "Automation",
  "Web Development",
  "Database Development",
  "Data Analytics",
] as const;

export type Category = (typeof categories)[number];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string | null; // ISO date once published
  status: "draft" | "published";
  body: string[];
};

const draftBody = [
  "This article is a placeholder. Replace this text with the final content before publishing.",
];

const allArticles: Article[] = [
  {
    slug: "from-raw-reads-to-expression-a-practical-rna-seq-overview",
    title: "From Raw Reads to Expression: A Practical RNA-seq Overview",
    excerpt: "Draft: the main stages of an RNA-seq workflow and where analyses commonly go wrong.",
    category: "NGS and Omics",
    author: "Bala Sundar Muthukumar",
    date: null,
    status: "draft",
    body: draftBody,
  },
  {
    slug: "what-a-genome-annotation-actually-tells-you",
    title: "What a Genome Annotation Actually Tells You",
    excerpt: "Draft: how gene prediction and functional annotation turn an assembly into something usable.",
    category: "Bioinformatics",
    author: "Bala Sundar Muthukumar",
    date: null,
    status: "draft",
    body: draftBody,
  },
  {
    slug: "reading-a-gwas-population-structure-and-false-positives",
    title: "Reading a GWAS: Population Structure and False Positives",
    excerpt: "Draft: why population structure matters when interpreting association results.",
    category: "Computational Biology",
    author: "Bala Sundar Muthukumar",
    date: null,
    status: "draft",
    body: draftBody,
  },
  {
    slug: "where-machine-learning-helps-any-industry",
    title: "Where Machine Learning Can Help, Whatever Your Industry",
    excerpt: "Draft: realistic starting points for predictive analytics and automation on your own operational data.",
    category: "Automation",
    author: "Bala Sundar Muthukumar",
    date: null,
    status: "draft",
    body: draftBody,
  },
  {
    slug: "designing-a-scientific-database-that-researchers-will-use",
    title: "Designing a Scientific Database Researchers Will Actually Use",
    excerpt: "Draft: structuring records and interfaces so research data stays usable over time.",
    category: "Database Development",
    author: "Bala Sundar Muthukumar",
    date: null,
    status: "draft",
    body: draftBody,
  },
  {
    slug: "choosing-the-right-dashboard-metrics",
    title: "Choosing the Right Metrics for a Business Dashboard",
    excerpt: "Draft: how to decide what a dashboard should show, and what to leave out.",
    category: "Data Analytics",
    author: "To be assigned",
    date: null,
    status: "draft",
    body: draftBody,
  },
];

/** Public list: drafts are never shown. Publish by setting status to "published" and adding a date and body. */
export const articles: Article[] = allArticles.filter((a) => a.status === "published");

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
