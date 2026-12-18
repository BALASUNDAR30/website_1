import Image from "next/image";
import Link from "next/link";
import { coverImage } from "@/lib/images";
import { Mail, MessageCircle } from "lucide-react";
import { hasGithub, hasRealEmail, hasYoutube, site, nav, whatsappLink } from "@/content/site";
import { divisions } from "@/content/services";
import { Logo } from "./Logo";

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

export function Footer() {
  const pages = nav.filter((n) => !n.children);
  const cover = coverImage();
  return (
    <footer className="relative isolate overflow-hidden bg-navy text-slate-200">
      {cover && (
        <>
          {/* decorative blurred cover; overlay keeps text legible */}
          <Image src={cover} alt="" fill sizes="100vw" quality={60} className="-z-20 scale-110 object-cover blur-[10px] saturate-150" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/80 via-navy/85 to-navy/92" aria-hidden="true" />
        </>
      )}
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.2fr_1.6fr_0.6fr_1fr]">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-left text-sm leading-relaxed text-slate-200">{site.description}</p>
        </div>
        <div>
          <h2 className="mb-4 font-accent text-sm font-bold uppercase tracking-wider !text-white">Services</h2>
          <ul className="space-y-2 text-sm">
            {divisions.map((d) => (
              <li key={d.slug}>
                <Link href={d.href} className="whitespace-nowrap hover:text-white">{d.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-accent text-sm font-bold uppercase tracking-wider !text-white">Pages</h2>
          <ul className="space-y-2 text-sm">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:text-white">{p.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="hover:text-white">Services</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-accent text-sm font-bold uppercase tracking-wider !text-white">Connect</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                <LinkedInIcon /> LinkedIn
              </a>
            </li>
            {hasGithub && (
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                  <GithubIcon /> GitHub
                </a>
              </li>
            )}
            {hasYoutube && (
              <li>
                <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                  <YoutubeIcon /> YouTube
                </a>
              </li>
            )}
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                <MessageCircle size={18} aria-hidden="true" /> WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} aria-hidden="true" />
              {hasRealEmail ? (
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              ) : (
                <Link href="/contact" className="hover:text-white">Use the contact form</Link>
              )}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-slate-300 sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex gap-4"><Link href="/privacy" className="hover:text-white">Privacy</Link><Link href="/terms" className="hover:text-white">Terms</Link></p>
        </div>
      </div>
    </footer>
  );
}
