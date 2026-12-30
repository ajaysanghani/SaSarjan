# Launch checklist

What must be true before launch. Open items are tracked as
[GitHub issues](https://github.com/ajaysanghani/SaSarjan/issues) under the **Launch** milestone.
Tick items here when their issue is closed.

## Owner input required

### Required
- [ ] **Notion token for both forms**: connect the integration to Contributor Applications and Ecosystem Join Requests, set `NOTION_TOKEN` in Vercel (Production), and redeploy. Until then both pages offer a ready-started email instead.
- [ ] **Verify live submissions**: send one message through /join and one through /ecosystem/join, confirm each appears in Notion with Review Status "New", then delete them.
- [x] **Operator**: the operations teams of the partner firms, Incubator.in and 10xGrowth (27 December 2026).
- [ ] **Payment**: when a programme has its own page for joining or paying, put it in `actionUrl` in `src/content/offers.ts`. Until then people join by email. No programme has a fixed start date.
- [ ] **Sprint price**: ₹99 for the virtual Sprint, decided 27 December 2026. talentexcel.com still gives fixed dates and a ₹365 plan for its first Sprint.
- [ ] **Inner Technology**: itvidya.com and the shared footer package still say "IT Vidya".
- [ ] **WhatsApp Community invitation URL**: set `NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL`.
- [x] **Name**: SaSarjan, with the motto "CoCreate India's Future".
- [x] **Production domain**: sasarjan.com and www.sasarjan.com serve the site from Vercel.

### Recommended before wider promotion
- [x] **Privacy notice**: published at `/privacy` (content in `src/content/privacy.ts`). It is linked from the footer, the data FAQ and the consent text. `NEXT_PUBLIC_PRIVACY_NOTICE_URL` is optional and overrides it. Originally: the site now collects personal data itself (name, email, state, role and experience, plus optional phone, age group and gender) and stores it in Notion. Publish a notice and set `NEXT_PUBLIC_PRIVACY_NOTICE_URL`. Cover what is collected, why, who can see it, how long it is kept, how to ask for deletion, and that Notion processes the data. Consider India's DPDP Act, 2023. Link it from the form's consent text as well.
- [ ] **Contact email**: defaults to `team@sasarjan.com`. It is in the footer, the `/join` sidebar and the form's error message, so make sure someone monitors it.
- [ ] **Terms of participation** (optional): set `NEXT_PUBLIC_TERMS_URL`.
- [ ] **Analytics**: add a cookieless tool (Umami or Plausible) so the events in README → Analytics are recorded. Describe it in the privacy notice.
- [x] **Share images**: made for every page from `src/content/pages.ts`.
- [x] **Logo**: `public/brands/sasarjan-logo-tagline.svg`, with a PNG copy beside it. New logos for all brands are expected; see "Replace a logo" in the README.

## Join form and Notion database

The form, its privacy note and the FAQ make these statements. Make sure they stay true:
- [x] The form does **not** ask for Aadhaar numbers or identity documents.
- [x] Age group and gender are **optional**, and the form says why they are asked.
- [x] Focus areas, contribution tracks, expertise and languages allow **multiple selections**.
- [x] A required consent checkbox comes before submission.
- [x] The consent text links to the privacy notice.
- [x] The FAQ "How will my information be used?" says applications are stored in Notion.
- [ ] The success message says "Our core team reads every application". Agree who reviews new rows in Notion and how often.
- [ ] Only the people who need it can see the Contributor Applications database in Notion, and the integration is connected to that database only.
- [ ] After any change to select options in Notion, update `src/content/join-form.ts` to match exactly.

## WhatsApp Community setup
- [ ] Post community guidelines in the community description (respectful, relevant and constructive conversation; protect personal information; no confidential material without permission; membership is voluntary).
- [ ] Check what members' phone-number visibility looks like in your setup. The site warns that numbers may be visible to admins and to members of groups people join.
