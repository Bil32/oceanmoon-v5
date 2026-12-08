/* Ocean Moon — site interactions */
(function () {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- Header: solid on scroll ---------- */
  const header = $(".site-header");
  const onScroll = () => header && header.classList.toggle("solid", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */
  const burger = $(".burger");
  const scrim = $(".nav-scrim");
  const closeNav = () => document.body.classList.remove("nav-open");
  if (burger) burger.addEventListener("click", () => document.body.classList.toggle("nav-open"));
  if (scrim) scrim.addEventListener("click", closeNav);
  $$(".nav a.navlink").forEach(a => a.addEventListener("click", (e) => {
    // let mega parents toggle on mobile instead of navigating placeholder links
    closeNav();
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeNav(); closeModal(); } });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("in"));
  }

  /* ---------- Stat counters ---------- */
  const counters = $$("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const dur = 1400; const start = performance.now();
        const step = (t) => {
          const p = Math.min((t - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target % 1 ? (target * eased).toFixed(1) : Math.round(target * eased);
          el.textContent = val + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(c => co.observe(c));
  }

  /* ---------- FAQ accordion ---------- */
  $$(".faq-q").forEach(q => q.addEventListener("click", () => {
    const item = q.closest(".faq-item");
    const open = item.classList.contains("open");
    // optional: close siblings
    $$(".faq-item", item.parentElement).forEach(i => { i.classList.remove("open"); $(".faq-a", i).style.maxHeight = null; });
    if (!open) { item.classList.add("open"); const a = $(".faq-a", item); a.style.maxHeight = a.scrollHeight + "px"; }
  }));

  /* ---------- Quote modal ---------- */
  const scrimEl = $("#quoteModal");
  function openModal(product) {
    if (!scrimEl) return;
    const pf = $("#qm-product", scrimEl);
    if (pf && product) pf.value = product;
    scrimEl.classList.add("open");
    document.body.style.overflow = "hidden";
    const first = $("input, select, textarea", scrimEl); if (first) setTimeout(() => first.focus(), 250);
  }
  function closeModal() {
    if (!scrimEl || !scrimEl.classList.contains("open")) return;
    scrimEl.classList.remove("open");
    document.body.style.overflow = "";
  }
  window.OceanMoon = { openQuote: openModal, closeQuote: closeModal };

  $$("[data-quote]").forEach(b => b.addEventListener("click", (e) => {
    e.preventDefault();
    openModal(b.getAttribute("data-quote") || "");
  }));
  if (scrimEl) {
    $$("[data-close]", scrimEl).forEach(b => b.addEventListener("click", closeModal));
    scrimEl.addEventListener("click", e => { if (e.target === scrimEl) closeModal(); });
  }

  $$("form[data-enquiry]").forEach(form => form.addEventListener("submit", async e => {
    e.preventDefault(); if (!form.reportValidity()) return;
    const status = $(".quote-status", form), btn = $("button[type=submit]", form);
    btn.disabled = true; status.textContent = "Sending…";
    try { const r = await fetch(form.action, {method:"POST",body:new FormData(form)}); const data=await r.json(); if(!r.ok || !data.ok) throw new Error(data.message || "Unable to send"); status.textContent="Your request was accepted for email delivery. Thank you."; form.reset(); } catch(err) { status.textContent="Unable to send your request. Please try again or email business@oceanmoontrade.com. Local previews cannot send email."; } finally {btn.disabled=false;}
  }));
  /* ---------- Footer year ---------- */
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
