import Link from "next/link";
import { Phone } from "lucide-react";
import site from "@/data/site.json";

export function SiteHeader() {
  return <header className="border-b border-gray-200 bg-white">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-3">
      <Link href="/" aria-label={site.name}><img src={site.logo} alt={site.name} className="h-12 w-auto object-contain" /></Link>
      <nav className="hidden items-center gap-6 lg:flex" aria-label="Điều hướng chính">
        {site.nav.map((item) => <div key={item.href} className="group relative py-3">
          <Link href={item.href} className="text-sm font-semibold text-gray-800 hover:text-red-700">{item.title}</Link>
          {item.children?.length > 0 && <div className="invisible absolute left-0 top-full z-20 grid w-[540px] grid-cols-2 gap-2 rounded-xl border bg-white p-3 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
            {item.children.map((child) => <Link key={child.href} href={child.href} className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50">{child.img && <img src={child.img} alt="" className="size-14 object-contain" />}<span>{child.title}</span></Link>)}
          </div>}
        </div>)}
        <a className="flex items-center gap-2 rounded-full bg-red-700 px-4 py-2 text-white" href={`tel:${site.phone}`}><Phone size={16}/>{site.phone}</a>
      </nav>
      <details className="relative lg:hidden"><summary className="cursor-pointer list-none rounded border px-3 py-2" aria-label="Mở điều hướng">☰</summary><nav className="absolute right-0 top-full z-20 mt-2 grid min-w-64 gap-1 rounded-xl border bg-white p-3 shadow-xl">{site.nav.map((item)=><div key={item.href}><Link className="block p-2 font-semibold" href={item.href}>{item.title}</Link>{item.children?.length>0&&<div className="grid grid-cols-2">{item.children.map((child)=><Link key={child.href} href={child.href} className="p-2 text-sm">{child.title}</Link>)}</div>}</div>)}<a href={`tel:${site.phone}`} className="p-2 text-red-700">{site.phone}</a></nav></details>
    </div>
  </header>;
}
