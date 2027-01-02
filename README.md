# SaSarjan.com

The website of SaSarjan: seven initiatives working as one effort. Built with Next.js (App Router),
React and TypeScript, plain CSS and [`lucide-react`](https://lucide.dev) icons. Pages are ready-made
HTML, refreshed every hour so that dates stay right. The only server code is the two forms (`/join`
and `/ecosystem/join`), which save to Notion. There is no database of our own, no CMS and no tracking.

A push to `main` goes live on Vercel.

## Local setup

```bash
pnpm install
cp .env.example .env.local   # optional: fill in URLs
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # production build
```

In development, a yellow notice at the top lists any required settings that are still missing.
Production builds never show this notice.

## To change this, edit that

| To change | Edit |
| --- | --- |
| An initiative's name, line, website or logo | `src/config/brands.ts` |
| Any price, date, seat count or programme status | `src/content/offers.ts` |
| The menu (the footer shows the same links) | `src/config/nav.ts` |
| The footer's "Take part" links and tagline | `src/site.config.ts` |
| Motto, mission, team, updates, contact links (also in the footer) | `src/config/site.ts` |
| Home page words | `src/content/home.ts` |
| Questions on the Wall of the Unsolved | `src/content/questions.ts` |
| The ten areas and who works on them | `src/content/focus-areas.ts` |
| An initiative's page, and "Our hope" items | `src/content/initiatives.ts` |
| Programmes, OpenMinds, Kendra, universities, startups | `programs.ts`, `openminds.ts`, `kendra.ts`, `universities.ts`, `startups.ts` in `src/content/` |
| Stories (shown only when `permission` is true) | `src/content/stories.ts` |
| FAQs | `src/content/faqs.ts` |
| Join form words and options | `src/content/join-form.ts` |
| What a "write to us" link says | `src/content/topics.ts` |
| Page titles, descriptions and share images | `src/content/pages.ts` |
| Colours, type and spacing | tokens at the top of `src/app/globals.css` |

After checking the facts on the initiative websites, update `factsChecked` in `offers.ts`.

### Open a programme

In `src/content/offers.ts`, set `status: "open"` and `operatorConfirmed: true`. When there is a page to
register or pay, put it in `actionUrl`; until then the button leads to our "write to us" page. To close
a programme, set `status: "soon"`, and the site says "Being prepared". This repository is public: never write an operator's name, a
phone number or a private invite link in it.

### Replace a logo

1. Get the logo as an SVG, or a PNG with a clear background, at least 600 pixels wide.
2. Name it after the brand, for example `talentexcel.png`.
3. Put it in `public/brands/`. To replace an old logo, give the new file a new name.
4. Open `src/config/brands.ts` and find the brand.
5. Set `logo` to `{ src: "/brands/talentexcel.png", width: 600, height: 200, alt: "TalentExcel" }`.
6. Use the file's real width and height, so it is not stretched. For this site's own logo, if it is an SVG, add
   `png: "/brands/sasarjan-logo-tagline.png"` too: share images and search engines need a PNG copy.
7. To go back to the name in type, set `logo: null`.
8. For the small browser icon, replace `src/app/icon.png` with a square picture, and `src/app/apple-icon.png` for phones.
9. Commit and push to `main`.
10. Vercel puts it live in a minute or two, everywhere the logo appears.

### Join form (`/join`)

Submissions are validated on the server
(`src/lib/join.ts`) and written by `src/lib/notion.ts` to the **Contributor Applications**
database in Notion, with Review Status set to "New". The token never reaches the browser.

1. Create an internal integration at [notion.so/profile/integrations](https://www.notion.so/profile/integrations).
2. Connect it to the Contributor Applications database (⋯ → Connections).
3. Set `NOTION_TOKEN` to the integration's secret. Never give it a `NEXT_PUBLIC_` prefix.
4. Optional: set `NOTION_CONTRIBUTORS_DATA_SOURCE_ID` to write to a different data source.

The answer options in `src/content/join-form.ts` must match the option names in the Notion
database exactly. Otherwise Notion creates new options. Change both together.

A hidden honeypot field and a minimum fill time of 4 seconds filter out simple bots. Bots get a
fake success message. If Notion rejects a submission, the visitor sees an error and the details
are logged on the server as `[join] Could not save application`.

Until `NOTION_TOKEN` is set, `/join` shows a ready-started email instead of the form.

### Join the Ecosystem form (`/ecosystem/join`)

A short form for the whole SaSarjan ecosystem: name, email and participation interest (required),
plus organisation, initiative, skills, contribution and message. The /ecosystem page's "Become a
CoCreator" button and pathway actions ("Join as a volunteer", …) link here, with `?interest=<id>`
preselecting the interest. Links on this site add `&topic=<id>` (see `src/content/topics.ts`), which
changes the heading and starts the message; the other ecosystem sites can link to `https://sasarjan.com/ecosystem/join`.

- **Storage:** the same Notion integration as `/join` (`src/lib/notion.ts`), writing to the
  **Ecosystem Join Requests** database under *SaSarjan Home Page* (Review Status "New").
  `NOTION_ECOSYSTEM_DATA_SOURCE_ID` overrides the data source. The interest and initiative options
  in `src/lib/ecosystem-join.ts` (interests come from `@sasarjan/web-core`) must match the database's
  options.
- **Validation** runs on the server (`parseEcosystemJoin`). **Spam:** a hidden honeypot (bots get a
  quiet success, nothing is saved) and an in-memory rate limit of 5 attempts per 10 minutes per IP
  (best-effort: per serverless instance).
- **No false confirmations:** the success message appears only after Notion accepted the row.
  Until `NOTION_TOKEN` is set, the page shows a ready-started email instead of the form.

**To switch it on** (one step, shared with `/join`): in Notion, connect the site's integration to
both *Contributor Applications* and *Ecosystem Join Requests* (⋯ → Connections), set
`NOTION_TOKEN` in Vercel, and redeploy.

### External URLs

- `NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL` is the WhatsApp Community invitation link. WhatsApp buttons and the community card appear only once it is set.

Only absolute `http(s)` URLs are accepted. Visitors are never sent to a guessed address.

`NEXT_PUBLIC_*` values are built into the page, and `/join` checks for `NOTION_TOKEN` when it
is pre-rendered, so **rebuild or redeploy after changing any of them**.

### Search indexing

The production URL defaults to `https://sasarjan.com`. Override it with `NEXT_PUBLIC_SITE_URL`.
It is used for the canonical URL, `robots.txt` and the sitemap. Vercel already marks preview
deployments `noindex`.

## Shared SaSarjan ecosystem content

The footer and the `/ecosystem` page come from
[`@sasarjan/web-core`](https://www.npmjs.com/package/@sasarjan/web-core), pinned exactly (currently
**0.6.0**). The design, the family's logos, the Bharat SaSarjan banner, the WhatsApp invite and the
wording of `/ecosystem` live in that package. This site's own links, tagline and contact details are
set here, in the files below.

| What | Where |
| --- | --- |
| This site's footer links and tagline, and the `/ecosystem` call to action | `src/site.config.ts` (server-only) |
| Footer links that follow the menu | `src/config/nav.ts` |
| Email, privacy and terms addresses, launch year in the footer | `src/config/site.ts` |
| Footer (`<SharedFooter variant="lean" />`, condensed on `/ecosystem`) | `src/components/Footer.tsx` |
| `/ecosystem` page (`IntroductionPage`), its metadata and JSON-LD | `src/app/ecosystem/page.tsx` |
| `/ecosystem` share image (1200×630, `next/og`) | `src/lib/ecosystem-og.tsx` |
| Colours (`--swc-*` tokens mapped to the site tokens) | top of `src/app/globals.css` |

Dependabot (`.github/dependabot.yml`) opens a weekly PR when a new version is published.

## Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repository. Vercel detects Next.js and pnpm on its own.
2. Under **Settings → Environment Variables**, add the values from `.env.example`. Mark `NOTION_TOKEN` as Sensitive.
3. Deploy. A push to `main` deploys to production.

Any Next.js host that supports server actions works the same way. A purely static host
cannot run the `/join` form.

## Analytics

No analytics script is included. `src/lib/analytics.ts` passes events to
[Plausible](https://plausible.io) or [Umami](https://umami.is), but only if you add one of their
scripts to `src/app/layout.tsx`. Both are cookieless. Events sent:

| Event | When | `id` |
| --- | --- | --- |
| `question_opened` | A question on the wall is opened | the question |
| `initiative_visited` | A link to an initiative's website is clicked | the initiative |
| `program_button` | A programme's button is clicked | the programme |
| `form_saved` | A form shows its thank-you message | `join` or `ecosystem_join` |

`form_saved` also fires for submissions caught by the bot
filters, so count real applications in Notion. Never send personal data in event props. Before adding analytics, review
consent requirements under India's Digital Personal Data Protection Act, 2023, and any other
applicable law, and describe the analytics in the privacy notice.

## Structure

```
src/
  app/          one folder per page; globals.css, pages.css, visuals.css; sitemap, robots, icon
    initiatives/[slug]/  the six initiative pages
    share/[id]/          share images
  components/   header, footer, forms and small shared parts
    home/       the Wall of the Unsolved
    visuals/    the drawings (SVG and CSS, no images)
  config/       brands, menu, site settings
  content/      all the words
  lib/          offer rules, dates, metadata, form validation, Notion client
```

Every page works without JavaScript, and drawings stay still for people who ask for less motion.

See [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md) for owner inputs needed before launch. Open
work is tracked as [GitHub issues](https://github.com/ajaysanghani/SaSarjan/issues) under the
**Launch** milestone.
