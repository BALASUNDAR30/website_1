"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowRight, BrainCircuit, FlaskConical, GraduationCap, Rocket, RotateCcw } from "lucide-react";
import { divisions, type DivisionKey } from "@/content/services";
import { divisionTheme } from "@/components/DivisionIcon";

type Need = { label: string; division: DivisionKey; service: string; why: string };
type Role = { id: string; label: string; hint: string; Icon: typeof Rocket; needs: Need[] };

// Service strings must match the contact form options.
const roles: Role[] = [
  {
    id: "research",
    label: "Researcher or lab",
    hint: "Universities, labs, PhD scholars, biotech",
    Icon: FlaskConical,
    needs: [
      { label: "Analyse bulk or single-cell RNA-seq", division: "bio", service: "Bioinformatics & Computational Research", why: "Differential expression, single-cell clustering and cell-type annotation, and spatial transcriptomics." },
      { label: "Call variants or run GWAS", division: "bio", service: "Bioinformatics & Computational Research", why: "Whole-genome and exome variant calling, population structure and candidate gene identification." },
      { label: "Assemble a genome from long reads", division: "bio", service: "Bioinformatics & Computational Research", why: "Nanopore and PacBio assembly, scaffolding, annotation and quality assessment." },
      { label: "Profile a microbiome (metagenomics)", division: "bio", service: "Bioinformatics & Computational Research", why: "16S and shotgun metagenomic profiling and comparison across samples." },
      { label: "Automate our analysis pipeline", division: "bio", service: "Bioinformatics & Computational Research", why: "Reproducible Nextflow or Snakemake pipelines with automated QC and reporting." },
      { label: "Build a scientific database", division: "web", service: "Database Development", why: "Structured MySQL databases and web interfaces for scientific data." },
    ],
  },
  {
    id: "student",
    label: "Student",
    hint: "BSc, MSc or PhD project",
    Icon: GraduationCap,
    needs: [
      { label: "Guidance for my BSc project", division: "bio", service: "Academic Project Guidance (BSc / MSc / PhD)", why: "Topic selection, learning the core tools and a guided analysis on a manageable dataset." },
      { label: "Guidance for my MSc dissertation", division: "bio", service: "Academic Project Guidance (BSc / MSc / PhD)", why: "Dissertation design, analysis planning, result interpretation and report structure." },
      { label: "Support for my PhD research", division: "bio", service: "Academic Project Guidance (BSc / MSc / PhD)", why: "Study design, advanced analyses, reproducible pipelines and ongoing mentoring." },
      { label: "Training or a workshop", division: "bio", service: "Academic Project Guidance (BSc / MSc / PhD)", why: "One-to-one mentoring, training sessions and workshops on bioinformatics skills." },
    ],
  },
  {
    id: "ai",
    label: "Team in any industry",
    hint: "Operations, product or AI teams, in any sector",
    Icon: BrainCircuit,
    needs: [
      { label: "Predict outcomes from our data", division: "ai", service: "AI/ML & Automation", why: "Data-driven prediction systems and predictive analytics, built around your own data and sector, with specialist collaborators." },
      { label: "Automate a repetitive workflow", division: "ai", service: "AI/ML & Automation", why: "Workflow, process and data-processing automation, in any industry." },
      { label: "Explore an AI or ML idea", division: "ai", service: "AI/ML & Automation", why: "Custom AI/ML applications and intelligent decision-support tools." },
      { label: "See operations in a dashboard", division: "web", service: "Business Analytics", why: "Dashboards, data visualization and performance reporting." },
    ],
  },
  {
    id: "business",
    label: "Startup or business",
    hint: "Startups, SMEs, entrepreneurs",
    Icon: Rocket,
    needs: [
      { label: "A professional website", division: "web", service: "Website Development", why: "Corporate, business and portfolio websites and responsive web apps." },
      { label: "A database or internal tool", division: "web", service: "Database Development", why: "MySQL architecture, database-driven apps and information systems." },
      { label: "Dashboards and reporting", division: "web", service: "Business Analytics", why: "Business dashboards, data interpretation and analytical workflows." },
      { label: "Automate a business process", division: "ai", service: "AI/ML & Automation", why: "Process optimization and integration of intelligent tools." },
    ],
  },
];

const steps = ["Who you are", "What you need", "Your path"];

function PathGraphic({ from, mid, to }: { from: string; mid: string; to: string }) {
  return (
    <svg viewBox="0 0 320 210" className="w-full" role="img" aria-label={`${from}, then ${mid}, leads to ${to}`}>
      <path className="pf-draw" style={{ "--len": 330 } as React.CSSProperties} d="M40 40 C 40 110, 160 90, 160 112 S 280 120, 280 176" fill="none" stroke="#3b9bf5" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1" />
      {[{ x: 40, y: 40, t: from, d: 0.1 }, { x: 160, y: 112, t: mid, d: 0.5 }].map((n) => (
        <g key={n.t} className="pf-in" style={{ "--i": `${n.d}s` } as React.CSSProperties}>
          <circle cx={n.x} cy={n.y} r="8" fill="#2563eb" />
          <circle cx={n.x} cy={n.y} r="14" fill="none" stroke="#3b9bf5" strokeOpacity=".5" />
        </g>
      ))}
      <g className="pf-in" style={{ "--i": "1s" } as React.CSSProperties}>
        <circle className="pf-ping" cx="280" cy="176" r="10" fill="#2563eb" fillOpacity=".4" />
        <circle cx="280" cy="176" r="10" fill="#1d4ed8" />
        <path d="M275 176l4 4 7-8" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g fontFamily="inherit" fontSize="11" fill="#566a88">
        <text x="58" y="44">{from}</text>
        <text x="176" y="116">{mid.length > 24 ? mid.slice(0, 23) + "…" : mid}</text>
        <text x="280" y="202" textAnchor="end" fill="#0f2142" fontWeight="700">{to}</text>
      </g>
    </svg>
  );
}

export function PathFinder() {
  const [roleI, setRoleI] = useState<number | null>(null);
  const [needI, setNeedI] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null); // brief highlight before advancing
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const role = roleI === null ? null : roles[roleI];
  const need = role && needI !== null ? role.needs[needI] : null;
  const div = need ? divisions.find((d) => d.key === need.division)! : null;
  const step = need ? 3 : role ? 2 : 1;

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    timer.current = setTimeout(() => {
      if (step === 1) setRoleI(i); else setNeedI(i);
      setPicked(null);
    }, 320);
  };
  const reset = () => { if (timer.current) clearTimeout(timer.current); setRoleI(null); setNeedI(null); setPicked(null); };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-9">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />

      {/* progress */}
      <div className="relative mb-8">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-accent text-xs font-bold uppercase tracking-wider text-muted">Step {step} of 3 · {steps[step - 1]}</p>
          {step > 1 && (
            <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 font-accent text-sm font-semibold text-sky hover:text-sky-hover">
              <RotateCcw size={14} aria-hidden="true" /> Start over
            </button>
          )}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-soft" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step}>
          <div className="pf-bar h-full rounded-full transition-[width] duration-700 ease-out" style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      {step === 1 && (
        <div key="s1" className="relative">
          <h3 className="pf-in mb-4 text-xl">Which describes you best?</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {roles.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => choose(i)}
                style={{ "--i": `${0.08 + i * 0.09}s` } as React.CSSProperties}
                className={`pf-in group rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg ${picked === i ? "scale-[1.03] border-brand bg-brand/10 shadow-lg" : picked !== null ? "opacity-40" : "border-line bg-soft"}`}
              >
                <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-sky transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <r.Icon size={22} aria-hidden="true" />
                </span>
                <span className="block font-display text-lg font-bold">{r.label}</span>
                <span className="mt-1 block text-sm text-muted">{r.hint}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && role && (
        <div key="s2" className="relative">
          <h3 className="pf-in mb-1 text-xl">What do you need most?</h3>
          <p className="pf-in mb-4 text-sm text-muted" style={{ "--i": "0.05s" } as React.CSSProperties}>As a {role.label.toLowerCase()}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {role.needs.map((n, i) => (
              <button
                key={n.label}
                type="button"
                onClick={() => choose(i)}
                style={{ "--i": `${0.08 + i * 0.07}s` } as React.CSSProperties}
                className={`pf-in group flex items-center justify-between gap-3 rounded-2xl border p-5 text-left font-medium transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg ${picked === i ? "scale-[1.03] border-brand bg-brand/10 shadow-lg" : picked !== null ? "opacity-40" : "border-line bg-soft"}`}
              >
                {n.label}
                <ArrowRight size={16} className="shrink-0 text-sky transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && role && need && div && (
        <div key="s3" aria-live="polite" className="relative grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="pf-in eyebrow mb-2">Your best fit</p>
            <h3 className="pf-in text-2xl" style={{ "--i": "0.1s" } as React.CSSProperties}>{div.title}</h3>
            <p className="pf-in mt-3 text-muted" style={{ "--i": "0.2s" } as React.CSSProperties}>{need.why}</p>
            <div className="pf-in mt-6 flex flex-wrap gap-3" style={{ "--i": "0.4s" } as React.CSSProperties}>
              <Link href={`/contact?service=${encodeURIComponent(need.service)}`} className="group inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark">
                Start this enquiry <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link href={div.href} className="inline-flex items-center rounded-lg border border-ink/20 px-5 py-3 font-accent text-sm font-semibold hover:border-brand hover:text-sky">
                See the {div.short} page
              </Link>
            </div>
          </div>
          <div className={`rounded-2xl p-4 ${divisionTheme[div.key].soft}`}>
            <PathGraphic from={role.label.length > 16 ? role.label.split(" ")[0] : role.label} mid={need.label} to={div.short} />
          </div>
        </div>
      )}
    </div>
  );
}
