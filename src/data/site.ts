/* Data umum situs: kontak dan daftar kategori.
   Project, paket, dan harga ada di src/content/ (satu file per item). */

export const contacts = {
  dev: {
    name: "M Hasan",
    short: "Hasan",
    role: "Website, mobile & sistem",
    skills: ["Website & landing page", "Aplikasi web & desktop", "Dashboard, database & API"],
    number: "6287837586620",
    text: "Halo VisiLab, saya ingin konsultasi proyek web/mobile ...",
  },
  creative: {
    name: "Kevin",
    short: "Kevin",
    role: "Desain, editing, video & foto",
    skills: ["Desain feed & identitas visual", "Editing Reels, TikTok & YouTube", "Videografi & foto produk"],
    number: "62895372227157",
    text: "Halo VisiLab, saya ingin konsultasi desain/video/foto ...",
  },
} as const;

export type ContactKey = keyof typeof contacts;
export const contactKeys = Object.keys(contacts) as [ContactKey, ...ContactKey[]];

export const meta = {
  name: "VisiLab",
  title: "VisiLab — Jasa Website, Desain & Video untuk Bisnis",
  description:
    "Studio digital dua orang: pembuatan website, desain feed Instagram, editing video, dan foto produk untuk UMKM dan brand. Website mulai Rp500.000, desain mulai Rp100.000.",
};

export const email = "visilab.creative@gmail.com";
export const instagram = "visilab.creative";

/* Kategori untuk tombol filter. Field `category` di tiap project
   harus salah satu dari ini, kalau tidak build akan gagal. */
export const devCategories = ["Web", "Mobile", "Aplikasi desktop", "Sistem & API"] as const;
export const creativeCategories = ["Desain", "Editing", "Video", "Foto"] as const;

export const waLink = (key: ContactKey, text?: string) =>
  `https://wa.me/${contacts[key].number}?text=${encodeURIComponent(text ?? contacts[key].text)}`;
