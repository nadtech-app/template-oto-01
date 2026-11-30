import { notFound } from "next/navigation";
import { PageView } from "@/components/sites/toyotasaigon/PageView";
import { pages, pageForPath } from "@/lib/data";

export const dynamicParams=false;
export function generateStaticParams() {
  return pages.filter((p) => p.path.startsWith("/author/")).map((p) => ({ slug: p.path.split("/").at(-1)!.replace(/\.html$/, "") }));
}
export default async function AuthorPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const page=pageForPath(`/author/${slug}.html`);if(!page)notFound();return <PageView page={page}/>;}
