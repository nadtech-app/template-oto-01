import index from "@/content/toyotasaigon/index.json";
import site from "@/content/toyotasaigon/site.json";
import fs from "node:fs";
import path from "node:path";

export type Page = {
  path: string;
  title: string;
  description: string;
  ogImage: string;
  bodyClass: string;
  pageKey: string;
  html: string;
};

export { index, site };

export function getPage(slug: string[] = []): Page | undefined {
  const p = "/" + slug.map(decodeURIComponent).join("/");
  const entry = index.find((e) => e.path === p);
  if (!entry) return undefined;
  const file = path.join(process.cwd(), "src/content/toyotasaigon/pages", `${entry.file}.json`);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
