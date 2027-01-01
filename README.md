# Bhadreshkumar Malankiya, portfolio

Next.js 16, React 19, TypeScript, GSAP (ScrollTrigger, SplitText) and Lenis. No WebGL on the main site.

The portrait stays on screen while the story changes around it. Every colour is taken from the photo, and the variable width of the typeface carries meaning: a shorter wait is a narrower word.

## Development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

Use Node.js 22.13 or newer supported LTS. `npm run start` serves the production build. Vercel deploys the `main` branch.

## Where things are

- `src/components/home/` holds the home page, one file per section. `HomeMotion.tsx` contains all scroll motion. The page reads top to bottom without it, which is what reduced motion and no-JavaScript visitors get.
- `src/app/site.css` is the only stylesheet.
- `src/data/portfolio.ts` is the public project presentation and `src/data/projects.ts` the base records. Only defensible claims belong there. `src/data/profile.ts` holds identity and contact details.
- `public/images/portrait.webp` is the cut-out portrait. `portrait-card.png` is the version used by the share image.
- `public/lab/live-building.html` is a standalone 3D demo.

## Checks

`npm run lint`, `npx tsc --noEmit`, `npm run build`, then `node scripts/portfolio-smoke.mjs` against a running server.

Note: ascendxi.com has used several files in `public/images/` by direct link. Check there before renaming or deleting an image.
