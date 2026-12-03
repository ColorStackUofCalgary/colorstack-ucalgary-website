# Updating Website Content

This page explains how to update the website's content without touching any layout code. Whenever a feature changes, please update this page too.

## Links

Edit `src/data/links.ts` for the membership form, Slack invite, Instagram and ColorStack National links. Every button on the site reads from here, so you only change a link once. The Slack invite is `#` until we have the real one.

## Home page

- **Hero photos:** edit `src/data/heroPhotos.ts`. Put the images in `src/assets/home/`, import them at the top of the file and set `src` and `caption`. Until a photo has a `src`, a blank frame shows instead.
- **Programs:** edit `src/data/programs.ts`. Each program picks one of the four drawings with `illustration`.
- **Slack chat:** edit `src/data/community.ts`. Add real messages to `slackMessages`, and only post them with the member's permission. While the list is empty, loading placeholders show instead.

## Events

Edit `src/data/events.ts`. Add new events to the top of the list.

## Sponsors

Edit `src/data/sponsors.ts`. Put sponsor logos in `src/assets/sponsors/`.

## Team

Edit `src/data/team.ts`. Put photos in `src/assets/team/`, import them at the top of the file and set each person's `name` and `photo`. Photos should be portrait (4:5) and at least 400×500. Only people with a photo show up. Until at least one photo is added, the section just says pictures are coming soon.

## App icon (home screen)

Replace `public/logo.png` with a square image that's 512×512 or bigger. Then run `npm run generate-pwa-assets` and commit the new icons.

## Pages

When you add a new page, add its URL to `tests/e2e/routes.ts` so the browser tests check it.
