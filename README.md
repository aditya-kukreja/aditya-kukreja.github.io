# Aditya Kukreja: personal site

Built with [Astro](https://astro.build), hosted free on GitHub Pages.

## Editing

| What | Where |
| --- | --- |
| Bio, experience, education, skills, projects, hobbies, trips, "now" | `src/data/profile.ts` |
| Blog posts | `src/content/blog/*.md` (one file per post) |
| Photos | `public/photos/` then reference as `/photos/name.jpg` |
| Colours and fonts | `src/styles/global.css` |

Set `draft: true` at the top of a post to hide it.

## Running locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Publishing

Every push to `main` builds and deploys through `.github/workflows/deploy.yml`.
One-time setup: in the repo go to Settings → Pages → Source and choose **GitHub Actions**.

For a custom domain, add it under Settings → Pages, then change `site` in `astro.config.mjs`.

## Extras

- **Terminal:** press <kbd>`</kbd> on any page.
- **Red light mode:** the moon button in the header.
- **Night sky:** `src/components/NightSky.astro`. Star data from [d3-celestial](https://github.com/ofrohn/d3-celestial) by Olaf Frohn (BSD-3-Clause), trimmed into `src/data/sky.json`.
- **Word of the week:** add words to the end of `src/data/words.ts`.
- **Bookshelf:** `src/data/books.ts`.
- **Travel photo stories:** `stories` in `src/data/profile.ts`, photos in `public/photos/<country>/`.
- **Othello:** `public/play/othello/`, from [aditya-kukreja/Othello](https://github.com/aditya-kukreja/Othello) (GPL-3.0, licence in that folder).
- **Sudoku and Quantlab demos:** `src/pages/play/`.

## Writing a blog post

Create a new file in `src/content/blog/`, for example `my-first-trip.md`, starting with:

```md
---
title: 'My first trip'
description: 'One line that shows up in previews.'
date: 2027-01-15
tags: ['travel']
---
```

Write the post in Markdown below it. Set `draft: true` to hide it. Push to `main` and the site rebuilds.
