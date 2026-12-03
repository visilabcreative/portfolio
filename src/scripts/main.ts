const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = <T extends HTMLElement = HTMLElement>(s: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(s),
];

/* Pemilih kontak WhatsApp: data-wa-pick="teks" (kosong = teks bawaan tiap kontak) */
const dlg = $<HTMLDialogElement>("#pick");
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
$("[data-close]").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => e.target === dlg && dlg.close());

/* Reveal saat discroll */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
$$(".rv").forEach((x) => io.observe(x));

const press = (chips: HTMLElement[], on: HTMLElement) =>
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c === on)));

/* Filter kategori portofolio */
$$("[data-filter-root]").forEach((root) => {
  const chips = $$("[data-filter]", root);
  const cards = $$("[data-category]", root);
  const empty = root.querySelector<HTMLElement>(".empty")!;
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      press(chips, chip);
      let shown = 0;
      cards.forEach((c) => {
        c.hidden = f !== "Semua" && c.dataset.category !== f;
        if (!c.hidden) shown++;
      });
      empty.hidden = shown > 0;
    }),
  );
});

/* Tab layanan satuan */
$$("[data-tabs]").forEach((root) => {
  const tabs = $$("[data-tab]", root);
  const panels = $$("[data-panel]", root);
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      press(tabs, tab);
      panels.forEach((p) => (p.hidden = p.dataset.panel !== tab.dataset.tab));
    }),
  );
});

/* Efek kursor: hero, kartu, paket */
const hero = $("#hero"),
  view = $("#view");
hero.addEventListener("pointermove", (e) => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty("--mx", e.clientX - r.left + "px");
  hero.style.setProperty("--my", e.clientY - r.top + "px");
  const v = view.getBoundingClientRect();
  view.style.setProperty("--rx", String(((e.clientX - v.left) / v.width - 0.5) * 14));
  view.style.setProperty("--ry", String(((e.clientY - v.top) / v.height - 0.5) * -14));
});
document.addEventListener("pointermove", (e) => {
  const t = (e.target as Element).closest<HTMLElement>(".card,.bundle");
  if (!t) return;
  const r = t.getBoundingClientRect(),
    x = e.clientX - r.left,
    y = e.clientY - r.top;
  t.style.setProperty("--x", x + "px");
  t.style.setProperty("--y", y + "px");
  if (t.classList.contains("card")) {
    t.style.setProperty("--ry", String((x / r.width - 0.5) * 7));
    t.style.setProperty("--rx", String((y / r.height - 0.5) * -7));
  }
});
document.addEventListener("pointerout", (e) => {
  const t = (e.target as Element).closest<HTMLElement>(".card");
  if (t && !t.contains(e.relatedTarget as Node)) {
    t.style.setProperty("--rx", "0");
    t.style.setProperty("--ry", "0");
  }
});

/* Progress bar & header */
const prog = $("#prog"),
  hd = $("#hd");
addEventListener(
  "scroll",
  () => {
    const h = document.documentElement;
    prog.style.transform = `scaleX(${scrollY / (h.scrollHeight - innerHeight)})`;
    hd.classList.toggle("s", scrollY > 30);
  },
  { passive: true },
);

/* Panel layanan: tap di layar sentuh */
const panels = $$(".panel");
if (matchMedia("(hover:none)").matches) panels[0]?.classList.add("on");
panels.forEach((p) => p.addEventListener("click", () => panels.forEach((x) => x.classList.toggle("on", x === p))));

/* Timecode + efek mengetik */
const t0 = performance.now(),
  tc = $("#tc"),
  p2 = (n: number) => String(n).padStart(2, "0");
(function tick() {
  const s = (performance.now() - t0) / 1000;
  tc.textContent = `00:${p2(Math.floor(s / 60) % 60)}:${p2(Math.floor(s) % 60)}:${p2(Math.floor((s % 1) * 25))}`;
  requestAnimationFrame(tick);
})();

const words = ["const visi = karya;", "build(web, mobile);", "edit(reels, video);", "capture(foto);"];
const typeEl = $("#type");
let wi = 0,
  ci = 0,
  del = false;
(function type(): void {
  const w = words[wi];
  typeEl.textContent = w.slice(0, ci);
  if (!del && ci === w.length) {
    del = true;
    setTimeout(type, 1400);
    return;
  }
  if (del && ci === 0) {
    del = false;
    wi = (wi + 1) % words.length;
  }
  ci += del ? -1 : 1;
  setTimeout(type, del ? 30 : 70);
})();
