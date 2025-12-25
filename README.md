# Portfolio

This is a minimal static portfolio scaffold.

To view locally, open `index.html` in your browser or run a simple HTTP server:

```bash
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

Next steps:
- Replace text and add project links/images in `index.html`.
- Customize `styles.css` to match your brand.
- Optionally deploy to GitHub Pages, Netlify, or Vercel.
 
React app notes:

 - The React source is in `src/`. Entry point: `src/index.jsx` and `src/App.jsx`.
 - Components: `src/components/Header.jsx`, `About.jsx`, `Work.jsx`, `HeroCanvas.jsx`.
 - Sanity client wrapper: `src/sanity/client.js` — DO NOT remove; provide `SANITY_PROJECT_ID` and `SANITY_DATASET` via env or edit the file.
 - To run locally (recommended approach):

```bash
# from d:/portfolio
npm install
npm run start
```

 - The project uses Vite for development. To build:

```bash
npm run build
npm run preview
```

 - Linting (Airbnb) is configured in `.eslintrc.json`. Install dev deps and run `npm run lint`.

Next steps I can do for you:
 - Add project images and wire them from Sanity.
 - Replace the `HeroCanvas` placeholder with a GLTF scene and DRACO support.
 - Add `Skills`, `Testimonial`, and `Contact` components and finalize responsive nav.
