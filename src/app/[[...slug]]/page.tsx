import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, index } from "@/lib/toyotasaigon";
import { SiteBehavior } from "@/components/sites/toyotasaigon/SiteBehavior";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return index.map((e) => ({ slug: e.path === "/" ? [] : e.path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description || undefined,
    openGraph: { title: page.title, description: page.description, images: page.ogImage ? [page.ogImage] : [] },
    robots: { index: false, follow: false }, // source is noindex
  };
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <>
      <main dangerouslySetInnerHTML={{ __html: page.html }} />
      <SiteBehavior bodyClass={page.bodyClass} pageKey={page.pageKey} />
    </>
  );
}
