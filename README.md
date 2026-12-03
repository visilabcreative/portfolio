# VisiLab Portfolio

Situs statis dengan [Astro](https://astro.build). Hasil build berupa HTML biasa + sedikit JS, gambar otomatis dikompres ke WebP, font di-host sendiri.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:4321, auto-reload saat file diubah
npm run build    # cek tipe & data, lalu build ke dist/
npm run preview  # lihat hasil build
```

Deploy: Vercel mendeteksi Astro otomatis (build `npm run build`, output `dist`).

## Di mana mengubah apa

| Mau mengubah | File |
| --- | --- |
| Project web / mobile | `src/content/dev/<nama-project>/index.md` |
| Project desain / video / foto | `src/content/creative/<nama-project>/index.md` |
| Paket harga | `src/content/bundles/*.yaml` |
| Layanan satuan & tabel harga | `src/content/services/*.yaml` |
| Kontak WA, email, Instagram, daftar kategori | `src/data/site.ts` |
| Teks hero, layanan, kontak | `src/pages/index.astro` |
| Gaya / warna | `src/styles/global.css` |

## Menambah project

1. Salin folder `src/content/dev/_template` (atau `creative/_template`).
2. Ganti nama foldernya, mis. `toko-kopi-xyz`.
3. Taruh gambar cover di folder itu (`cover.jpg` / `cover.png`, ukuran asli tidak masalah).
4. Isi `index.md`: data di antara `---`, deskripsi di bawahnya.

Urutan tampil diatur oleh `order` (makin kecil makin depan). Folder berawalan `_` tidak ditampilkan.
Kalau ada salah isi (kategori salah ketik, gambar tidak ada, link tidak valid), `npm run dev` / `npm run build` langsung memberi tahu file dan field yang salah.

Kategori baru: tambahkan di `devCategories` / `creativeCategories` dalam `src/data/site.ts`.

Paket/layanan baru: salin salah satu file `.yaml` di `bundles/` atau `services/` lalu ubah isinya.

`src/assets/belum-dipakai/` berisi gambar project lama yang belum dimasukkan.
