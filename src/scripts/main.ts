const $ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) =>
  root.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(s),
];
const press = (chips: HTMLElement[], on: HTMLElement) =>
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === on)));

/* Pemilih kontak WhatsApp: data-wa-pick="teks" (kosong = teks bawaan tiap kontak).
   Tanpa JS, tautannya tetap jalan ke #kontak. */
const dlg = $<HTMLDialogElement>("#pick")!;
const opts = $$<HTMLAnchorElement>("#pick-list .opt");
const defaults = opts.map((a) => a.href);
document.addEventListener("click", (e) => {
  const t = (e.target as Element).closest<HTMLElement>("[data-wa-pick]");
  if (!t) return;
  e.preventDefault();
  const text = t.dataset.waPick;
  opts.forEach((a, i) => {
    a.href = text ? `https://wa.me/${a.dataset.number}?text=${encodeURIComponent(text)}` : defaults[i];
  });
  dlg.showModal();
});
opts.forEach((a) => a.addEventListener("click", () => dlg.close()));
$("[data-close]", dlg)!.addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());

/* Filter karya */
$$("[data-filter-root]").forEach((root) => {
  const chips = $$("[data-filter]", root);
  const cards = $$("[data-group]", root);
  const empty = $(".empty", root)!;
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      press(chips, chip);
      cards.forEach((c) => (c.hidden = f !== "semua" && c.dataset.group !== f));
      empty.hidden = cards.some((c) => !c.hidden);
    }),
  );
});

/* Tab layanan satuan; tautan data-open-tab membuka tab yang dimaksud */
const tabs = $$("[data-tab]");
const openTab = (name: string) => {
  const tab = tabs.find((t) => t.dataset.tab === name);
  if (!tab) return;
  press(tabs, tab);
  $$("[data-panel]").forEach((p) => (p.hidden = p.dataset.panel !== name));
};
tabs.forEach((t) => t.addEventListener("click", () => openTab(t.dataset.tab!)));
$$("[data-open-tab]").forEach((a) => a.addEventListener("click", () => openTab(a.dataset.openTab!)));

/* Header & bar WhatsApp HP: bar muncul setelah hero, hilang di section kontak */
const hd = $("#hd")!,
  mbar = $("#mbar")!;
addEventListener("scroll", () => hd.classList.toggle("s", scrollY > 30), { passive: true });
const seen = new Map<Element, boolean>();
const barIo = new IntersectionObserver((es) => {
  es.forEach((e) => seen.set(e.target, e.isIntersecting));
  mbar.classList.toggle("off", [...seen.values()].some(Boolean));
});
barIo.observe($("#top")!);
barIo.observe($("#kontak")!);

/* Timecode di bingkai hero */
const tc = $("#tc");
if (tc && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const t0 = performance.now(),
    p2 = (n: number) => String(n).padStart(2, "0");
  (function tick() {
    const s = (performance.now() - t0) / 1000;
    tc.textContent = `00:${p2(Math.floor(s / 60) % 60)}:${p2(Math.floor(s) % 60)}:${p2(Math.floor((s % 1) * 25))}`;
    requestAnimationFrame(tick);
  })();
}
