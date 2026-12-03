# ColorStack UCalgary Website

This is the official website for ColorStack at the University of Calgary. We're a community for Black, Latinx, and Indigenous students in tech, and this site is where students and sponsors can find out who we are, what we do, and how to get involved.

**Live site:** [colorstackucalgary.com](https://colorstackucalgary.com)

## Tech stack

- React + TypeScript, built with Vite
- Tailwind CSS and shadcn/ui (Base UI) for styling and components
- React Router for pages
- Motion for animations
- Installable as an app on phones (PWA)
- Vitest and Playwright for testing
- Hosted on Cloudflare Workers

## Getting started

1. Install Node.js 24 LTS (22 works too).
2. Clone the repo and run `npm install`.
3. Run `npm run dev` and open http://localhost:5173.

That's it. If something doesn't work, ask in the tech team chat.

## Scripts

| Command                       | What it does                                                     |
| ----------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                 | Starts the local dev server                                      |
| `npm run build`               | Creates the production version of the site                       |
| `npm run preview`             | Previews the production build                                    |
| `npm run lint`                | Checks the code for mistakes                                     |
| `npm run typecheck`           | Checks for TypeScript errors                                     |
| `npm run format`              | Formats all the code                                             |
| `npm test`                    | Runs the unit tests                                              |
| `npm run test:coverage`       | Runs the unit tests and shows coverage                           |
| `npm run test:e2e`            | Runs the browser tests (desktop, mobile, accessibility, and PWA) |
| `npm run generate-pwa-assets` | Regenerates the app icons from `public/logo.png`                 |

## Project structure

```
src/
  components/ui/      shadcn components
  components/layout/  Navbar, Footer
  sections/           Page sections like Hero and SponsorStrip
  pages/              One file per page
  data/               Website content (events, sponsors, team)
  hooks/              Reusable React hooks
  lib/                Helpers
  test/               Test setup
tests/e2e/            Browser tests
docs/                 Guides for the team
public/               Icons, logo, and static files
```

## Contributing

Before you open a pull request, please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md). If you just want to update content like events, sponsors, or the team, check out [docs/content-updates.md](docs/content-updates.md).

## Contact

Email us at colorstackucalgary@gmail.com. You can also message us through our [Instagram](https://www.instagram.com/colorstack.uofc/) or say hi in our [Discord](https://discord.com/invite/vUfgt23wu9).
