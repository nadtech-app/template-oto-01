import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/toyotasaigon";
import { Header } from "@/components/sites/toyotasaigon/Header";
import { Footer } from "@/components/sites/toyotasaigon/Footer";

export const metadata: Metadata = {
  title: site.name,
  icons: { icon: site.favicon },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags -- 440KB source theme served as a static file */}
        <link rel="stylesheet" href="/sites/toyotasaigon/theme.css" />
      </head>
      <body>
        <script src="/demo-form.js" async />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
