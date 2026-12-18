import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { HeroBackground, type HeroVariant } from "@/components/HeroBackground";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  tone = "white",
  className = "",
  id,
}: {
  children: React.ReactNode;
  tone?: "white" | "soft" | "navy";
  className?: string;
  id?: string;
}) {
  const bg = tone === "soft" ? "bg-soft" : tone === "navy" ? "bg-navy text-white" : "bg-surface";
  return (
    <section id={id} className={`${bg} py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div className={`mb-10 max-w-3xl sm:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow mb-3 ${invert ? "!text-teal" : ""}`}>{eyebrow}</p>}
      <h2 className={`accent-bar text-3xl sm:text-4xl ${align === "center" ? "text-center" : ""} ${invert ? "!text-white" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg ${invert ? "text-slate-300" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light";
  className?: string;
  arrow?: boolean;
};

export function Button({ href, children, variant = "primary", className = "", arrow = false }: BtnProps) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "border border-ink/20 bg-surface text-ink hover:border-brand hover:text-sky",
    ghost: "text-sky hover:text-sky-hover px-0",
    light: "bg-white text-navy hover:bg-soft",
  }[variant];
  const external = /^(https?:|mailto:)/.test(href);
  const cls = `group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-accent text-sm font-semibold transition-colors ${styles} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />}
    </>
  );
  return external ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  children,
  variant = "waves",
}: {
  variant?: HeroVariant;
  eyebrow?: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line bg-soft">
      <HeroBackground variant={variant} />
      <Container className="relative py-16 sm:py-24">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl sm:text-5xl">{title}</h1>
        {text && <p className="mt-6 max-w-3xl text-lg text-muted sm:text-xl">{text}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </header>
  );
}

export function CheckList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`space-y-2.5 ${columns ? "sm:columns-2 sm:gap-x-8 [&>li]:break-inside-avoid" : ""}`}>
      {items.map((i) => (
        <li key={i} className="flex gap-2.5 text-[0.97rem]">
          <Check size={18} className="mt-1 shrink-0 text-teal" aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function Pill({ children, tone = "soft" }: { children: React.ReactNode; tone?: "soft" | "teal" | "amber" }) {
  const t =
    tone === "teal"
      ? "bg-teal/10 text-teal-ink"
      : tone === "amber"
        ? "bg-amber-50 text-amber-800 border border-amber-200"
        : "bg-surface text-muted border border-line";
  return <span className={`inline-block rounded-full px-3 py-1 font-accent text-xs font-semibold ${t}`}>{children}</span>;
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <strong>Placeholder:</strong> {children}
    </p>
  );
}

export function FinalCta({
  title = "Have an Idea or a Technical Challenge?",
  text = "Let's work together to transform your research or business objectives into practical solutions.",
  label = "Discuss Your Project",
  href = "/contact",
}: {
  title?: string;
  text?: string;
  label?: string;
  href?: string;
}) {
  return (
    <section className="bg-navy py-16 text-white sm:py-20">
      <Container className="text-center">
        <h2 className="mx-auto max-w-2xl text-3xl !text-white sm:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">{text}</p>
        <div className="mt-8 flex justify-center">
          <Button href={href} variant="light" arrow>
            {label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
