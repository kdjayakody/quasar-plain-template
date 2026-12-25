# Quasar Plain Template by KDJ

All the templates of Quasar Framework are really great. But I wanted to remove all the unnecessary elements for a developer who likes to develop quasar without additional components. This is my start of quasar repos. All the repos with my Quasar Expereince will be updated with this template.

**Live demo:** [https://kdjayakody.github.io/quasar-plain-template/](https://kdjayakody.github.io/quasar-plain-template/)

## What's included

- A minimal Quasar v1 (Vue 2) starter with a layout (toolbar and drawer), an index page that shows the KDJ logo, and a 404 page.
- Sass with indented syntax
- Auto import of in-use Quasar components and directives
- Vuex, Axios, Vue I18n
- Yarn

### Added

- Dynamic routes (SPA, PWA, etc.) through `src/router/spa.routes.js` and `src/router/pwa.routes.js`
- Quasar conf
  - `vueRouterMode = hash` so GitHub Pages can serve every route
  - production `publicPath = /quasar-plain-template/`
  - `path` and `quasar-env` imported
- `.env.example`
  - `API_URL`, `PUBLIC_PATH`
- Axios: env path ready
- GitHub Actions workflow that builds `dist/spa` and deploys it to GitHub Pages

### Future updates

- `.env` support
- Store basics
- Sample pages

## Tech stack

- Vue 2 + Quasar Framework v1 (`@quasar/app` v2)
- Vuex, Axios, Vue I18n
- `quasar-dotenv` for environment variables

## Prerequisites

- **Node.js 14.x** (tested with **14.21.3**). This Quasar v1 app depends on `node-sass@4.14.1`, which does not support current Node.js LTS releases.
- Yarn 1.x (recommended; `yarn.lock` is committed) or npm 6+
- Git

If you use nvm:

```bash
nvm install
nvm use
```

## Getting started

### Install the dependencies

```bash
yarn
```

Or with npm:

```bash
npm install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
yarn dev
```

Or:

```bash
npm run dev
```

The Quasar CLI also works if it is installed globally (`quasar dev`).

### Build the app for production

```bash
yarn build
```

Or:

```bash
npm run build
```

The production SPA is written to `dist/spa`. Asset URLs are prefixed with `/quasar-plain-template/` so the build can be hosted at [https://kdjayakody.github.io/quasar-plain-template/](https://kdjayakody.github.io/quasar-plain-template/).

## GitHub Pages

Pushes to `main` run [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml), which builds the SPA with Node.js 14.21.3 and deploys `dist/spa`.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## License

This project is licensed under the [MIT License](LICENSE).
