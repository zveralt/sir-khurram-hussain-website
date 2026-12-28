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

## Before you finish

- Check phone (390px) and laptop (1440px), in light and dark.
- Merging to `master` updates the live site straight away. Open a pull request and let the owner merge it.
