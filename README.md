# Lark & Lyric Speech Therapy

A static Next.js gallery template for a fictitious speech therapy practice in Portland, Oregon.
It uses a picture-book spread, pastel flashcards and a musical stave to help families and
referrers find care information.

## Local preview

Use Node 24 or newer and npm. Run `npm ci`, then `npm run dev` for editing. To check the
static site as visitors will see it, run `npm run check` and `npm start`.

| Route | Content |
| --- | --- |
| `/` | Age flashcards, first steps, concerns, therapists and studio details |
| `/ages/` | Signs, sessions and availability for five age groups |
| `/assessments/` | Journey, age-filterable fees, report timing and FAQ |
| `/referrals/` | Referral guidance, privacy, wait times and contact details |
| `/contact/` | Enquiry form when configured, plus phone, email, hours and message guidance |
| `/404.html` | Missing-note illustration and links back to the site |

## Edit the site

| File | What to change |
| --- | --- |
| `app/page.tsx` | Home headings, hero copy, call links and the three first-step captions |
| `app/ages/page.tsx`, `app/assessments/page.tsx`, `app/referrals/page.tsx`, `app/contact/page.tsx` | Page introductions, headings, FAQs, checklists and calls to action |
| `content/business.ts` | Public name, short wordmark, email, phone, studio directions, map landmark and weekly hours |
| `content/ages.ts` | Age labels and ranges, flashcard words, signs, sessions, formats and availability |
| `content/assessments.ts` | Concern areas, assessment names, applicable ages, fees, report times and six-step journey |
| `content/team.ts` | Therapist details, languages, focus and whether they are accepting new clients |
| `site.config.json` | Public name, metadata description, domain, IANA time zone and Jamstacks configuration |
| `app/tailwind.input.css`, `components/illustrations.tsx`, `components/decor.tsx` | Light and dark palettes, typography, shared styles, the original SVG artwork and the decorative backdrops and section edges |
| `public/hero-light.webp`, `public/hero-dark.webp` | The painted home hero and its identical moonlit twin for dark mode |

For the most common edits:

- **Availability.** Find the age by ID in `content/ages.ts`. To open preschool availability, set
  `availability: 'open'` and remove `waitWeeks`. For a waitlist, set `availability: 'waitlist'`
  and include a positive whole number of weeks. Use `availability: 'paused'` when enquiries for
  that group are paused. The Home flashcard, Ages ribbon and Referrals wait time share this data.
- **Therapist availability.** Set `acceptingNew` in `content/team.ts` to update the Home tag.
- **Fees.** Edit `feeUsd` in `content/assessments.ts` to update the songsheet. Use whole USD.
  The discovery call is free. Assessment fees must be between 100 and 1000.
- **Hours.** Edit `opens` and `closes` for the weekday in `content/business.ts`. Enter local
  `HH:MM` times and omit both fields for a closed day. Home, Contact, the footer and the
  business schema use the same schedule. Status refreshes every minute in the browser.
- **Practice name.** Update `business.name`, `business.wordmark` and `site.config.json.name`.
  Update the description in both files and regenerate `public/og.png` if the branding changes.

Age ranges use an inclusive lower bound and an exclusive upper bound. Keep them contiguous and use
`null` for the last upper bound. Preserve IDs when editing copy. Assessment, concern and therapist
records refer to those IDs, and the Ages page uses them as its anchors. Page copy lives in JSX
children in the route files, for example `<PageHead.Heading>Say hello</PageHead.Heading>`.

## Appearance and print

DynaPuff and Atkinson Hyperlegible Next are self-hosted through the Fontsource variable font packages,
both under the SIL Open Font License. The Jamstacks theme toggle starts from the device preference.
The home hero is a painted picture-book spread in two matching versions: `public/hero-light.webp` by day and
`public/hero-dark.webp`, the same scene by moonlight, for dark mode. The left of each image is plain paper
(`#fbf5ee` and `#1b1726`) so the headline sits on it. If you replace them, keep both files 16:9 and the same
size; `tests/hero-art.test.mjs` checks this. Other illustrations are SVG and follow both palettes. Printed pages retain the contact details,
clinic hours and assessment table with ink on white. The map, navigation and decorative artwork
are hidden in print.

## Public configuration

```json
{
  "name": "Lark & Lyric Speech Therapy",
  "description": "Your public site description.",
  "domain": "next-speechtherapy-pastel.jamstacks.net",
  "timeZone": "America/Los_Angeles",
  "jamstacks": { "siteId": "", "cdnUrl": "https://cdn.jamstacks.net" }
}
```

Set `domain` to your public hostname and `timeZone` to the zone that applies to the clinic hours.

| Environment variable | Public build-time meaning |
| --- | --- |
| `JAMSTACKS_SITE` | Website ID; blank retains file default, absent ID gives email fallback |
| `NEXT_PUBLIC_JAMSTACKS_CDN_URL` | CDN asset base; default `https://cdn.jamstacks.net` |
| `NEXT_PUBLIC_SITE_DOMAIN` | Hostname overriding config domain |
| `SITE_TIME_ZONE` | IANA zone overriding config timeZone |
| `PAGES_BASE_PATH` | Project path such as `/preview`; blank for custom domain/root |
| `PAGES_BASE_URL` | Actual Pages origin and path; takes precedence for canonical URLs |
| `JAMSTACKS_ALLOW_LOCAL_CDN` | Explicit localhost-only testing opt-in; disallowed in Actions |

Copy .env.example to .env.local for Next.js local work. All listed values are public. Never add tokens,
SMTP credentials or publishing keys. Newer dependencies should stay within reviewed majors; update
package.json and package-lock.json together, then run the full checks.

## Contact contract

The real `<jamstacks-support-form>` host and one `{cdn}/sites/{siteId}/embed.js` bootstrap appear only
on Contact when configured. Without a site ID there is no embed host/request. Email remains visible
in either case. The hosted runtime owns name/email/message fields, validation, submission and results.
Never register the element locally, substitute a form or intercept submission. Contact navigation uses
full document loads via SiteLink because the runtime has no remount API. Copy must describe an enquiry,
not a confirmed booking/order/payment; no attachments or extra input fields.

For local Jamstacks development, configure an explicit local CDN URL and
`JAMSTACKS_ALLOW_LOCAL_CDN=1`; remote builds reject localhost. A locally loaded component does not prove
real message delivery. Test delivery separately against a configured site/backend.

## Checks and preview

```sh
npm run check
PAGES_BASE_PATH=/preview PAGES_BASE_URL=https://owner.github.io/preview npm run build
npm start -- --base /preview --port 3000
```

Tests cover the provisioning contract, embed state, collection IDs and references, availability,
fees, Pacific opening hours and DST, and structured-data escaping. Typecheck uses Next's generated route types.
When changing the Contact integration, base paths or canonical URLs, check the exported HTML and
sitemap. Verify both configured and unconfigured Contact with the corresponding build settings.
Test light/dark at desktop and mobile widths, keyboard navigation, unknown routes, repeated Contact
navigation and any added browser interactions. Return to a normal build before capturing final assets.

## GitHub Pages deployment

`.github/workflows/pages.yml` uses npm ci, tests, typecheck and static export. It preserves Jamstacks'
`provisioning_id` dispatch input
and correlated run name. It builds pull requests without deploying, and publishes main/manual runs.
Configure Pages to use GitHub Actions. GitHub ignores a CNAME file for Actions deployments, so do not
add public/CNAME; the custom domain is a repository setting. The workflow sets it before building
when a `PAGES_ADMIN_TOKEN` secret is available (a fine-grained token with Administration and Pages
write access to the repository, e.g. as an organisation secret). The domain is the `SITE_DOMAIN`
variable, else site.config.json's `domain`, else `<repo-name>.jamstacks.net` for JamstackTemplates
repositories. Once the domain is set and its certificate is issued, a later deploy also enforces HTTPS.
Without the secret the step only prints a notice; set the custom domain and HTTPS in Settings → Pages.
DNS is managed separately; for template demos the CNAME targets `jamstacktemplates.github.io`.

## Content Security Policy

A host-level CSP must permit same-origin Next.js scripts/assets, the inline theme bootstrap (using an
appropriate hash/nonce policy), the configured Jamstacks CDN scripts/assets and the published form's
API connection origin. Derive actual directives from the deployed component. Optional maps require
`frame-src https://www.google.com`. Apply CSP at the host; static export cannot set response headers
through a running Next.js server. Do not put private credentials into CSP or relax policies blindly.

## Publishing assets and structure

`app/`, `components/`, `content/`, `lib/` and `types/` are the website. `scripts/` includes static
preview and verification, `tests/` covers customer behavior, and `.github/` supplies deployment.
`jamstacks/` is removable gallery-only source metadata. Ordinary builds, tests and Pages work after
it is deleted. After changing the design, regenerate the gallery source captures from a fresh normal build and run
the separate publishing test. The Jamstacks capture tool is needed only for this step.

```sh
node /home/mythz/src/mythz/jamstacks.net/tools/template-screenshots/capture.mjs \
  --template "$PWD" --modes light,dark --height 1040 --executable /usr/bin/chromium
node --test jamstacks/config.test.mjs
```

Before publishing this template to the gallery, review the rendered previews and social image,
then remove `plan/` and `.claude/skills/` after the owner has reviewed the implementation.
