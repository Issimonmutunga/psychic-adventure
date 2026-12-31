import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Rough importance of each page for search engines; anything unlisted gets 0.6
const priorities = {
  "/": 1.0,
  "/services/": 0.9,
  "/work/": 0.9,
  "/contact/": 0.8,
  "/privacy/": 0.2,
  "/terms/": 0.2,
};

const builtAt = new Date().toISOString();

export default defineConfig({
  site: "https://www.simonmapper.co.ke",
  integrations: [
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.lastmod = builtAt;
        item.priority = priorities[path] ?? 0.6;
        item.changefreq = path === "/privacy/" || path === "/terms/" ? "yearly" : "monthly";
        return item;
      },
    }),
  ],
});
