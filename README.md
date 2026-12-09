# Cooltex Cambodia website

Next.js 16 marketing site for https://www.cooltexfilms.com, the official Cambodia distributor of Cooltex window films. English (`/en`) and Khmer (`/km`). Every page is prerendered static HTML. It is built on the same scaffold as `../nanoshield-site`.

## Where things live

| What | File |
| --- | --- |
| Business facts (name, phone, Telegram, address, domain, routes) | `content/site.ts` |
| Film and TX301 specs (numbers only, shared by every language) | `content/films.ts` |
| All page copy | `content/en.ts`, `content/km.ts` (typed: a missing Khmer key fails `tsc`) |
| Page sections | `components/sections.tsx` |
| Metadata, hreflang, JSON-LD (Store, WebSite, Product, FAQ, breadcrumbs) | `lib/seo.ts` |
| `/` serves English; Khmer browsers are redirected to `/km` | `proxy.ts` |
| Security headers | `next.config.ts` |
| AI/answer-engine summary | `public/llms.txt` |
| Saved ChatGPT prototype (local only, git-ignored) | `_reference/` |

Colours: use the roles in `app/globals.css` (`text-fg`, `text-muted`, `text-accent`, `bg-raised`, `bg-navy`, `text-ice`, `.btn`, `.btn-ghost`, `.on-dark`), never raw hex. Ice blue (`#9fe3ff`) is only for dark bands: it has no contrast on white.

## Commands

```bash
npm run dev
npm run lint
npm run typecheck
npm run test:e2e    # build + Playwright: every route in both languages (SEO head, JSON-LD, axe), root, 404, sitemap, FAQ, mobile menu
npm run test:lh     # build + Lighthouse CI (mobile), asserts 100 in all categories
```

## Before launch

- Replace every `[PLACEHOLDER]` in `content/site.ts`, `content/en.ts` and `content/km.ts`. Then remove `.fixme` from the "no placeholder content left" test in `e2e/site.spec.ts`.
- Have a native speaker proofread `content/km.ts`.
- Replace the interim icons in `public/` (cropped from the PNG logo) with ones made from a vector logo.
- Deploy on Vercel with the root directory `sub-systems/cooltex-site`. Add `www.cooltexfilms.com` as the primary domain, with `cooltexfilms.com` redirecting to it.
- After deploying, run PageSpeed Insights and the Schema Markup Validator, and submit `/sitemap.xml` in Search Console.
