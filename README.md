# porto

Personal portfolio for **gavia.loc.cc**. React 19, Vite, Tailwind CSS 4. English and Indonesian, switched from the top bar (also `?lang=en` / `?lang=id`).

All words live in `src/content.js`, side by side in `en` and `id`.

## Run

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages on gavia.loc.cc

1. Every push to `main` builds and deploys through `.github/workflows/deploy.yml`.
2. GitHub → repo **Settings → Pages**: source **GitHub Actions**, custom domain `gavia.loc.cc`, then tick **Enforce HTTPS** once it is offered.
3. Yunamo → **Domain management → gavia.loc.cc → Manage**: add a `CNAME` record for `gavia.loc.cc` pointing to `nicodemusbenaya.github.io`.

## Design

Built to the rules of [taste-skill](https://github.com/Leonxlnx/taste-skill) 2.5, applied by hand: one section per screen, equal edges, the work shown as live HTML UI, real tool icons (Simple Icons), one accent, hover lift and press, a hero entrance and no scroll fade-ins.
