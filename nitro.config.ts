import { defineConfig } from "nitro";

export default defineConfig({
  preset: "cloudflare_module",

  compatibilityDate: "2026-12-22",

  cloudflare: {
    wrangler: {
      name: "stragenic",
      compatibility_date: "2026-12-22",
      workers_dev: true,
    },
  },
});