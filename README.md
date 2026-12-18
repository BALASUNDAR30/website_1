# Research & Technology Solutions Studio website

Next.js (App Router) + React + TypeScript + Tailwind CSS v4 + Lucide icons.

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Where to edit content
| What | File |
|---|---|
| Brand name, email, LinkedIn, tagline, navigation | `src/content/site.ts` (or env vars) |
| Three divisions, service lists, audiences, approach | `src/content/services.ts` |
| Portfolio projects (contribution, tools, results) | `src/content/projects.ts` |
| Insights articles (set `status: "published"`, add `date` and `body`) | `src/content/articles.ts` |
| Founder biography, skills | `src/app/about/page.tsx` |
| Collaborator profiles | `src/app/team/page.tsx` |
| Colours and fonts | `src/app/globals.css` (`@theme`) |

## Placeholders to complete before launch
- **Brand name**: set `NEXT_PUBLIC_BRAND_NAME` (currently "Bala Sundar Muthukumar").
- **Professional email**: set `NEXT_PUBLIC_CONTACT_EMAIL`.
- **About-page portrait**: add the photo and replace the placeholder panel on the About page.
- **Project tools and exact contribution**: marked "to be confirmed" in `projects.ts`.
- **Collaborator names, photos, bios**: `team/page.tsx`.
- **Articles**: all are drafts (noindex, excluded from the sitemap) until published.

## Contact form
`POST /api/contact` validates on the server, has a honeypot, and sends email through [Resend](https://resend.com)
using `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (server-only variables).
Until all three are set it returns HTTP 503 and the form tells the visitor their message was **not** sent. Nothing is faked.
Supabase is not used in this release; add it only if you later want to store enquiries.

## Deploy to Vercel
1. Push the project to a Git repository and import it in Vercel.
2. Add the environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to the live domain).
3. Deploy, then submit `https://your-domain/sitemap.xml` to Google Search Console.

## Course login and access codes

Basic lessons are public. Intermediate and advanced lessons live in `src/content/premium.ts` and are only rendered on the server after the visitor's access is checked, so they are never sent to people without a code.

**How it works**
1. A learner pays you through your QR code and tells you (email or WhatsApp).
2. You log in at `/admin` (email login link, only for `ADMIN_EMAIL`), create a code for the course and level, and send it to the learner.
3. The learner logs in at `/login` (email login link), opens `/account`, and enters the code. Access starts at once and lasts 30 days. You also get an email notice when a code is used (needs the Resend settings).
4. You can revoke a code at any time in `/admin`. The admin must log in again by email every `ADMIN_SESSION_HOURS` hours (default 12).

**One-time setup**
1. Create a free project at supabase.com and run `supabase/schema.sql` in its SQL editor.
2. Authentication -> URL configuration: set the Site URL to your live URL and add `<your site>/auth/callback` (and `http://localhost:3000/auth/callback` for testing) to Redirect URLs.
3. Put the values from `.env.example` (Supabase URL, anon key, service-role key, `ADMIN_EMAIL`) into `.env.local` locally and into Vercel's environment variables. Never commit the service-role key.
4. Supabase's built-in email is rate-limited; for real use add a custom SMTP sender (for example Resend) under Authentication -> SMTP.

Until these are set, the login and admin pages say plainly that access is not set up.
