# Jeffrey Azuatalam portfolio

A responsive, backend-free portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide, and React Router.

## Local setup and draft review

Use Node.js 22.12 or later. Run:

```sh
npm install
npm run dev
```

Open the printed local URL. When a local draft catalog is present, the Work page includes its case studies and filters. The production build excludes local draft routes, copy, and artwork.

## Edit or approve a project

Place private drafts in `src/projects.local.ts` as a named `draftProjects` export and store their images in `public/images/drafts/`. Both paths are ignored by Git. Approved projects go in the centralized catalog in `src/projects.ts`. Each entry defines its slug, status, attribution, categories, content, and visual assets. Put project images in `public/images/<slug>/`, use optimized assets, and update the catalog image path. The layout mockups in `src/components/ProjectArtwork.tsx` provide adaptable starting points.

After Jeffrey has reviewed and contributed to a project and approves it for publication, move its entry and artwork into the public catalog and asset folders, and set its status to `published`. Preserve the appropriate concept or AI-assisted label, and include measured outcomes only when verified. Any category used by an available project automatically appears in the project filters.

## Résumé, profile, and contact

Copy `.env.example` to `.env.local`. Configure only details Jeffrey has approved for public sharing.

- Verify jobs, dates, responsibilities, education, certifications, and skills against Jeffrey’s actual résumé before editing `src/profile.ts`.
- The site uses `public/resume.pdf` by default. Replace it with an approved public copy, or set `VITE_RESUME_URL` to an approved public HTTPS PDF URL.
- Set `VITE_CONTACT_EMAIL` to enable the email link and form. The form opens a draft in the visitor’s email app. The visitor sends it there.
- The site links to Jeffrey’s verified public LinkedIn profile by default. Use `VITE_LINKEDIN_URL` to replace it after verifying the new URL.
- Set `VITE_OPEN_TO_REMOTE=true` only after Jeffrey confirms his availability.
- Replace the abstract hero with a real portrait only if Jeffrey provides one and approves its use. Update `public/images/social.jpg` to replace the default sharing image.

All Vite variables above are public configuration. Keep private information and secrets out of the source and portfolio assets.

## Production build and Vercel

Run `npm run build` to type-check and generate `dist`. The build emits an HTML entry with crawler-readable metadata for each public route and a custom `404.html`. It copies only the approved project assets, the favicon, the share image, and the configured local résumé. You can use `npm run preview` for a local production preview.

Import the project into a Vercel account using the Vite preset and add the approved environment variables. Set `VITE_SITE_URL` to the canonical HTTPS URL if using a custom domain. Vercel’s production hostname supplies a fallback for absolute sharing URLs. Use Vercel’s production deployment with deployment protection disabled for that public URL. Verify the home, work, about, experience, and contact URLs, an approved case study if present, and the custom 404 on the deployed site.
