# alvinoktavianus.com

One-page portfolio + CV. Next.js App Router, static export, GitHub Pages, MUI, Yarn 4.

## Next.js

This Next version has breaking changes. Read `node_modules/next/dist/docs/` before writing Next code. `AGENTS.md` is rewritten by `next dev`: never edit it, never copy it here.

## Check before done

`yarn lint`, `yarn build`, `yarn format:check`. Preview: `npx serve out`. UI change: check 390px and 1440px, light and dark.

## Source of truth

- `design/`: approved designs live here. Read layout, spacing and colour from them. Ignore canvas-format tags and scripts.
- All copy lives in `src/content.ts`, final wording. Never reword, add copy, or add emoji.
- `site.description` stays under 160 characters.

## Theme

- `src/theme.ts` is `"use client"`. Tokens: `bg100`, `line100/200/300`, `accent500`. Use tokens in `sx`, never hex.
- `primary` only on AO tile and "Email me". `accent500` only on "Now" bars, never text.
- Headings and sized text use `variant="inherit"` plus `sx`. `responsiveFontSizes` overrides `sx` sizes on any other variant.
- Server components take no function-valued `sx`. `Header` and `Contact` are client components.
- Icons: MUI Sharp variants only.

## Hard rules

- Email address never in HTML or source as a whole string: `Contact.tsx` joins `emailUser` and `emailDomain` in the browser.
- No personal phone, Gmail, secrets, analytics, form, backend, Tailwind, Google Fonts. Fonts come from `@fontsource`.
- Motion: short and one-shot, use `motion` from `src/motion.ts` (120ms, `cubic-bezier(0.2, 0, 0, 1)`). Scroll reveals (`.reveal`, `.bar-fill`) and `.icon-swap` live in the theme, CSS only, inside `prefers-reduced-motion: no-preference` with `@supports`. Translate at most 24px, no infinite loops, no flashing, content visible without JS.
- Targets at least 44px, visible focus ring, AA contrast both themes, heading order h1, h2, h3.
- External links open in the same tab. `target="_blank"` needs `rel="noopener noreferrer"`.

## Static export

`output: "export"`, `trailingSlash: true`, no `basePath`. `app/sitemap.ts`, `app/robots.ts` and `app/llms.txt/route.ts` need `export const dynamic = "force-static"`. `public/og.png` and `app/icon.svg` were drawn from font outlines, no generator script is kept.
