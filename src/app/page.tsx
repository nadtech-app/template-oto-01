import type { Metadata } from "next";
import { PageView } from "@/components/sites/toyotasaigon/PageView";
import { pageForPath } from "@/lib/data";

export const metadata: Metadata = { title: "Toyota Sài Gòn" };
export default function HomePage() { const page=pageForPath("/"); return page?<PageView page={page}/>:null; }
