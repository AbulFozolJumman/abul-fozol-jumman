# Abul Fozol Jumman

[Live portfolio](https://abul-fozol-jumman.netlify.app/)

This portfolio is a static single-page application built with React, React Router,
Vite, Tailwind CSS, and JavaScript.

## Local setup

Use Node.js 26 LTS (26.14.0 or later within the 26.x line) and npm 11.21.2 or later
within the 11.x line. The `.nvmrc` records the tested Node version. With nvm,
run `nvm use` from the repository root. In Windows PowerShell, use `npm.cmd`
in the commands below if script execution policy blocks `npm.ps1`.

| Command | Purpose |
| --- | --- |
| `npm ci` | Install the versions recorded in `package-lock.json`. |
| `npm run dev` | Start the local development server with Fast Refresh. |
| `npm run lint` | Run ESLint with warnings treated as failures. |
| `npm run build` | Build the site into `dist/`. |
| `npm run preview` | Serve the production build locally for verification. |
| `npm audit` | Check the full dependency tree for known advisories. |
| `npm audit --omit=dev` | Check the production dependency tree. |

No environment variables are required for local development. Vite embeds any
`VITE_*` variables used by client code into the public bundle, so keep secrets
out of those variables.

## Static hosting

Use `npm run build` as the build command and publish `dist/`. On Netlify, the
build must use the Node version in `.nvmrc` and a compatible npm version. Review
any existing `NODE_VERSION` or `NPM_VERSION` overrides before the next build.
The `public/_redirects` rule is copied into `dist/` and serves `index.html`
for direct requests to `/allProjects`. Configure an equivalent internal rewrite
on other static hosts. The published files require no Node server.

The current Tailwind and animation tooling targets modern browsers. Use
Chrome or Edge 111+, Safari 16.4+, or Firefox 128+.
