// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://visilab.vercel.app",
  // Satu halaman: CSS kecil cukup di-inline, hemat satu request.
  build: { inlineStylesheets: "always" },
});
