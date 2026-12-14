# CLAUDE.md — قواعد العمل في موقع د. أحمد محمد أبوسيف

These are the owner's standing rules for anyone (human or AI) working on
https://www.drahmedabouseif.com. Read this before changing anything.

## 1. Publishing rules (the owner's decisions)

- **Nothing goes live without the owner's approval.** Every change goes in
  a branch and a pull request. `main` deploys straight to production on
  Vercel, so a merge to `main` is the act of publishing. Merge only when the
  owner has said so for that change.
- **Arabic first.** Arabic is the source text. Other languages (en, es, ur)
  are translations made *from the revised Arabic* and never the other way
  round. A translation must not add or drop meaning.
- **Verified takhrij only.** Every Qur'an verse needs a reference
  (سورة:آية). Every hadith needs its source and number, checked against the
  source itself. Never publish a takhrij written from memory. If you cannot
  verify it, mark it for the owner and keep the item unmerged or
  `draft: true`.
- **Do not renumber footnotes automatically.** Some article texts refer to
  footnote numbers.
- **Scholarly decisions belong to the owner.** Rulings, wording of
  contested points, and the choice between narrations are his to make.
  Propose them; do not settle them.

## 2. The author's name (owner-approved, December 2026)

| Context | Form |
|---|---|
| Arabic, standalone (byline, title line, metadata) | **د. أحمد محمد أبوسيف** |
| Arabic, after a preposition | **للدكتور أحمد محمد أبوسيف** (full word after لـ/بـ, per academic convention) |
| English / Spanish | **Dr. Ahmed Mohamed Abouseif** |
| Urdu | unchanged: ڈاکٹر احمد ابو سیف |

- «أبوسيف» is written **joined**, never «أبو سيف».
- Never write «دكتور» in full when it stands alone; use «د.».
- Thesis and bibliographic citations keep the registered name
  «أحمد محمد علي أبوسيف» / Ahmed Mohamed Ali Abouseif.

## 3. Cover and share images

- The owner has designs made **in ChatGPT**, not generated here. Write the
  prompt, the owner uploads the result, and you add it in a PR.
- Share images are 1200×630 JPEG (about 150 KB), navy #1B2A4A with gold
  #C9A227 and the owner's portrait. They are set with `shareImage` in
  `lib/articles.ts`. `coverImage` is the in-page image.
- Check the Arabic text and its diacritics on every image before adding it.

## 4. Code map

- Next.js 15 (App Router), React 19, next-intl 4, Tailwind. Locales: `ar`
  (default), `en`, `es`, `ur`.
- **Article registry:** `lib/articles.ts` (+ lecture-based entries in
  `lib/lectures-meta.ts`). Each entry has `slug`, `category`, `isoDate`,
  `series`/`episode`, `title`, `excerpt`, and optional `coverImage`,
  `shareImage` and `draft`.
- **Article bodies:** `<slug>.<lang>.md` at the repo root (plus
  `content/articles/`). Khawatir are in `khawatir/`, Q&A in `qa/`, research
  in `research/`.
- **Publishing gate:** `lib/publish.ts`. An item with `draft: true` is
  invisible everywhere, including the sitemap and the feed.
- **Series:** `lib/series.ts` maps each Arabic series name to a URL slug.
  A new series needs a line there. Episode numbers must be unique within a
  series.
- **Rendering:** `lib/markdown.tsx` and `app/[locale]/articles/[slug]/page.tsx`.
- **SEO:** `lib/seo.ts` (`pageMetadata`, hreflang policy, 160-char
  description clamp) and `app/sitemap.ts`.

## 5. Checks before every PR

```bash
npx tsc --noEmit -p .
npm run check:render   # markdown renderer fixtures
npm run check:seo      # metadata / hreflang / sitemap rules
npm run audit:content  # content consistency report
npx next build         # full static build; YouTube fetch errors offline are expected
```

Delete `tsconfig.tsbuildinfo` before committing. It is a build artifact.

## 6. Working with the owner

- He prefers replies **in Arabic**, short, and leading with the result.
- When you add content, say which items still need his scholarly review.
