import type { Metadata } from "next";

export function pageMeta(title: string, description: string, path: string, noindex = false): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
    twitter: { title, description },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
