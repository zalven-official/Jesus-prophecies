# Jesus Prophecies

A Scripture-centered frontend built with React, TypeScript, Vite, TanStack
Router and Query, Tailwind CSS, and shadcn/ui configured for Base UI.

## Requirements

- Node.js `26.15.0` (also pinned in `.nvmrc`, `.node-version`, and `mise.toml`)
- Bun `1.4.5` (also pinned in `.bun-version` and `mise.toml`)

Use Bun to keep the runtime and lockfile consistent:

```sh
bun install
cp .env.example .env
bun run dev
```

## Scripts

```sh
bun run dev           # Start the Vite development server
bun run build         # Type-check and create a production build
bun run preview       # Preview the production build
bun run typecheck     # Run TypeScript project checks
bun run lint          # Lint with ESLint and Perfectionist
bun run format:check  # Check formatting with Prettier
bun run test          # Run Vitest tests
bun run seo:check     # Validate built SEO metadata and crawler files
```

## UI components

`components.json` is configured for shadcn/ui's Base UI-based `base-nova`
style. Add components with:

```sh
bunx shadcn add button
```

Tailwind CSS v4 is loaded through the Vite plugin. Shared class utilities are
available from `@/lib/utils`.

## GitHub Pages deployment

The workflow in `.github/workflows/pages.yml` builds and deploys `main` to
GitHub Pages after lint, tests, formatting, and SEO-output checks pass. It
reads the Node and Bun pins from `.nvmrc` and `.bun-version`, and derives the
site URL and base path from GitHub Pages so project-name casing stays correct.

For the first deployment, open the repository's **Settings → Pages** and set
**Build and deployment → Source** to **GitHub Actions**. Then push to `main`
or run the workflow manually from the Actions tab.

## Search metadata

The HTML includes canonical, robots, Open Graph, and Twitter metadata plus
`WebSite` and `WebPage` JSON-LD. The production build derives the canonical URL,
sitemap, `llms.txt`, app manifest, and asset base path from GitHub Pages.
`bun run build` checks those outputs and asserts that the homepage stays blank.

GitHub Pages project sites cannot provide the host-level
`https://zalven-official.github.io/robots.txt` from this repository. A
`robots.txt` placed under this project's `public/` directory would be served
at the project subpath, where standard crawlers do not look for it, so it is
intentionally not included. Add the Sitemap directive to the host-root file
in the user-site repository, or submit
`https://zalven-official.github.io/jesus-prophecies/sitemap.xml` directly in
Search Console and Bing Webmaster Tools. Metadata can help discovery and
sharing. `llms.txt` is also available under the project subpath; publish a copy
at the host root from the user-site repository if a crawler expects
`/llms.txt`. A blank page has little indexable on-page content, so metadata
alone cannot guarantee search visibility or rankings.
