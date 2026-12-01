# UofT AI Website

Built with [React](https://react.dev/), [Vite](https://vite.dev/),
[Tailwind CSS](https://tailwindcss.com/), and [shadcn/ui](https://ui.shadcn.com/).

## Getting Started

Requires Node.js 22.22 or newer. Clone the repository and run `pnpm install` to
install all the dependencies.

## Available Scripts

### `pnpm dev`

Starts the development server at [http://localhost:5173](http://localhost:5173)
with hot reloading.

### `pnpm build`

Type-checks the project and builds it for production to the `dist` folder.

### `pnpm preview`

Serves the production build locally for a final check before deploying.

### `pnpm lint`

Lints the code using [Oxlint](https://oxc.rs/docs/guide/usage/linter).

### `pnpm format`

Formats the code using [Oxfmt](https://oxc.rs/docs/guide/usage/formatter).

## Deployment

The site is deployed on [Vercel](https://vercel.com/). `vercel.json` sets the
framework preset and rewrites all routes to `index.html` so client-side routing
works on direct page loads.
