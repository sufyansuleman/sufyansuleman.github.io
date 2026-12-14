# Maintaining the site

Personal academic website for Sufyan Suleman: research tools, scientific apps, courses,
publications, projects, CV and contact. Built with Astro 7 and Tailwind v4, deployed to
GitHub Pages by GitHub Actions.

## Commands

```sh
npm install
npm run dev          # local server at http://localhost:4321
npm run build        # static build to ./dist
npm run preview      # serve the production build
npm run fetch        # refresh GitHub repo metadata and ORCID/OpenAlex publications
npm run book:import   # re-import the books from my_Books, with font, spacing and read counter applied
npm run cv:pdf       # build a local CV PDF from src/data/cv.yml (needs Quarto; not published on the site)
npm run og           # regenerate public/og.png (share image) from profile.yml
npm run screenshots  # capture documentation-site thumbnails for tools and courses
```

On Windows Git Bash, prefix commands with `export PATH="/c/Program Files/nodejs:$PATH"` if
`npm` is not found.

## House rules

- No em dashes or en dashes anywhere. Use commas, colons, full stops, or a hyphen in ranges.
- Page headlines are plain nouns ("Courses", "Research Tools"). No slogans.
- British spelling. Plain wording, no marketing language.
- Contact is email only. No forms.

## How to add or change things

**A new paper.** Add it to your ORCID record. Then run `npm run fetch:pubs` and commit
`src/data/generated/works.json`. To assign topics or add Supplementary/Code/App buttons, add an
entry keyed by DOI in `src/data/publications.yml`. To hide a work, add its id to `exclude`.
The weekly deploy also refreshes publications automatically.

**A new tool or course.** Add an item to `src/data/catalog.yml` (this file decides what
appears on the site and in which category; a repo not listed here never appears). Give it a
`cover:` block (`what`, `audience`, `keyword`, `motif`) for the generated card graphic, then create
`src/content/<tools|courses>/<slug>.mdx` with the long-form text (frontmatter `slug` must be
the lower-case slug). Run `npm run fetch:github` to pull description and dates.

**A hand-made banner for a detail page.** Drop `public/covers/<slug>.jpg` (16:9, under 300 KB).
It replaces the generated cover on that item's detail page only.

**CV page.** Comes from `src/data/cv.yml` and the bios in `profile.yml`. `npm run cv:pdf` writes `public/cv.pdf` locally; the "Download CV (PDF)" button appears on `/cv/` only when that file exists (it is git-ignored, so it is not deployed by CI).

**Bios, research areas, socials, analytics code.** `src/data/profile.yml`.

**Research page.** `src/data/projects.yml` holds the projects; `research_areas` in `profile.yml` groups them (each area lists project slugs, and the `collaborations` entry renders under the `rare-disease` area). Projects in no area appear under "Earlier work".

**Home page.** Name, title, affiliations and `bio_short` from `profile.yml`; `bio_long` renders on the CV page. Research cards come from `research_areas`. "Selected publications" uses a `selected:` list of ids in `publications.yml` if present, otherwise the 5 newest journal articles.

**Publications page.** `/publications/` lists journal articles (by year) and conference abstracts from ORCID via `src/lib/publications.ts`. Zenodo archives appear at the bottom of `/tools/`. Essays and books appear on the Writing page only (linked from the footer).

**Linking a project to its outputs.** In `projects.yml`, `related` takes DOIs (or `orcid:<put-code>` ids) under `publications`, and catalog slugs under `tools`, `courses` and `datasets`. Research shows them under "Outputs from this project", and the tool and course pages show "Part of the research project" automatically.

**Visitor counter.** Set `analytics.goatcounter` in `profile.yml` to your GoatCounter site code.
The tracking script is omitted until it is set.

## Layout of the code

- `src/pages/` one file per route; `[slug].astro` files build the detail pages.
- `src/components/` Nav, Footer, Card, ProjectCard, Cover (generated SVG card graphics), PubItem,
  SectionHeader, MailLine.
- `src/lib/` loaders: `data.ts` (profile, cv, projects), `catalog.ts`, `publications.ts`.
- `src/styles/global.css` colour and font tokens, dark-mode overrides.
- `scripts/` fetchers, screenshots, cover optimiser, `cv.typ` (Typst CV), `og-image.mjs`,
  `shoot.mjs` (QA screenshots of the built site into `qa/`, ignored by git).
- `.github/workflows/deploy.yml` builds and deploys on push to `main`, on manual dispatch, and
  every Monday (which refreshes publications).

## Checks before publishing

```sh
npm run build
grep -rE "—|–" src scripts README.md --exclude-dir=generated   # must print nothing
MSYS_NO_PATHCONV=1 node scripts/shoot.mjs                     # no OVERFLOW warnings
```
