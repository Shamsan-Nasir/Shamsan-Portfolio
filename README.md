# Shamsan Nasir — portfolio

Next.js App Router / TypeScript. Install Node 22, then `npm install`, `npm run dev`. Open http://localhost:3000. For production run `npm run typecheck`, `npm run lint`, `npm run build`, `npm start`. Dependency installation could not be tested in the preparation environment (npm DNS unavailable); the first successful install generates the lockfile. Commit that lockfile.

## Content and submission checklist
- Replace `public/images/shamsan-portrait.webp` with an authentic professional photo (existing image is generated).
- Set `profile.phone` in `src/data/portfolio.ts` to the verified public phone number.
- Put the actual PDF at `public/resume.pdf` and video under two minutes at `public/videos/resume.mp4`. The homepage detects them on build/dev render. Rebuild after adding assets. Add captions/transcript as appropriate.
- Verify the project links, personal contributions, status, client-only repositories and academic dates. EventHive is a backend project; its repository is not a client repo. Do not mislabel it. The included project illustrations are conceptual, not screenshots. Replace with real captures when available.
- The two journal articles are grounded in the supplied RentSnap specification and the portfolio brief's icon import issue; confirm the details and add first-person experience before submission if the evaluator requires personal stories.
- Confirm MSc status before adding it. Set NEXT_PUBLIC_SITE_URL to the real hosted URL. Deploy to a Next.js-compatible host and verify all routes and links publicly.

## Design
Dark violet, system Arial/Helvetica, sticky navigation, direct pointer halo (native cursor retained), subtle frame entrance, no forced clipping. Sections target a viewport on desktop but expand on short or narrow screens for accessibility. Project and journal pages are separate static routes. Server components render content; only navigation, cursor, resume interaction and experiments use client state.

## Engineering lab
Three local educational experiments: inventory guard, request lifecycle and relational data. Add metadata to `src/data/experiments.ts`, a corresponding experiment kind and implementation in `src/components/experiment.tsx`. The dynamic lab route and home listing use the registry. No live API is called.

## Verification
Run the commands above and test at 320, 390, 768, 1024, 1440 and 1920 pixels. Verify keyboard navigation, reduced motion, mobile menu, project/blog/lab routes, video and PDF, and external links. No production build or browser rendering was completed during preparation because dependencies could not be downloaded.

## Chapter edition

The homepage now uses a continuous canvas, chapter-inspired framing, interactive technology spotlight, three-frame personal storyboard and an in-place experiment selector. Project, journal and lab pages share the navbar's outer content width; article prose retains a readable inner measure. The navigation includes a scroll progress indicator. Native focus and reduced-motion behavior are preserved. New experiments still use the existing registry and Experiment component.

Validation: TypeScript source syntax parsed without diagnostics using the available global compiler. Dependencies were unavailable in the offline npm cache; full typechecking, production build and browser testing remain required. Personal assets and external links still need confirmation.

## V4 content maintenance
- `src/data/portfolio.ts`: profile, navigation, projects, technology groups and journal posts. Home shows two journal entries; `/blog` lists all.
- `src/data/approach.ts`: ordered process stages, descriptions and outcomes.
- `src/data/experiments.ts`: experiment metadata and related project slugs. Home shows first three; `/lab` lists all. For a new experiment kind, add its implementation to `src/components/experiment.tsx` as well.
- Technology brand colors and icon mappings live in `src/components/technology-icon.tsx`.
- Keep project slugs stable so existing links continue working. Confirm project associations and personal claims before publication.
