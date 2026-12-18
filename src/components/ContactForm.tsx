"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { serviceOptions, validate, type ContactPayload, type FieldErrors } from "@/lib/contact-schema";

const empty: ContactPayload = { name: "", email: "", organization: "", country: "", service: "", title: "", description: "", timeline: "", additional: "", website: "" };

export function ContactForm({ fallbackEmail, whatsappNumber }: { fallbackEmail: string; whatsappNumber: string }) {
  const params = useSearchParams();
  const preset = params.get("service") ?? "";
  const course = params.get("course") ?? "";
  const [v, setV] = useState<ContactPayload>({ ...empty, service: (serviceOptions as readonly string[]).includes(preset) ? preset : "", title: course.slice(0, 120) });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const set = (k: keyof ContactPayload) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setState("idle");
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setState("success");
        setV(empty);
      } else {
        if (data.errors) setErrors(data.errors);
        setMessage(data.error || "Something went wrong. Please try again.");
        setState("error");
      }
    } catch {
      setMessage("Network error. Please check your connection and try again.");
      setState("error");
    }
  }

  // If the form cannot deliver, the visitor's enquiry is carried over to WhatsApp instead of being lost.
  const waText = [
    "Hello, I would like to discuss a project.",
    v.name && `Name: ${v.name}`, v.email && `Email: ${v.email}`, v.organization && `Organization: ${v.organization}`,
    v.service && `Service: ${v.service}`, v.title && `Project: ${v.title}`, v.timeline && `Timeline: ${v.timeline}`,
    v.description && `Details: ${v.description}`,
  ].filter(Boolean).join("\n");
  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText.slice(0, 1500))}`;

  if (state === "success") {
    return (
      <div role="status" className="rounded-2xl border border-teal/40 bg-teal/5 p-8 text-center">
        <CheckCircle2 size={44} className="mx-auto text-teal" aria-hidden="true" />
        <h2 className="mt-4 text-2xl">Thank you. Your enquiry has been sent.</h2>
        <p className="mt-2 text-muted">I will review your project details and respond by email.</p>
        <button type="button" onClick={() => setState("idle")} className="mt-6 font-accent text-sm font-semibold text-sky hover:underline">Send another enquiry</button>
      </div>
    );
  }

  const input = "w-full rounded-lg border bg-surface px-4 py-3 outline-none transition-colors focus:border-brand";
  const field = (k: keyof ContactPayload, label: string, opts: { required?: boolean; type?: string; textarea?: boolean; rows?: number; auto?: string } = {}) => (
    <div>
      <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold">
        {label}{opts.required && <span className="text-red-600" aria-hidden="true"> *</span>}
      </label>
      {opts.textarea ? (
        <textarea id={`f-${k}`} rows={opts.rows ?? 4} value={v[k] ?? ""} onChange={set(k)} required={opts.required} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className={`${input} ${errors[k] ? "border-red-500" : "border-line"}`} />
      ) : (
        <input id={`f-${k}`} type={opts.type ?? "text"} autoComplete={opts.auto} value={v[k] ?? ""} onChange={set(k)} required={opts.required} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} className={`${input} ${errors[k] ? "border-red-500" : "border-line"}`} />
      )}
      {errors[k] && <p id={`e-${k}`} className="mt-1 text-sm text-red-600">{errors[k]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Project enquiry form">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Full Name", { required: true, auto: "name" })}
        {field("email", "Professional Email", { required: true, type: "email", auto: "email" })}
        {field("organization", "Organization", { auto: "organization" })}
        {field("country", "Country", { required: true, auto: "country-name" })}
      </div>
      <div>
        <label htmlFor="f-service" className="mb-1.5 block text-sm font-semibold">Service Required<span className="text-red-600" aria-hidden="true"> *</span></label>
        <select id="f-service" value={v.service} onChange={set("service")} required aria-invalid={!!errors.service} aria-describedby={errors.service ? "e-service" : undefined} className={`${input} ${errors.service ? "border-red-500" : "border-line"}`}>
          <option value="">Select a service</option>
          {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {errors.service && <p id="e-service" className="mt-1 text-sm text-red-600">{errors.service}</p>}
      </div>
      {field("title", "Project Title", { required: true })}
      {field("description", "Project Description", { required: true, textarea: true, rows: 5 })}
      {field("timeline", "Expected Timeline")}
      {field("additional", "Additional Information", { textarea: true, rows: 3 })}

      {/* honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={v.website ?? ""} onChange={set("website")} /></label>
      </div>

      {state === "error" && (
        <div role="alert" className="flex flex-wrap gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle size={20} className="shrink-0" aria-hidden="true" />
          <p>
            {message}
            {fallbackEmail && <> You can also write to <a className="font-semibold underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.</>}
          </p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="ml-auto shrink-0 self-center rounded-lg bg-[#25D366] px-4 py-2 font-accent text-sm font-semibold text-white hover:opacity-90">Send on WhatsApp</a>
        </div>
      )}

      <button type="submit" disabled={state === "sending"} className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 font-accent text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60">
        {state === "sending" && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
        {state === "sending" ? "Sending..." : "Submit Enquiry"}
      </button>
      <p className="text-xs text-muted">
        Privacy notice: the details you submit are used only to respond to your enquiry and are sent to me by email. I do not sell or share them. Required fields are marked *.
      </p>
    </form>
  );
}
