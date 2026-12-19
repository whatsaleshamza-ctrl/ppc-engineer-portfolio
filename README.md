# Hamza Yaqoob, The PPC Engineer

Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Framer Motion, Lenis, React Three Fiber.

The site builds to plain HTML, CSS and JavaScript, so it runs on any Hostinger plan. No database or Node.js server is needed.

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Before you go live

Copy `.env.example` to `.env.local` and fill it in:

| Variable | What it does | If left blank |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your domain. Used for SEO, the sitemap and social previews | Uses https://hamzayaqoob.com. Set it if you launch anywhere else |
| `NEXT_PUBLIC_CONTACT_EMAIL` | The contact form opens an email to you | Form falls back to WhatsApp, then Instagram |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp link, and the form if no email is set. Digits only, with country code | Hidden |
| `NEXT_PUBLIC_BOOKING_URL` | "Book a call" link | Hidden |
| `NEXT_PUBLIC_LINKEDIN_URL` | "Connect on LinkedIn" button | Button becomes "Connect on Instagram" |

These values are baked in when you build. Change one, then build again. They are all public, so never put a password here.

## Deploy to Hostinger

### Option A: upload the files (works on every plan)

1. Run `npm run build`. This creates a folder called `out`.
2. In hPanel, open **Files > File Manager > public_html** for your domain.
3. Upload everything **inside** `out` (not the folder itself). Include the hidden `.htaccess` file, which handles HTTPS, caching and the 404 page.
4. Make sure SSL is active for the domain before visiting, because `.htaccess` redirects to HTTPS.

To update the site, build again and replace the files.

### Option B: build from GitHub

If your plan includes Hostinger's Node.js / web app hosting, connect the repository and use build command `npm run build`, output directory `out`, Node 20 or newer. Add the variables above in its environment settings.

## Preview link on GitHub

Every push to `main` rebuilds a preview on GitHub Pages (`.github/workflows/preview.yml`). It is hidden from search engines so it doesn't compete with the real domain. Its contact details come from the repository's **Settings > Secrets and variables > Actions > Variables**, using the same names as the table above. The preview sets `NEXT_PUBLIC_BASE_PATH` for itself. Leave that unset for Hostinger.

## Update the content

Everything you would normally change is in `src/content`. You don't need to touch the design.

| To change | Edit |
| --- | --- |
| Your story | `story.ts`. Two chapters are waiting with `published: false`. The results list is here too |
| Case studies | `case-studies.ts`. Replace a template, set `placeholder: false` |
| Interviews | `videos.ts`. Add the YouTube ID, then save a thumbnail as `public/video/<id>.webp` (1280 x 720) and `public/video/<id>-640.webp` |
| Instagram posts | `instagram.ts`. Add the code from the post's URL and a headline |
| Statistics, process stages | `system.ts` |
| Services | `expertise.ts`. A new service also needs a drawing in `components/sections/Schematic.tsx` |
| Industries | `markets.ts` |
| Photos | `public/images`. Keep the names, or update `story.ts` |

The statistics dial lights up in groups to match each number. If you change the numbers, update the list in `tickColour` in `components/engine/Engine.tsx` too.

## How the motion works

- `components/engine` is the 3D engine. It is generated in code, so there is no model file to download. `pose.ts` describes where every part sits for each scene.
- Sections report their scroll progress to `lib/stage.ts`, and the engine reads it once per frame. Rendering stops while the engine is covered.
- Pinned scenes use CSS `position: sticky`, with GSAP ScrollTrigger driving the timelines. Don't switch them to ScrollTrigger's `pin`: it looks the same but fails Google's layout shift metric.
- Headlines animate the width axis of the Archivo typeface. `lib/lockLines.ts` fixes the line breaks first so nothing below them moves.
- Phones get lighter versions. Devices that struggle drop 3D resolution automatically. Visitors who ask for reduced motion get a calm, complete version of the page.
