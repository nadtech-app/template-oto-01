import pagesJson from "@/data/pages.json";
import type { PageData } from "@/components/sites/toyotasaigon/PageView";

export const pages = pagesJson as PageData[];
export const pageForPath = (path: string) => pages.find((page) => page.path === path);
