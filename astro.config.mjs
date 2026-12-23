import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://hotelmenuguide.org",
  integrations: [sitemap()],
  build: {
    // Inline the small stylesheet into each page instead of a separate
    // render-blocking CSS request (PageSpeed: ~120ms LCP saving).
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
