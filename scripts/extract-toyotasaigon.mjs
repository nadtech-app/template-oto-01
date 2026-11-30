// Usage: node scripts/extract-toyotasaigon.mjs <raw-html-dir>
// Turns crawled HTML into src/content/toyotasaigon/*.json; scripts/fonts saved under public/sites/toyotasaigon/.
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const [raw] = process.argv.slice(2);
const ORIGIN = "https://toyotasaigon.buffsite.com";
const OUT = "src/content/toyotasaigon";
const PUB = "public/sites/toyotasaigon";
await mkdir(`${OUT}/pages`, { recursive: true });
await mkdir(`${PUB}/js`, { recursive: true });
await mkdir(`${PUB}/assets`, { recursive: true });

const NAD = { phone: "0859571638", phoneDots: "0859.571.638", email: "nad.duyna@gmail.com", fb: "https://www.facebook.com/Saccapabha", zalo: "https://zalo.me/0859571638" };
const contact = (s) => s
  .replace(/\(\+84\)\s*909\.900\.141/g, NAD.phoneDots)
  .replace(/0909\.900\.141/g, NAD.phoneDots).replace(/0909900141/g, NAD.phone).replace(/09\.900\.141/g, NAD.phoneDots)
  .replace(/[\w.-]+@(?:gmail\.com|buffsite\.com)/g, NAD.email)
  .replace(/https?:\/\/(?:www\.)?facebook\.com\/[^"'\s<]*/g, NAD.fb)
  .replace(/https?:\/\/zalo\.me\/[^"'\s<]*/g, NAD.zalo)
  .replace(/https?:\/\/(?:www\.)?(?:youtube\.com|tiktok\.com|instagram\.com)\/[^"'\s<]*/g, NAD.fb)
  .replace(/Công Ty TNHH BUFF CORP/gi, "NAD Tech").replace(/3A ấp 55 xã Xuân Thới Sơn, TPHCM/gi, "nadtech.app").replace(/\.\.\/webfonts\//g, "/webfonts/").replace(/3A Ấp 55, Xã Xuân Thới Sơn, TP\.HCM/g, "nadtech.app");

const fetched = new Map();
async function localAsset(url, dir) {
  const abs = new URL(url, ORIGIN).href;
  if (fetched.has(abs)) return fetched.get(abs);
  const name = path.basename(new URL(abs).pathname);
  const local = `/sites/toyotasaigon/${dir}/${name}`;
  try {
    const r = await fetch(abs, { headers: { "User-Agent": "Mozilla/5.0" } });
    if (!r.ok) throw new Error(r.status);
    await writeFile(`public${local}`, Buffer.from(await r.arrayBuffer()));
  } catch (e) { console.warn("asset fail", abs, e.message); fetched.set(abs, abs); return abs; }
  fetched.set(abs, local);
  return local;
}
async function saveJs(code) {
  const name = createHash("sha1").update(code).digest("hex").slice(0, 12) + ".js";
  await writeFile(`${PUB}/js/${name}`, code);
  return `/sites/toyotasaigon/js/${name}`;
}
async function fixUrls(s) {
  // relative same-site paths -> absolute so the image localizer sees them; fonts downloaded now
  s = s.replace(/(src|href|data-src|srcset|content|poster)=(["'])\/(?!\/)/g, `$1=$2${ORIGIN}/`)
    .replace(/url\((["']?)\/(?!\/)/g, `url($1${ORIGIN}/`);
  for (const [m] of s.matchAll(/https?:\/\/[^"'\s)]+\.(?:woff2?|ttf|otf|eot)(?:\?[^"'\s)]*)?/gi)) s = s.replaceAll(m, await localAsset(m, "assets"));
  // internal page links -> relative
  return s.replace(new RegExp(`(href=["'])${ORIGIN.replace(/\./g, "\\.")}(?=[/"'])`, "g"), "$1").replace(/href=""/g, 'href="/"');
}

const index = [];
for (const f of (await readdir(raw)).filter((f) => f.endsWith(".html")).sort()) {
  let h = await readFile(path.join(raw, f), "utf8");
  const p = f === "index.html" ? "/" : "/" + f.replace(/__/g, "/");
  const head = h.slice(0, h.search(/<body/i));
  const bodyTag = h.match(/<body([^>]*)>/i);
  let body = h.slice(bodyTag.index + bodyTag[0].length, h.search(/<\/body>/i));
  const title = (head.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "").trim();
  const description = head.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)/i)?.[1] ?? "";
  const ogImage = head.match(/property=["']og:image["']\s+content=["']([^"']*)/i)?.[1] ?? "";
  const bodyClass = bodyTag[1].match(/class=["']([^"']*)/)?.[1] ?? "";
  const styles = [...head.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n");
  const scripts = [];
  for (const m of h.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/type=["']application\/ld\+json/i.test(m[1])) continue;
    const src = m[1].match(/src=["']([^"']+)/)?.[1];
    if (src) { if (!/oss\.maxcdn|googletagmanager|google-analytics/.test(src)) scripts.push(new URL(src, ORIGIN).origin === ORIGIN ? await localAsset(src.split("?")[0], "js") : src); }
    else if (m[2].trim()) scripts.push(await saveJs(contact(m[2]).replaceAll(ORIGIN, "")));
  }
  body = body.replace(/<script[\s\S]*?<\/script>/gi, "");
  const page = { path: p, title: contact(title), description: contact(description), ogImage: await fixUrls(ogImage.replace(/^\//, ORIGIN + "/")), bodyClass, styles: await fixUrls(contact(styles)), scripts, html: await fixUrls(contact(body)) };
  const file = f.replace(/\.html$/, "");
  await writeFile(`${OUT}/pages/${file}.json`, JSON.stringify(page));
  index.push({ path: p, file });
}
await writeFile(`${OUT}/index.json`, JSON.stringify(index, null, 2));
console.log(index.length, "pages");
