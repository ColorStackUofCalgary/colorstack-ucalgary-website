# Updating Website Content

This page explains how to update the website's content without touching any layout code. Whenever a feature changes, please update this page too.

## Events

Edit `src/data/events.ts`. Add new events to the top of the list.

## Sponsors

Edit `src/data/sponsors.ts`. Put sponsor logos in `src/assets/sponsors/`.

## Team

Edit `src/data/team.ts`. Put photos in `src/assets/team/`. Photos should be square and at least 400×400.

## App icon (home screen)

Replace `public/logo.png` with a square image that's 512×512 or bigger. Then run `npm run generate-pwa-assets` and commit the new icons.

## Pages

When you add a new page, add its URL to `tests/e2e/routes.ts` so the browser tests check it.
