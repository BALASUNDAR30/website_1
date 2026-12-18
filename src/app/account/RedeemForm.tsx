"use client";
import { useActionState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import { redeemCode, type RedeemState } from "./actions";

const initial: RedeemState = { ok: false, message: "" };

export function RedeemForm() {
  const [state, action, pending] = useActionState(redeemCode, initial);
  return (
    <form action={action} className="space-y-3" noValidate>
      <label htmlFor="code" className="block font-accent text-sm font-semibold">Access code</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input id="code" name="code" autoComplete="off" spellCheck={false} placeholder="XXXX-XXXX-XXXX" maxLength={20} className="w-full rounded-lg border border-line bg-surface px-4 py-3 font-mono uppercase tracking-wider outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" />
        <button type="submit" disabled={pending} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60">
          {pending ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <KeyRound size={16} aria-hidden="true" />} Unlock
        </button>
      </div>
      <p role="status" aria-live="polite" className={`text-sm ${state.ok ? "text-teal-ink" : "text-red-600"}`}>{state.message}</p>
    </form>
  );
}
