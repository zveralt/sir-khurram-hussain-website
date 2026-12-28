# Design rules

Read this before changing anything a visitor sees. If an older note in this repo disagrees (including `stitch-export/DESIGN.md`), this file wins.

## The idea

Understanding, drawn line by line.

The eight-pointed star is the brand mark, not wallpaper. It appears at most once per page.

## Colour

- Deep navy to blue.
- Gold is only for Sir Khurram's own words. Nothing else is gold.

## Layout

- No two pages share a hero.
- No two sections in a row share a layout.
- Equal card grids are the last choice, not the first. Try a list, a table, a timeline or one large piece first.
- The header, every section and the footer share the same left and right edges. Use the `.shell` class, or `--page-max` and `--page-gutter` from `src/app/globals.css`. Do not set other page widths.

## Heroes

Cover the words and you should still know which page you are on. Each hero shows its page's subject, and each has its own layout.

| Page | What it shows | Layout |
| --- | --- | --- |
| Course | Two exam papers slide apart and the nine topics fan out | Centred |
| How he teaches | An exam answer builds itself on lined paper | Split |
| Results | A huge A* written by a pen, type only | Headline over the artwork |
| Timings and fees | The week, Monday to Sunday | Full width |
| Study library | Thirteen books on a 3D shelf that part around the cursor | Shelf above, words below |
| Exam practice | A working countdown on a big dial | Dial in the centre, words in the corners |
| Online classes | A labelled laptop with a passage being explained | One-line headline over a labelled drawing |
| About | The formal portrait in front of the name, then the quote | Portrait off the right edge, stays while you scroll |
| Book a free class | The form in three steps, then an invitation card | Progress line across the full width |
| Questions | One very large search box | Blue band, answers straight under it |
| Page not found | The star, whose last line draws itself | Words inside the star |
| Privacy | The details you send, covered up | Heading with a small drawing |
| Terms | The four parts of the page | Heading over a contents list |

- One component per page in `src/components/heroes`, styled in `src/styles/heroes.css` and `src/styles/heroes-2.css`. There is no shared hero. A new page needs a new layout that is not in this table.
- The star appears only on Page not found. No icons as hero artwork.
- Library covers are typeset until there are photos of the real ones. Put a photo in `public/images` and set `cover` on that book in `src/lib/library.ts`. Never draw a pretend cover.
- The laptop on Online classes shows the layout of a lesson. No students, names, faces or chat messages.
- While the exam timer runs, everything but the dial fades back and the time left is in the browser tab. Anything faded returns when it is pointed at or focused, and all of it returns on pause.
- The invitation card appears only after a request has really been sent.
- Draw the phone version as its own arrangement. Do not shrink the laptop one or fade it behind the text.
- One opening sequence, played once. The headline and buttons never wait for it.
- Everything the artwork says must also work by touch and by keyboard.
- The handwriting font is only for the answer sheet.
- Results has a place for grades and reviews. It stays hidden until real ones are in `site-config.ts`. Never fill it with samples.

## Home

One story below the hero, with a different rhythm at each step. Everything is in `src/components/home` and `src/styles/home-story.css`.

| Step | What it is | Rhythm |
| --- | --- | --- |
| 1. Four movements | One drawing goes from an idea, to a source, to a structured answer, to a finished timed page. The blue lines are the source: they travel from the book into the evidence paragraph | Pinned |
| 2. Nine topics | The round syllabus map, with the details opening beside it | Dense, full width |
| 3. His words | The quote alone, lighting up word by word | Dark, quiet, narrow |
| 4. Meet Sir Khurram | A wide portrait. He stands behind the panel that follows | Light, wide |
| 5. Campus or online | One switch that changes the whole panel. The booking form follows it | One dark panel |
| 6. Four questions | A plain list | Quiet, narrow |
| 7. The booking form | Only what a booking needs. The rest opens on request | Dense |

- Nine phone screens or fewer at 390 by 844, header to footer. If something is added, something comes out.
- Say each thing once. Below the hero, only Meet Sir Khurram says how long he has taught.
- The quote is the only gold below the hero.
- Each section starts in the colour the last one ended in. The colours are at the top of `home-story.css`. No hard bands.
- The learning journey is on How he teaches. The home page only links to it.
- No numbers section and no results section until there are real results in `site-config.ts`.

## Labels and buttons

- Use a small mono label only where it tells the reader something the heading doesn't.
- Solid blue buttons are only for booking. Every other action is an outline button or a link.

## Copy

- Short, plain sentences.
- No filler.

## Facts

Use only what is already in `src/lib/site-config.ts`. Never invent numbers, reviews, timings, photos or results. If a fact is missing there, leave it out and ask.

## Respectful imagery

- No drawings of prophets or companions.
- No Qur'anic text used as decoration.

## Motion

Movement shows how understanding is built. It is never there to decorate, and text people came to read is already on the page when they reach it.

### The pieces

Use these from `src/components/motion/`. Their styles are in `src/styles/motion.css`. Do not write a new one-off effect.

| Piece | What it does | Limit |
| --- | --- | --- |
| `HeadlineReveal` | Lines rise out of a mask, one after another | The hero headline, once per page |
| `Draw` | SVG strokes with the `ink` class draw as you scroll, and stop when you stop | Lines that mean something: a drawing, a path, a bar |
| `ScrollScene` | The section holds still while its content changes | One per page |
| `Depth` | A layer moves slightly slower than the page | Hero images |
| `TouchResponse` | Cards light up and tilt, buttons press in | On everywhere already |
| `PageTransition` | A soft fade between pages | Wrap every `page.tsx` in `(marketing)` |

### The feel

- Fast start, long soft landing: `var(--ease)` in CSS, `EASE` from `tokens.ts` in code. No springs, no bouncing.
- 200ms for touch. 600 to 900ms for reveals.
- Nothing loops forever.

### The limits

- No fade-up on sections, headings, paragraphs or cards.
- Someone scrolling fast must never see an empty section. Only lines may be unfinished. Words and numbers are always there.
- Animate only `transform`, `opacity`, `clip-path` and SVG strokes. Never width, height, position, shadow or blur.
- With reduced motion switched on, everything shows at once and the scroll scene becomes a plain list.
- A pinned scene must fit the screen below the header, and above the booking bar on phones. Check it at 1366 by 650 and 360 by 640. Below 640px tall it does not pin: that height is written in both `ScrollScene.tsx` and `motion.css`.
- Cards wider than 480px, and cards with a form, table or tabs inside, light up but do not tilt.

### The header

- It lives in `(marketing)/layout.tsx`, not in the pages, so it stays still when the page changes.
- It shrinks once you scroll, using transforms only, so nothing below it moves.
- The active page marker (`NavMarker`) slides between links.

## Before you finish

- Check phone (390px) and laptop (1440px), in light and dark.
- Check once with reduced motion on, and once scrolling as fast as you can.
- Merging to `master` updates the live site straight away. Open a pull request and let the owner merge it.
