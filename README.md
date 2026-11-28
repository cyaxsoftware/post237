# American Legion Post 237 website

Public website for American Legion Post 237, Pleasanton, California. It serves veterans, families and supporters who want to visit, join, get help, find events and programs, or donate.

**Stack:** Next.js (App Router) + TypeScript, deployed to Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). Supabase (data, auth, volunteer admin) and Stripe come later. See the [project board](https://github.com/users/cyaxsoftware/projects/10).

## Requirements

- Node.js 22.12 or newer (`.nvmrc` pins 24)
- npm

No Cloudflare, Supabase or Stripe account is needed to build or preview locally.

## Commands

| Command | What it does |
| --- | --- |
| `npm ci` | Install exact dependencies from the lockfile |
| `npm run dev` | Development server with hot reload at http://localhost:3000 |
| `npm run build` | Production Next.js build |
| `npm run preview` | Build for Cloudflare and serve it in the local Workers runtime (workerd) at http://localhost:8787. Use this to check behavior as it will run in production. |
| `npm run check` | Lint, typecheck and unit tests |
| `npm run deploy` | Build and deploy to Cloudflare. Requires the Post's Cloudflare account; production cutover is a separate, approved step. |

From a clean checkout:

```sh
git clone https://github.com/cyaxsoftware/post237.git
cd post237
npm ci
npm run dev        # or: npm run preview
```

## Project layout

| Path | Contents |
| --- | --- |
| `src/app/` | Routes (App Router). Public routes follow `docs/reference/Post237-Proposed-Sitemap.md`. |
| `src/styles/tokens.css` | Design tokens from the style guide |
| `src/lib/content/` | The only way pages read events, programs, officers and contacts (added in #2) |
| `content/` | Interim content files, until Supabase replaces them (#16) |
| `assets/` | PNG image masters. Delivery derivatives are generated from these. |
| `docs/START_HERE.md` | Brief, phases and acceptance criteria |
| `docs/POST237_STYLE_GUIDE.md` | Design tokens, components, responsive behavior, image placement |
| `docs/reference/` | Approved homepage mockup, proposed sitemap, website audit |
| `open-next.config.ts`, `wrangler.jsonc` | Cloudflare build and runtime configuration |

## Deployment notes

The site is fully prerendered for now, so OpenNext serves its cache from Workers static assets and the Worker needs no other bindings. When Supabase-backed pages need on-demand revalidation, switch `open-next.config.ts` to the R2 incremental cache. Accounts (Cloudflare, domain/DNS, Supabase, Stripe) will be created under the Post's email; see issue #15.
