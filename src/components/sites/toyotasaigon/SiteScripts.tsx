"use client";
import { useEffect } from "react";

// Runs the source theme's jQuery scripts in their original order (innerHTML never executes scripts).
export function SiteScripts({ scripts, bodyClass }: { scripts: string[]; bodyClass: string }) {
  useEffect(() => {
    document.body.className = bodyClass;
    let cancelled = false;
    const added: HTMLScriptElement[] = [];
    (async () => {
      for (const src of scripts) {
        if (cancelled) return;
        await new Promise<void>((done) => {
          const s = document.createElement("script");
          s.src = src;
          s.onload = s.onerror = () => done();
          document.body.appendChild(s);
          added.push(s);
        });
      }
      // theme init is bound to DOMContentLoaded/load, which already fired
      if (!cancelled) { document.dispatchEvent(new Event("DOMContentLoaded")); window.dispatchEvent(new Event("load")); }
    })();
    return () => { cancelled = true; added.forEach((s) => s.remove()); };
  }, [scripts, bodyClass]);
  return null;
}
