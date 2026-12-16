# House Pals website

Next.js 16 (App Router), TypeScript, Tailwind CSS 4. Every page is pre-built as static HTML except the lead form endpoint.

## Run it

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000. To try the form without a CRM, copy `.env.example` to `.env.local` and set `LEAD_DRY_RUN=true`.

| Command | Does |
|---|---|
| `npm run build` | Production build |
| `npm test` | 21 tests. Build first |
| `npm run lint`, `npm run typecheck` | Code checks |

## Where things are

| Change | File |
|---|---|
| Phone, email, hours, social links | `src/lib/site.ts` |
| Services | `src/content/services-residential.ts`, `services-commercial.ts` |
| Cities | `src/content/areas.ts` |
| Google reviews, rating and count | `src/content/google-reviews.ts` (update by hand when the profile changes) |
| Articles, FAQs, other reviews, photos | `src/content/` |
| Titles and descriptions of other pages | `src/lib/pages.ts` |
| Colors and buttons | `src/app/globals.css` |
| Redirects | `src/lib/redirects.mjs` |
| Form rules, CRM delivery | `src/lib/lead.ts`, `src/lib/ghl.ts` |

New services, cities and articles appear in the menu, sitemap, llms.txt and structured data automatically where relevant.

## Deploy to Vercel

1. Import the project. Next.js settings are detected.
2. Add the variables from `.env.example`.
3. Leave `SITE_INDEXABLE=false` for previews. Set it to `true` only at the approved launch, then redeploy.

Follow the launch plan in the local `docs/` folder.

## Reports

Audits, the launch plan and QA reports are in the local `docs/` folder. They are not in this repository.
