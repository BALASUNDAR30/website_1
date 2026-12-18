"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, X } from "lucide-react";
import { fallback, greeting, match, topics, type ChatLink } from "@/content/chatbot";

type Msg = { from: "bot" | "user"; text: string; links?: ChatLink[] };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: greeting }]);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(text: string, topicId?: string) {
    const t = topicId ? topics.find((x) => x.id === topicId) ?? fallback : match(text);
    setMsgs((m) => [...m, { from: "user", text }, { from: "bot", text: t.answer, links: t.links }]);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim().slice(0, 300);
    if (!text) return;
    setInput("");
    ask(text);
  }

  const linkCls = "rounded-full border border-brand/30 bg-surface px-3 py-1 text-xs font-semibold text-sky hover:bg-brand hover:text-white";

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Quick help assistant" className="fixed bottom-24 right-4 z-50 flex max-h-[min(34rem,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl sm:right-6">
          <div className="flex items-center justify-between bg-navy px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-bold">Quick help</p>
              <p className="text-xs text-slate-300">Automated assistant, not a person</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded p-1 hover:bg-surface/10"><X size={18} /></button>
          </div>
          <div ref={logRef} className="flex-1 space-y-3 overflow-y-auto bg-soft p-4" role="log" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "text-right" : ""}>
                <p className={`inline-block max-w-[88%] rounded-2xl px-3.5 py-2 text-left text-sm ${m.from === "user" ? "bg-brand text-white" : "border border-line bg-surface text-ink"}`}>{m.text}</p>
                {m.links && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.links.map((l) =>
                      l.href.startsWith("http") ? (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{l.label}</a>
                      ) : (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={linkCls}>{l.label}</Link>
                      ),
                    )}
                  </div>
                )}
              </div>
            ))}
            <div className="flex flex-wrap gap-2 pt-1">
              {topics.map((t) => (
                <button key={t.id} type="button" onClick={() => ask(t.label, t.id)} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-brand hover:text-sky">{t.label}</button>
              ))}
            </div>
          </div>
          <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
            <label className="sr-only" htmlFor="chat-input">Type your question</label>
            <input id="chat-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={300} placeholder="Type your question" className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2 text-sm outline-none focus:border-brand" />
            <button type="submit" aria-label="Send" className="rounded-lg bg-brand px-3 text-white hover:bg-brand-dark"><Send size={16} /></button>
          </form>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close quick help" : "Open quick help"}
        className="fixed bottom-6 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-xl transition-transform hover:scale-105 sm:right-6"
      >
        {open ? <X size={24} /> : <Bot size={26} />}
      </button>
    </>
  );
}
