# IVY moda UI clone

A responsive React + Vite storefront inspired by the public IVY moda homepage.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the app and deploys the `dist` directory whenever code is pushed to `main`.

In the repository settings, open **Pages** and set **Build and deployment → Source** to **GitHub Actions**.

The Vite base path is configured for this repository: `/ivymoda-clone/`.
