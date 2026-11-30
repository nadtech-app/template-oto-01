import type { Metadata } from "next";
import "./globals.css";
import site from "@/data/site.json";
import { SiteHeader } from "@/components/sites/toyotasaigon/SiteHeader";
import { SiteFooter } from "@/components/sites/toyotasaigon/SiteFooter";

export const metadata: Metadata = { title: site.name, icons: { icon: site.favicon } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet"/></head><body suppressHydrationWarning className="font-sans"><SiteHeader/><div>{children}</div><SiteFooter/></body></html>;
}
