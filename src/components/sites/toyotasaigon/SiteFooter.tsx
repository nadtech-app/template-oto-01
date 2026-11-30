import Link from "next/link";
import site from "@/data/site.json";

export function SiteFooter() {
  return <footer className="mt-16 bg-[#151a20] text-white">
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
      <div><img src={site.logo} alt={site.name} className="mb-4 h-12 w-auto object-contain"/><p className="text-sm leading-6 text-white/75">Đại lý Toyota chính hãng tại Thành phố Hồ Chí Minh. Tư vấn, báo giá và hỗ trợ khách hàng.</p></div>
      <div><h2 className="mb-3 font-semibold">Liên kết</h2><div className="grid gap-2 text-sm text-white/75">{site.nav.map((item)=><Link key={item.href} href={item.href}>{item.title}</Link>)}</div></div>
      <div><h2 className="mb-3 font-semibold">Liên hệ</h2><a href={`tel:${site.phone}`} className="text-lg font-bold text-white">{site.phone}</a><p className="mt-2 text-sm text-white/75">Tư vấn mua xe và nhận báo giá</p></div>
    </div>
    <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/70">© {new Date().getFullYear()} {site.name}. Design &amp; development by <a href="https://nadtech.app/" className="text-white underline">NAD</a>.</div>
  </footer>;
}
