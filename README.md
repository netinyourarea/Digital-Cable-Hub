# Digital Cable Hub

Marketing site for a fiber internet & cable TV provider. Built as a client-side single-page app
with React, TanStack Router (file-based routes in `src/routes`), Tailwind CSS 4 and Vite.

```bash
npm install
npm run dev      # local dev server
npm run build    # static SPA output in dist/
npm run preview  # preview the production build
npm test         # vitest
```

Host `dist/` on any static host with a fallback to `index.html` (see `public/_redirects`).
