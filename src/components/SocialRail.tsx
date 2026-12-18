import { Mail, MessageCircle } from "lucide-react";
import { hasGithub, hasRealEmail, hasRealInstagram, hasYoutube, site, whatsappLink } from "@/content/site";

const icon = { width: 20, height: 20, "aria-hidden": true } as const;

const allLinks = [
  {
    label: "Chat on WhatsApp",
    href: whatsappLink(),
    color: "hover:bg-[#25D366]",
    icon: <MessageCircle {...icon} />,
  },
  {
    label: "LinkedIn",
    href: site.linkedin,
    color: "hover:bg-[#0A66C2]",
    icon: (
      <svg {...icon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    show: hasRealInstagram,
    href: site.instagram,
    color: "hover:bg-[#E1306C]",
    icon: (
      <svg {...icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    show: hasGithub,
    href: site.github,
    color: "hover:bg-[#24292f]",
    icon: (
      <svg {...icon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.82 1.19 3.08 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    show: hasYoutube,
    href: site.youtube,
    color: "hover:bg-[#FF0000]",
    icon: (
      <svg {...icon} viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
      </svg>
    ),
  },
  {
    label: "Email me",
    show: hasRealEmail,
    href: `mailto:${site.email}`,
    color: "hover:bg-brand",
    icon: <Mail {...icon} />,
  },
];

// Never show a sample email or a generic Instagram address.
const links = allLinks.filter((l) => (l as { show?: boolean }).show !== false);

export function SocialRail() {
  return (
    <nav
      aria-label="Social and contact links"
      className="fixed bottom-6 left-4 z-40 flex gap-2 md:bottom-auto md:left-auto md:right-0 md:top-1/2 md:-translate-y-1/2 md:flex-col md:gap-0 md:overflow-hidden md:rounded-l-xl md:shadow-lg"
    >
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target={l.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={l.label}
          title={l.label}
          className={`flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-md transition-colors md:rounded-none md:shadow-none ${l.color}`}
        >
          {l.icon}
        </a>
      ))}
    </nav>
  );
}
