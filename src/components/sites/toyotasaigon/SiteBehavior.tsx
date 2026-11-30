"use client";

import { useEffect } from "react";
import { Carousel } from "@fancyapps/ui/dist/carousel/carousel.js";
import { Arrows } from "@fancyapps/ui/dist/carousel/carousel.arrows.js";
import { Dots } from "@fancyapps/ui/dist/carousel/carousel.dots.js";
import { Autoplay } from "@fancyapps/ui/dist/carousel/carousel.autoplay.js";
import { Lazyload } from "@fancyapps/ui/dist/carousel/carousel.lazyload.js";
import { Thumbs } from "@fancyapps/ui/dist/carousel/carousel.thumbs.js";
import { Fancybox } from "@fancyapps/ui/dist/fancybox/fancybox.js";

// Port of the source theme's home.js (jQuery + Bootstrap) onto injected server markup.
// Pages are full loads (plain <a>), so this runs once per page.
export function SiteBehavior({ bodyClass, pageKey }: { bodyClass: string; pageKey: string }) {
  useEffect(() => {
    const body = document.body;
    if (bodyClass) body.classList.add(bodyClass);
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

    // carousels (same options as source)
    const carousels: { destroy: () => void }[] = [];
    $(".f-carousel").forEach((el) => {
      if (el.classList.contains("f-banner"))
        carousels.push(Carousel(el, { infinite: true, Dots: true, transition: "crossfade", Autoplay: { autoStart: false, showProgressbar: false, timeout: 5000 } }, { Autoplay, Lazyload, Arrows, Dots }).init());
      else if (el.classList.contains("f-product") || el.classList.contains("f-news"))
        carousels.push(Carousel(el, { slidesPerPage: 1, center: false, Dots: true }, { Arrows, Dots }).init());
    });
    const gallery = document.getElementById("f-gallery");
    if (pageKey === "productdetail" && gallery) {
      const vertical = !!document.querySelector(".product-gallery.thumbs-vertical");
      carousels.push(
        Carousel(gallery, {
          transition: "slide",
          Thumbs: { type: "classic", Carousel: { slidesPerPage: "auto", dragFree: false, vertical: false, center: (c: { getTotalSlideDim: () => number; getViewportDim: () => number }) => c.getTotalSlideDim() > c.getViewportDim() } },
          breakpoints: { "(min-width: 992px)": { Thumbs: { Carousel: { vertical } } } },
        }, { Thumbs, Lazyload, Arrows }).init(),
      );
    }
    Fancybox.bind("[data-fancybox]");

    // long content "show more"
    $(".wrap-content").forEach((w) => {
      if (w.offsetHeight && w.offsetHeight < (parseInt(w.dataset.height ?? "") || 400)) {
        w.querySelector(".detail-content")?.classList.remove("max-height-content");
        w.querySelector(".show-more")?.remove();
      }
    });

    // scroll: back-to-top + fixed header
    const backTop = document.getElementById("back-top");
    const onScroll = () => {
      if (backTop) backTop.style.display = scrollY > 100 ? "block" : "none";
      body.classList.toggle("header-fixed", scrollY > 600);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // modals (Bootstrap-compatible classes so theme.css styles them)
    let backdrop: HTMLDivElement | null = null;
    const openModal = (id: string, productName?: string) => {
      const m = document.getElementById(id);
      if (!m) return;
      if (productName !== undefined) {
        const f = m.querySelector<HTMLInputElement>('[data-field="productname"]');
        if (f) f.value = productName;
      }
      backdrop = Object.assign(document.createElement("div"), { className: "modal-backdrop fade show" });
      body.append(backdrop);
      body.classList.add("modal-open");
      m.style.display = "block";
      requestAnimationFrame(() => m.classList.add("show"));
    };
    const closeModal = (m: HTMLElement) => {
      m.classList.remove("show");
      m.style.display = "none";
      body.classList.remove("modal-open");
      backdrop?.remove();
    };
    const toggleMenu = () => {
      const menu = document.getElementById("navbarMenu");
      const open = !menu?.classList.contains("show");
      menu?.classList.toggle("show", open);
      body.classList.toggle(`navbar-collapse-${menu?.dataset.position ?? "left"}`, open);
      if (!open) body.classList.remove("navbar-collapse-left", "navbar-collapse-right");
    };

    // shortcut: forms validate then confirm locally (no backend, per "local JSON only"); wire an API route to actually receive leads.
    const submit = (form: Element, okMsg: string) => {
      const missing = $<HTMLInputElement>("[data-required='1']", form).find((i) => !i.value.trim());
      if (missing) {
        alert(`Vui lòng nhập ${missing.dataset.title ?? ""}`);
        missing.focus();
        return;
      }
      alert(okMsg);
      $<HTMLInputElement>("[data-field]", form).forEach((i) => (i.value = ""));
      const m = form.closest<HTMLElement>(".modal");
      if (m) closeModal(m);
    };

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const hit = (s: string) => t.closest<HTMLElement>(s);
      let el: HTMLElement | null;
      if ((el = hit(".navbar-nav .nav-link>i")) && innerWidth < 1200) {
        e.preventDefault();
        el.closest("li")?.classList.toggle("show");
      } else if ((el = hit(".nav-filter .nav-link>i"))) {
        e.preventDefault();
        el.closest(".nav-item")?.classList.toggle("show");
      } else if (hit('[data-bs-toggle="collapse"][data-bs-target="#navbarMenu"]')) toggleMenu();
      else if ((el = hit(".modal")) && (hit('[data-bs-dismiss="modal"]') || t === el)) closeModal(el);
      else if (hit("#back-top .btn")) scrollTo({ top: 0, behavior: "smooth" });
      else if (hit(".btn-testdrive")) openModal("modalTestDrive");
      else if ((el = hit(".product-item .btn-booking"))) openModal("modalBooking", el.closest<HTMLElement>(".product-item")?.dataset.name?.trim());
      else if (hit(".product-info .btn-booking")) openModal("modalBooking", document.querySelector(".page-title")?.textContent?.trim());
      else if (hit(".btn-booking")) openModal("modalBooking");
      else if (hit(".plugin-btn-pricequote")) {
        e.preventDefault();
        openModal("modalBooking");
      }
      else if ((el = hit(".wrap-content .show-more .btn"))) {
        const target = el.dataset.target && document.querySelector(el.dataset.target);
        el.closest(".show-more")?.remove();
        if (target) target.querySelector(".detail-content")?.classList.remove("max-height-content");
      } else if ((el = hit(".modal .btn-sent, .box-booking .btn-sent"))) submit(el.closest(".form-booking, .form-testdrive, .box-booking")!, "Đăng ký thành công. Chúng tôi sẽ liên hệ với bạn ngay");
      else if ((el = hit(".contact-form .btn-primary, .box-form-contact .btn-primary"))) submit(el.closest(".contact-form, .box-form-contact")!, "Gửi liên hệ thành công. Chúng tôi sẽ liên hệ với bạn ngay");
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      removeEventListener("scroll", onScroll);
      carousels.forEach((c) => c.destroy());
      Fancybox.unbind("[data-fancybox]");
      if (bodyClass) body.classList.remove(bodyClass);
    };
  }, [bodyClass, pageKey]);

  return null;
}
