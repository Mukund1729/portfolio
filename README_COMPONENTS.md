Components added/updated:

- `src/components/Header.jsx` — Strong one-line intro, role identity, nav, Framer Motion.
- `src/components/About.jsx` — Confident professional copy, education and experience, cards.
- `src/components/Work.jsx` — Sanity fetch with fallback, animated project cards showing prioritized projects.
- `src/sanity/client.js` — Sanity client wrapper (do NOT remove; provide your projectId/dataset).
- `src/utils/motionVariants.js` — Shared animation variants for consistent motion.
- SCSS modules under `src/styles/components` and `src/styles/main.scss`.

Notes:
- Sanity integration is preserved and used for the `Work` fetch. If you don't have Sanity set up locally, the components fall back to built-in project data.
- For 3D visuals, integrate `@react-three/fiber` and place a small canvas in `Header.jsx` or a dedicated component — a placeholder comment is present.
- Install required dependencies to run a React app: `react`, `react-dom`, `framer-motion`, `@sanity/client`, `@sanity/image-url`, `three`, `@react-three/fiber`.

Next suggestions:
- Wire components into your existing React route/layout (import and render `Header`, `About`, `Work`).
- Add ESLint config (Airbnb) and run linting; keep components small and testable.
