## apps/blog

Astro 7 + MDX blog, served under `/blog`. Part of the superspeech pnpm/Turbo monorepo.
Styling: shared Tailwind preset `@superspeech/tailwind-config` (via `@astrojs/tailwind`) +
existing custom CSS in `src/styles/global.css`.

## Development

Run from the monorepo root:

```
pnpm dev:blog      # this app only, on :7073
pnpm dev           # web (:7072) + blog (:7073) together via turbo
```

`base: "/blog"` + `trailingSlash: "never"`. In production the web app proxies `/blog/*`
here; `vercel.json` rewrites the base path so the blog is served at the project root.

## Documentation

Full Astro docs: https://docs.astro.build
