# Elijah Adio — personal brand website

A five-page React + Vite + TypeScript website with a navy-and-gold design, responsive layouts, 30 labelled portfolio concept studies, a guided FAQ assistant, and Netlify Forms integration.

## Run locally

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Production build: `npm run build`. Preview: `npm run preview`. Type-check: `npm run check`.

## Edit content

- `src/config/site.ts`: name, phone, WhatsApp message, marketplace links and availability.
- `src/data/content.ts`: services, FAQs, technologies, process, industries, authentic testimonials.
- `src/data/projects.ts`: all 30 project entries, categories, proposed features, demo URLs and GitHub URLs.
- `src/styles/main.css`: colours, typography, layouts and breakpoints.
- `src/pages`: five pages and custom 404.
- `public/images`: optimized portrait and social image.

Projects are explicitly concepts, not completed applications or client engagements. Add real demos and repository URLs to a project when available; unavailable links are not rendered. Illustrative interface data never represents client results. The testimonial placeholder is unpublished; publish only authentic approved feedback. Marketplace links were supplied by the owner; no ratings or verification badges are claimed.

## Public environment configuration

Copy `.env.example` to `.env` for local configuration. These values are public build-time settings, not secrets:

| Variable                     | Purpose                                                                                                                                |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_CONTACT_EMAIL`         | Complete owner email address. Empty hides email links.                                                                                 |
| `VITE_SITE_URL`              | Full HTTPS production origin, with no trailing slash. Used for canonical URLs and sitemap. Netlify's build-time `URL` is the fallback. |
| `VITE_NETLIFY_FORMS_ENABLED` | Set to `true` after enabling Netlify form detection. Default `false` prevents false local success.                                     |

Rebuild after changing these values. Never put private credentials in a variable beginning `VITE_`.

## GitHub → Netlify

The intended repository is `https://github.com/ElijahDigital/Elijahclaudewebsite`.

The supplied source folder is not a clone of that remote. Inspect the existing repository before copying changes into it; preserve existing work. Using GitHub Desktop is a straightforward option: clone the repository, copy this source into the clone (excluding `node_modules` and `dist`), review the diff, commit, then push. Do not force-push or overwrite unknown remote content.

In Netlify, import the existing GitHub repository and choose the branch containing this project. If the files are at repository root, leave the base directory empty. If they are in a subfolder, set the base directory to that folder.

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: 22 (declared in `netlify.toml`)

The build creates standalone HTML entry files for all five routes, so refreshing `/about`, `/services`, `/portfolio` and `/contact` works. Unknown routes return the custom 404 document with HTTP 404. Client navigation uses React Router. SEO metadata and the sitemap are generated during the build. The site URL is intentionally unconfigured until a Netlify site exists.

## Enable and verify inquiries

1. Open the Netlify project’s Forms area and enable form detection.
2. Set `VITE_NETLIFY_FORMS_ENABLED=true` in the Netlify environment variables.
3. Deploy again. Netlify discovers the hidden `project-inquiry` form in the built HTML.
4. Confirm the form appears in Netlify. Submit a clearly labelled test inquiry on the deployed site.
5. Verify the record in Netlify Forms; configure submission notifications to your complete email address if desired.

The frontend sends a real URL-encoded POST with `form-name`, all form fields and the honeypot field. It shows success only after a successful HTTP response. Network failures display a retry/WhatsApp message. Local previews do not submit or claim success. The selected contact method requires a visitor phone number for WhatsApp/phone callbacks. No inquiry is sent just by chatting with the assistant.

Official setup: https://docs.netlify.com/manage/forms/setup/

## Assistant

“Elijah’s AI Assistant” is a structured, local FAQ/service assistant. It clearly identifies that it has no live AI connection, recommends service paths, links to the portfolio and process information, and directs visitors to the inquiry form, WhatsApp or telephone. It does not send messages, provide firm quotes or claim to contact Elijah. Chat messages remain in memory and reset on refresh. No API key is required.

A future LLM integration must call a server-side Netlify function with a server-only secret, input limits, rate limits and appropriate data handling. Do not add an API key to browser code.

## Domain — deferred as requested

Use the Netlify-generated address first. When ready, add the exact chosen subdomain to Netlify’s Production domains and follow its pending DNS verification instructions. If Namecheap hosts the authoritative DNS, add the subdomain CNAME there pointing to the exact Netlify site hostname supplied by Netlify. Leave unrelated root, www, mail and verification records unchanged. Set the preferred domain in Netlify, verify DNS and HTTPS, then update `VITE_SITE_URL` and redeploy.

If the root or www domain is later requested, use Netlify’s current apex and www guidance; those are separate DNS changes and are not required for a standalone subdomain.

Official DNS guidance: https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/

## Project scope and remaining setup

- Full email address not supplied; email links stay hidden.
- Domain intentionally deferred.
- No fake testimonials, clients, project metrics, qualifications or work history.
- End-to-end delivery can be verified only after deploying to the owner’s Netlify account.
- Browser/runtime verification status is recorded in `QA.md`.

## Browser verification

After `npm run build`, start `npm run preview -- --port 5173` in another terminal. With Microsoft Edge installed, run `npm run test:browser`. Tests use headless Edge with GPU acceleration disabled for compatibility, check local preview only, and save captures and reports in the ignored `test-results/` folder. The local form test does not send a real inquiry. These tests do not replace the live Netlify submission verification described above.
