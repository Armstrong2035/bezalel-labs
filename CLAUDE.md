# Bezalel Labs website: project rules

These rules apply to every task in this project. The founder does not repeat them in each request.

The Next.js rules are in `AGENTS.md`. `next dev` writes that file, so do not edit it here.

@AGENTS.md

## Skills

The project skills are in `.claude/skills/`. `skills-lock.json` records the source of each skill.
Use the skill that fits the task. Do not wait for a request to use it.

| Task | Skills |
| --- | --- |
| Any copy work: read the context first | Read `.agents/product-marketing.md` |
| Change the positioning, the audience or the voice | `product-marketing`, then update `.agents/product-marketing.md` |
| Write new copy, or rewrite a section or a page | `copywriting` |
| Edit, tighten or proofread copy, or change one line | `copy-editing` |
| Design new UI, or change the look of a page | `frontend-design` |
| Review UI, accessibility or UX | `web-design-guidelines` |
| Write or refactor React components | `vercel-react-best-practices`, `vercel-composition-patterns` |

When a task fits more than one row, use all of the skills in those rows. For example, a new
section of the home page uses `copywriting`, `frontend-design` and the two React skills. Then
review it with `web-design-guidelines`.

## The company

- Bezalel Labs (legal name Bezalel Labs Limited) is an applied AI studio in Nigeria. It builds
  practical AI applications.
- Do not call it a software studio. Do not call it a consulting company.
- The studio builds its own AI products, such as Edos. For other companies, it runs an audit and
  then builds the result. This audit and build is its consulting offer.
- The method of the studio is the guide "Precise, not popular", in `src/content/writing/`. Read it
  before you write about the approach or the process.

## Facts and claims

- Do not invent screenshots, customer numbers, testimonials, statistics, performance claims or
  URLs.
- Do not publish a placeholder as a fact. `src/content/site.ts` keeps an unknown fact as `null`,
  and the pages hide it.
- Do not show the client, the retailer, the internal architecture or screenshots of Curl
  Concierge without permission from the client.
- Do not publish Edos output images from the edosAI storage. They show the brand of another
  company.
- Do not use an email address from old chats or files. Use only an address that the founder
  confirms.
- The README lists the facts that are still necessary before launch.

## Design

- The design direction is a technical lab notebook: Archivo with its width axis, ink rules, title
  blocks, figure captions and blue notes. The founder rejected an editorial minimal direction.
- The README section "Design system" gives the tokens and the utilities. Use them. Do not add new
  colours or fonts without a reason.

## Speed

- Pages must open instantly.
- Measure speed on a production build (`npm run build`, then `npm start`). Also measure with a
  4x CPU slowdown for phones. The dev server is always slower, so do not judge speed there.
- Keep `data-scroll-behavior="smooth"` on `<html>` and the chapter sections of the guide. The
  README section "Speed of the guide" tells why.

## Writing

- Site copy follows the voice in `.agents/product-marketing.md`. The guide uses British spelling.
- Code comments, documentation and commit messages use ASD-STE100 Simplified Technical English.

## Checks before you hand back

1. Run `npm run lint`.
2. Run `npx tsc --noEmit`.
3. Run `npm run build`. All routes must stay static.
4. For a UI change, check the page at 390 px and 1280 px wide. The page must not scroll
   sideways.
