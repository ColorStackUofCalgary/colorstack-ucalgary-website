# Working on the ColorStack UCalgary Website

Thanks for helping build the ColorStack UCalgary website! Please read this guide and our [Code of Conduct](CODE_OF_CONDUCT.md) before you start. It'll save everyone time.

## Roles

| Role        | What they do                                                              |
| ----------- | ------------------------------------------------------------------------- |
| Tech Lead   | Final approver on every PR, merges releases, and manages repo access      |
| Contributor | Picks up issues, opens PRs, and gives feedback on other PRs when they can |

The current Tech Lead is set in `.github/CODEOWNERS`, so GitHub requests their review automatically. The club's GitHub account is listed there too as a backup, so the Tech Lead's own PRs can still be approved.

## Branches

| Branch                        | What it's for       | Where it deploys                                                 |
| ----------------------------- | ------------------- | ---------------------------------------------------------------- |
| `main`                        | The live website    | [colorstackucalgary.com](https://colorstackucalgary.com)         |
| `dev`                         | Testing and staging | A preview link, posted by Cloudflare on the latest `dev` commit  |
| `feature/<issue#>-short-name` | Your work           | A preview link, posted by Cloudflare on your PR after every push |

Never commit directly to `main` or `dev`. Always branch off `dev`.

Every push to your branch builds a preview of the site. Open the link from Cloudflare's comment on your PR to check your changes the same way the Tech Lead will.

## How to contribute

1. Pick an issue from the GitHub Project board and assign yourself.
2. Get the latest code: `git checkout dev`, then `git pull origin dev`.
3. Create your branch: `git checkout -b feature/<issue#>-short-name`.
4. Make your changes and check them with `npm run dev` on both desktop and mobile width. Before you push, run `npm run lint`, `npm test`, and `npm run build`.
5. Commit with a clear message, for example `git commit -m "Add sponsors tier table (#12)"`. Linting and formatting run automatically when you commit.
6. Push your branch: `git push -u origin feature/<issue#>-short-name`.
7. Open a pull request into **`dev`** (not `main`). Fill in every section of the PR template (see [Writing your PR description](#writing-your-pr-description)) and write `Closes #<issue>` so the issue closes when it's merged.
8. Move your card to **In review**. GitHub automatically asks the Tech Lead to review your PR.
9. Once the Tech Lead approves it and all checks pass, the PR gets merged with **Squash and merge**.

## Review rules

- Every PR needs **approval from the Tech Lead**. That's the only approval required, and GitHub enforces it automatically through CODEOWNERS.
- Feedback from other contributors is welcome, but it doesn't count toward merging.
- You can't approve your own PR.
- If you push new commits after getting approved, you'll need to get approved again.
- All review comments need to be resolved before merging.
- Releases (`dev` → `main`) are opened and merged by the Tech Lead only.

## Writing your PR description

The Tech Lead reviews PRs from the description and the screenshots, not by reading every line of code. If the description doesn't explain the change clearly, the PR will be sent back. Keep it short and to the point.

| Section                    | What to write                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------- |
| **Summary**                | One or two sentences on what this PR does, plus `Closes #<issue>`                         |
| **What changed**           | A short bullet list of the main changes, like new pages, components, or content           |
| **Why**                    | The reason for the change, if it isn't obvious from the issue                             |
| **How to test**            | Steps to see it working on the preview link or locally with `npm run dev`                 |
| **Screenshots**            | Required. Desktop and mobile, before and after if something changed visually              |
| **Notes for the reviewer** | Anything worth knowing: shortcuts you took, known issues, new packages, or follow-up work |

**Good example**

> **Summary:** Adds the Sponsors page with the tier table and contact button. Closes #12.
>
> **What changed:**
>
> - New `/sponsors` page
> - Tier data in `src/data/sponsors.ts`
> - "Sponsors" link added to the navbar
>
> **How to test:** Open the preview link, go to Sponsors from the navbar, and check the table on mobile width.
>
> **Notes for the reviewer:** Tier prices are placeholders until the execs confirm them.

**Bad example**

> fixed stuff

A few more rules:

- One PR per issue. Keep PRs small so they're quick to review.
- Use a clear title, like `Add sponsors tier table`, not `update` or `changes`.
- If you add a new package, say why in **Notes for the reviewer**.
- Reply to every review comment, either with a fix or an explanation.

## Testing

Tests run automatically on every PR, and the PR can't be merged until they pass. Building the site with `npm run build` doesn't run tests, so a failing test will never stop the site from building.

| Check         | Command                                 | What it covers                                                                                     |
| ------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Lint + format | `npm run lint` / `npm run format:check` | Code style and common mistakes                                                                     |
| Types         | `npm run typecheck`                     | TypeScript errors                                                                                  |
| Unit tests    | `npm test` / `npm run test:coverage`    | Components work on their own (Vitest)                                                              |
| Browser tests | `npm run test:e2e`                      | Every page loads on desktop and mobile, with no errors, no accessibility issues, and a working PWA |

**What you have to do**

- **Added a new page?** Add its URL to `tests/e2e/routes.ts`. That's it. The browser tests will check it automatically.

**What we recommend**

- Write unit tests for components that have logic, like forms, filters, or buttons that actually do something. Simple display sections don't need one.

**Please don't**

- Skip, delete, or weaken tests just to get CI to pass. Ask for help instead.
- Bypass the git hooks with `--no-verify`.

Coverage is reported but not enforced yet. We'll turn on minimum coverage before launch.

The first time you run the browser tests on your machine, install the browser with `npx playwright install chromium`.

## Code style

- Use TypeScript for all new code.
- Use shadcn/ui components first (`src/components/ui`). Only build custom ones if nothing fits.
- Style with Tailwind classes. No inline styles.
- Put content (events, sponsors, team) in `src/data/`, not inside components.
- Keep the code clean and readable. Name things clearly instead of leaving comments.

## Non-code contributions

Design, content, and copy ideas are always welcome. Open an issue with the `design` or `content` label.

## Contact

Got questions? Ask in the tech team chat or email colorstackucalgary@gmail.com.
