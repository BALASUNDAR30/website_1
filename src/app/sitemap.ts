import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { divisions } from "@/content/services";
import { projects } from "@/content/projects";
import { courses } from "@/content/courses";
import { articles } from "@/content/articles";
import { reviews } from "@/content/reviews";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about", "/services", ...divisions.map((d) => d.href), "/courses", "/privacy", "/terms", ...courses.flatMap((c) => [`/courses/${c.slug}`, ...c.basic.map((l) => `/courses/${c.slug}/${l.slug}`)]), ...(projects.length ? ["/projects"] : []),
    ...projects.map((p) => `/projects/${p.slug}`), ...(reviews.length ? ["/reviews"] : []), ...(articles.length ? ["/insights"] : []),
    ...articles.filter((a) => a.status === "published").map((a) => `/insights/${a.slug}`), "/contact",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
