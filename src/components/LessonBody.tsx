import { Info } from "lucide-react";
import type { Block } from "@/content/courses";

export function LessonBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-ink/85">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i}>{b.x}</p>;
          case "h":
            return <h2 key={i} className="!mt-10 text-2xl">{b.x}</h2>;
          case "ul":
            return (
              <ul key={i} className="space-y-2 pl-1">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            );
          case "code":
            return (
              <pre key={i} tabIndex={0} className="overflow-x-auto rounded-xl bg-navy p-5 text-sm leading-relaxed text-blue-50" aria-label={b.lang ? `${b.lang} code example` : "Code example"}>
                <code>{b.x}</code>
              </pre>
            );
          case "note":
            return (
              <div key={i} className="flex gap-3 rounded-xl border border-brand/20 bg-brand/5 p-4 text-base">
                <Info size={20} className="mt-0.5 shrink-0 text-sky" aria-hidden="true" />
                <p className="!text-left">{b.x}</p>
              </div>
            );
        }
      })}
    </div>
  );
}
