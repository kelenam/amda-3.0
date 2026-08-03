// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import alpinejs from "@astrojs/alpinejs";

// https://astro.build/config
export default defineConfig({
    prefetch: true,
    integrations: [sitemap(), react(), alpinejs({ entrypoint: '/src/entrypoint' })],
    vite: {
        plugins: [tailwindcss()],
    },
    redirects: {
    "/rfi": "/request-info",
    "/student-life/student-employment": "/student-employment"
  }
});