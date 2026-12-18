import { articles } from "./articles";
import { projects } from "./projects";
import { reviews } from "./reviews";

/**
 * Central, editable site configuration.
 * Anything marked TODO is a placeholder until real details are confirmed.
 */
export const site = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "Bala Sundar Muthukumar",
  tagline: "Code-Minded Researcher · Genomics · Data-driven solutions",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com", // SAMPLE address: replace with the real professional email
  // WhatsApp: digits only, with country code (assumed +91, India)
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918300856985",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/", // TODO: replace with the real profile URL
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/", // e.g. https://github.com/your-username
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/", // e.g. https://www.youtube.com/@your-channel
  availability: "Open to project enquiries", // edit or set to "" to hide the badge
  whatsappDisplay: "+91 83008 56985",
  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/balasundar30/",
  description:
    "Bala Sundar Muthukumar is a bioinformatician working with genomic and biological data, and building practical AI, automation and web solutions around it with specialist collaborators.",
  founder: {
    name: "Bala Sundar Muthukumar",
    role: "Code-Minded Researcher",
  },
};

/**
 * Sample links are shown for now so the layout is visible. When the real details are set
 * (env vars or the values above), set SHOW_SAMPLE_LINKS to false so any link still left as a
 * sample is hidden again instead of pointing at a generic page.
 */
const SHOW_SAMPLE_LINKS = true;
const isGeneric = (u: string, root: string) => u.replace(/\/$/, "") === root;
export const hasRealEmail = SHOW_SAMPLE_LINKS || !site.email.endsWith("@example.com");
export const hasRealInstagram = SHOW_SAMPLE_LINKS || !isGeneric(site.instagram, "https://www.instagram.com");
export const hasGithub = SHOW_SAMPLE_LINKS || !isGeneric(site.github, "https://github.com");
export const hasYoutube = SHOW_SAMPLE_LINKS || !isGeneric(site.youtube, "https://www.youtube.com");

export const whatsappLink = (text = "Hello, I would like to discuss a project.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

const allNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Bioinformatics & Computational Research", href: "/services/bioinformatics" },
      { label: "AI, Machine Learning & Automation", href: "/services/ai-automation" },
      { label: "Web Development & Analytics", href: "/services/web-analytics" },
    ],
  },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/projects", show: projects.length > 0 },
  { label: "Reviews", href: "/reviews", show: reviews.length > 0 },
  { label: "Insights", href: "/insights", show: articles.length > 0 },
  { label: "Contact", href: "/contact" },
];

/** Menu items: sections with no content yet (projects, reviews, articles) stay out of the menu until they have some. */
export const nav = allNav.filter((n) => (n as { show?: boolean }).show !== false) as {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}[];
