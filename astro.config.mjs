import { defineConfig } from "astro/config";

// Statischer Build: public/ -> dist/ (Firebase Hosting & Cloudflare Pages)
export default defineConfig({
  output: "static",
  outDir: "dist",
  srcDir: "src",
});
