# Quasar Plain Template by KDJ

All the templates of Quasar Framework are really great. But I wanted to remove all the unnecessary elements for a developer who likes to develop quasar without additional components. This is my start of quasar repos. All the repos with my Quasar Expereince will be updated with this template.

## What's included

- A minimal Quasar v1 (Vue 2) starter with a layout (toolbar and drawer), an index page that shows the KDJ logo, and a 404 page.
- Sass with indented syntax
- Auto import of in-use Quasar components and directives
- Vuex, Axios, Vue I18n
- Yarn

### Added

- Dynamic routes (SPA, PWA, etc.) through `src/router/spa.routes.js` and `src/router/pwa.routes.js`
- Quasar conf
  - `vueRouterMode = history`
  - `path` and `quasar-env` imported
- `.env.example`
  - `API_URL`, `PUBLIC_PATH`
- Axios: env path ready

### Future updates

- `.env` support
- Store basics
- Sample pages

## Tech stack

- Vue 2 + Quasar Framework v1 (`@quasar/app` v2)
- Vuex, Axios, Vue I18n
- `quasar-dotenv` for environment variables

## Getting started

**Prerequisites:** Node.js, Yarn, and the Quasar CLI for Quasar v1 (`@quasar/cli`).

### Install the dependencies

```bash
yarn
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)

```bash
quasar dev
```

### Build the app for production

```bash
quasar build
```

## License

This project is licensed under the [MIT License](LICENSE).
