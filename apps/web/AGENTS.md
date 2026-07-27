# apps/web

Next.js **15** + React 18.3 + Tailwind **v3**, part of the superspeech pnpm/Turbo monorepo.

Styling: shared preset `@superspeech/tailwind-config` + custom CSS classes in `app/globals.css`.
The app uses almost no Tailwind utility classes — most styling is custom CSS + inline styles.

`/blog/*` is proxied to the Astro blog app (`apps/blog`) via `rewrites()` in `next.config.js`
(dev → `localhost:7073`, prod → `BLOG_URL`). Do NOT add `output: "export"` — it breaks the proxy.
