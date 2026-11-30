import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageView } from "@/components/sites/toyotasaigon/PageView";
import { pages, pageForPath } from "@/lib/data";

type Props = {params:Promise<{slug:string}>};
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.filter((p) => p.path.split("/").filter(Boolean).length === 1).map((p) => ({ slug: p.path.slice(1).replace(/\.html$/, "") }));
}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=pageForPath(`/${slug}.html`);return p?{title:p.title,description:p.description||undefined}:{};}
export default async function Page({params}:Props){const {slug}=await params;const page=pageForPath(`/${slug}.html`);if(!page)notFound();return <PageView page={page}/>;}
