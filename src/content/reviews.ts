/**
 * Client and student reviews.
 *
 * Add ONLY real reviews that the reviewer has agreed to publish.
 * Never invent, paraphrase or edit a review to sound better.
 * While this list is empty, the Reviews page shows an honest "no reviews yet" state.
 *
 * Example entry:
 * {
 *   quote: "Exact words from the reviewer.",
 *   name: "Reviewer name (as they agreed to show it)",
 *   role: "MSc student",            // or "Lab lead", "Founder", ...
 *   organization: "Optional",
 *   service: "Bioinformatics & Computational Research",
 *   date: "2026-03",                 // optional, YYYY-MM
 * }
 */
export type Review = {
  quote: string;
  name: string;
  role: string;
  organization?: string;
  service: string;
  date?: string;
};

export const reviews: Review[] = [];
