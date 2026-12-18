# Bezalel Labs website

The corporate website of Bezalel Labs, an applied AI studio that builds practical AI applications. The site is a
Next.js 16 application with static pages, Tailwind CSS 4 and no client-side JavaScript of its own.

## Commands

You need Node.js 20 or later.

1. Install the packages: `npm install`.
2. Start the development server: `npm run dev`. Then open http://localhost:3000.
3. Check the code: `npm run lint`.
4. Build the production site: `npm run build`.
5. Run the production build: `npm start`.

## Before launch

The site shows only verified facts. When a fact is not set, the site hides the related line. Do these
steps before you make the site public:

1. Set the company facts in `src/content/site.ts`:
   - `email`: a domain-based address.
   - `address`: the registered business address.
   - `phone`: optional.
   - `registrationNumber`: the CAC number, after CAC confirms it.
   - `socials`: the company accounts, for example LinkedIn or X.
2. Add the URL of the Edos website to the Edos entry in `src/content/projects.ts`.
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to the public origin, for example
   `https://your-domain`. The metadata, the sitemap and `robots.txt` use this value.
4. Ask a lawyer to review the Privacy Policy (`src/app/privacy/page.tsx`) and the Terms of Service
   (`src/app/terms/page.tsx`). If you add analytics, cookies or a form, update the Privacy Policy.
5. Confirm the status of each project in `src/content/projects.ts`. Product Scout has the status
   "Working prototype". Remove its entry if it must not appear on the site.
6. Check the McKinsey figures in the introduction of the guide against the 2026 report. The figures
   came from search results, because the McKinsey website did not answer during the build. The file
   is `src/content/writing/precise-not-popular.mdx`.
7. Optional: add your own examples to the guide. The draft had six places for a story from your work.
   The site version removes these places, so the text reads without them.

## Where the content is

| What | File |
| --- | --- |
| Company facts | `src/content/site.ts` |
| Projects | `src/content/projects.ts` |
| Approach, What we build, Process | `src/content/home.ts` |
| Hero, Studio, Contact copy | `src/components/home/` |
| Legal pages | `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` |
| The guide "Precise, not popular" | `src/content/writing/precise-not-popular.mdx` (text), `src/content/writing.ts` (title, date) |
| Design tokens | `src/app/globals.css` (the `@theme` block) |

## Add a project

1. Add an entry to the `projects` list in `src/content/projects.ts`.
2. Set `kind` to `Product`, `Research`, `Applied AI` or `Experiment`. The homepage shows each
   experiment in the "Experiments" group and every other kind as a full-width entry.
3. Set `url` only when the project has a live public website.
4. Give the project a visual. Use a screenshot if you have one (see the next section). If not, draw a
   diagram in `src/components/diagrams/` and add a case for it in `src/components/diagrams/index.tsx`.

The hero index and the "Selected work" section read the same list, so no other change is necessary.

## Edit the guide

The guide is a Markdown file with MDX support. Edit the text in
`src/content/writing/precise-not-popular.mdx`.

- Each `## ` heading is a chapter. The table of contents reads these headings, so a new chapter
  appears there without other changes.
- Tables, lists and links use normal Markdown syntax.
- Do not type a `{` or a `<` in the text. MDX reads these characters as code.
- When you change the guide, update `published` in `src/content/writing.ts` only for a new edition.

### Speed of the guide

The guide is long, so the page keeps the browser work small.

- `src/lib/rehype-chapters.mjs` puts each chapter in a `<section class="chapter">`.
- The `.chapter` rule in `src/app/globals.css` sets `content-visibility: auto`. The browser does
  the layout and the paint only for the chapters near the screen.
- The same rule gives an estimate of the chapter height. If you make the chapters much longer or
  shorter, measure the mean height again and update the two values.
- On the guide, a contents link jumps to its chapter at once. A smooth scroll stops short, because
  each chapter grows when it shows.

Test the speed with a production build (`npm run build`, then `npm start`). The dev server
renders each page on request and does not prefetch links, so it is always slower.

## Add a screenshot

1. Put the image in `src/assets/`. Use a 3:2 ratio.
2. Import the image at the top of `src/content/projects.ts`.
3. Set the `visual` of the project to `{ type: "image", src: theImport, alt: "...", caption: "..." }`.

Do not publish a screenshot of client work without permission from the client.

## Design system

The site looks like a page from an engineering notebook. The tokens are in the `@theme` block of
`src/app/globals.css`.

- **Colours:**
  - Paper `#EBEFE5` is the page, with a dot grid.
  - Plate `#F7F8F3` is a figure sheet. The `plate` utility adds a square grid. The `sheet`
    utility gives a plain sheet for text.
  - Ink `#172131` is for text and frames. Graphite `#4B5751` is for secondary text.
  - Grid, Rule and Stone are for lines only. They do not have enough contrast for text.
  - Mark `#2247B0` is the only accent. Use it only for notes on drawings and for the main idea
    of a diagram.
- **Type:** Archivo, one variable family with a width axis.
  - The `face-condensed` utility gives condensed bold for headings.
  - The `face-narrow` utility gives a narrower heading for smaller titles.
  - The `face-note` utility gives slanted blue notes, like technical lettering.
  - Text uses the normal width.
- **Structure:**
  - Each section starts with a heavy ink rule.
  - Each project is a numbered figure with a title block. The figure numbers follow the order of
    `src/content/projects.ts`.
  - The footer is the title block of the drawing.
- **Motion:** the opening drawing draws itself once. There is no other motion. Users who ask for
  reduced motion see the finished drawing at once.
- **Diagrams:** 1px lines on a grid sheet. Each caption starts with "Diagram." so that no one takes
  a diagram for a screenshot.

## Skills

The `.claude/skills/` folder holds the agent skills used to design and write this site:
`frontend-design`, `web-design-guidelines`, `vercel-composition-patterns`,
`vercel-react-best-practices`, `copywriting`, `copy-editing` and `product-marketing`.
The copy skills read `.agents/product-marketing.md` for the positioning of the studio.

The Open Graph images and the app icons use Archivo Condensed Bold from `assets/fonts/`, under the
SIL Open Font License (`assets/fonts/OFL.txt`).
