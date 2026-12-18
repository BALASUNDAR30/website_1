import fs from "node:fs";
import path from "node:path";

/** Finds public/<name>.(jpg|jpeg|png|webp) at build/render time; null if absent. */
function find(name: string): string | null {
  for (const ext of ["jpg", "jpeg", "png", "webp"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", `${name}.${ext}`))) return `/${name}.${ext}`;
  }
  return null;
}

export const profileImage = () => find("profile");
export const heroImage = () => find("hero");
export const coverImage = () => find("cover");
