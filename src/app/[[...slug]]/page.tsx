import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, index } from "@/lib/toyotasaigon";
import { SiteScripts } from "@/components/sites/toyotasaigon/SiteScripts";

export const dynamicParams = false;

export function generateStaticParams() {
  return index.map((e) => ({ slug: e.path === "/" ? [] : e.path.slice(1).split("/") }));
}

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  return { title: page.title, description: page.description, openGraph: page.ogImage ? { images: [page.ogImage] } : undefined };
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <style suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.styles }} />
      <div suppressHydrationWarning style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: page.html }} />
      <SiteScripts scripts={page.scripts} bodyClass={page.bodyClass} />
    </>
  );
}
