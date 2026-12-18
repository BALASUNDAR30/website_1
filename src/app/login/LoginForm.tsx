"use client";
import { useActionState } from "react";
import { Loader2, Mail } from "lucide-react";
import { sendLoginLink, type LoginState } from "./actions";

const initial: LoginState = { ok: false, message: "" };

export function LoginForm({ next, disabled = false }: { next: string; disabled?: boolean }) {
  const [state, action, pending] = useActionState(sendLoginLink, initial);
  return (
    <form action={action} className="space-y-4" noValidate>
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className="mb-1.5 block font-accent text-sm font-semibold">Email address</label>
        <input id="email" name="email" type="email" disabled={disabled} autoComplete="email" required className="w-full rounded-lg border border-line bg-surface px-4 py-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" placeholder="you@example.com" />
      </div>
      <button type="submit" disabled={pending || disabled} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60">
        {pending ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Mail size={16} aria-hidden="true" />}
        {pending ? "Sending…" : "Email me a login link"}
      </button>
      <p role="status" aria-live="polite" className={`text-sm ${state.ok ? "text-teal-ink" : "text-red-600"}`}>{state.message}</p>
    </form>
  );
}
