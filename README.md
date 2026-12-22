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

A cobalt cover and closing with a 3D mascot, and one colour world per project. Colours live in `src/index.css` and, per project, in `src/content.js`.

The 3D scenes are modelled in code in `tools/3d/scenes.py` and rendered with Blender Cycles to `public/3d`. To change one (Python 3.13):

```bash
pip install bpy==5.3.1 pillow
python tools/3d/scenes.py taxi --size 1000 --samples 64 --out out   # one scene, or a comma separated list
python tools/3d/scenes.py hero --size 900 --samples 64 --out out --yaw $(seq -36 4 36)   # mascot rotation
python tools/3d/export.py out public/3d
```
