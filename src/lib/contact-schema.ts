export const serviceOptions = [
  "Bioinformatics & Computational Research",
  "AI/ML & Automation",
  "Website Development",
  "Database Development",
  "Business Analytics",
  "Research Consultation",
  "Academic Project Guidance (BSc / MSc / PhD)",
  "Course access request",
  "Share a review or feedback",
  "Other",
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  organization: string;
  country: string;
  service: string;
  title: string;
  description: string;
  timeline: string;
  additional: string;
  website?: string; // honeypot
};

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser (UX) and the server (authority). */
export function validate(v: ContactPayload): FieldErrors {
  const e: FieldErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.country.trim()) e.country = "Please enter your country.";
  if (!(serviceOptions as readonly string[]).includes(v.service)) e.service = "Please choose a service.";
  if (v.title.trim().length < 3) e.title = "Please give your project a short title.";
  if (v.description.trim().length < 20) e.description = "Please describe your project in at least 20 characters.";
  const max: [keyof ContactPayload, number][] = [["name", 120], ["email", 200], ["organization", 200], ["country", 100], ["title", 200], ["description", 5000], ["timeline", 200], ["additional", 3000]];
  for (const [k, n] of max) if ((v[k] ?? "").length > n) e[k] = `Too long (max ${n} characters).`;
  return e;
}
