import fs from "fs";
import path from "path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content", "teme");

// Fajlovi koji počinju sa "_" (npr. _sablon.mdx) se ne objavljuju.
function fajlovi() {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"));
}

export function sveTeme() {
  return fajlovi()
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(DIR, f), "utf8"));
      return { slug: f.replace(/\.mdx$/, ""), ...data };
    })
    .sort((a, b) => String(b.azurirano).localeCompare(String(a.azurirano)));
}

export function tema(slug) {
  const fajl = path.join(DIR, `${slug}.mdx`);
  if (!fs.existsSync(fajl)) return null;
  const { data, content } = matter(fs.readFileSync(fajl, "utf8"));
  return { slug, meta: data, content };
}

export function poKategorijama() {
  const grupe = {};
  for (const t of sveTeme()) {
    (grupe[t.kategorija || "Ostalo"] ||= []).push(t);
  }
  return grupe;
}
