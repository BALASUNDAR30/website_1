/**
 * Portfolio entries. Only facts supplied by the founder are stated.
 * Add an entry to the `projects` array to publish it; the Projects page and its detail pages appear automatically.
 */
export type Project = {
  slug: string;
  title: string;
  category: string[];
  art: "gwas" | "assembly" | "spectrum";
  overview: string;
  areas: string[];
  approach: string;
  tools: string;
  contribution: string;
  contributionType: string;
  context: string;
  seoDescription: string;
};

/** Empty on purpose: the Projects page shows an "awaiting" state until real projects are added here. */
export const projects: Project[] = [];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
