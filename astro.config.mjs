import { defineConfig } from "astro/config";

// Statischer Build: src/ + public/ -> dist/ (Firebase Hosting & Cloudflare Pages)
export default defineConfig({
  output: "static",
  outDir: "dist",
  srcDir: "src",
  build: { format: "preserve" },
});
