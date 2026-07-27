// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://superspeech.ai",
  base: "/blog",
  output: "static",
  trailingSlash: "never",
  integrations: [mdx(), tailwind(), sitemap()],
});
