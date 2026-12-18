import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex min-w-0 items-center gap-2 sm:shrink-0 sm:gap-3" aria-label={`${site.name} home`}>
      <span className={light ? "rounded-lg bg-white px-2 py-1" : ""}>
        <Image src="/logo.png" alt="" width={1348} height={641} priority className="h-8 w-auto max-w-none shrink-0 sm:h-9" />
      </span>
      <span className="min-w-0 leading-tight sm:whitespace-nowrap">
        <span className={`block font-display text-[0.92rem] font-extrabold sm:text-[1.05rem] ${light ? "text-white" : "text-ink"}`}>
          {site.name}
        </span>
        <span className={`block font-accent text-[0.6rem] font-semibold uppercase tracking-[0.1em] sm:text-[0.68rem] sm:tracking-[0.14em] ${light ? "text-slate-400" : "text-muted"}`}>
          Code-Minded Researcher
        </span>
      </span>
    </Link>
  );
}
