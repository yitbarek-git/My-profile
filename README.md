# Yitbarek.K Portfolio

A static portfolio for Yitbarek K, a junior full-stack developer and technology and education content creator. The site highlights software projects, technical experience, writing, and development gear.

## Routes

- `/` — About, projects, experience, contact, and GitHub activity
- `/projects/` — Project descriptions and repository links
- `/gear/` — Development setup
- `/blogs/` — Programming guides and technology writing

## Project layout

- `src/app/` contains static App Router pages and metadata.
- `src/components/` contains shared UI and page sections.
- `src/data/` contains site, social, project, and experience data.
- `public/` contains checked-in images and sound files.

The site uses Next.js static export. The production build writes the static site to `out/`; it does not require a Node server at deployment time. GitHub Pages deployment is configured in `.github/workflows/deploy.yml`. The workflow supplies `PAGES_BASE_PATH` for project pages, and local builds use an empty base path by default.

## Local development

```sh
npm ci
npm run dev
```

## Quality checks

```sh
npm run test:run
npm run lint
npx tsc --noEmit
npm run build
npx playwright install chromium
npm run e2e
```

To preview the exported site, run `npm run build` followed by `npm run start`; this serves the contents of `out/` as static files.
