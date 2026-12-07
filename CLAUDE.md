<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# machiilabs.com

The Mach II Labs studio site (Next.js on Vercel, Supabase for the admin login and mailing list). The shared Mach II Labs rules (`handbook/rules.md`) apply; this file adds what is unique to the site.

**This repo is public on GitHub**, including its branches and pull requests. Never commit secrets, and never put Siphon's supported sites here in any form (handbook rule): the admin page shows only the Stan Score and links to the private list.

## Declarations

- **Base branch:** main. **Every push to main deploys machiilabs.com**; there is no staging step.
- **Build:** `npm run build` (its `prebuild` regenerates the manual search index and checks the newsletter). Dev server: `npm run dev`.
- **Release:** none of its own; product releases ship the site through `<product>-X.Y.Z` branches (below).
- **Board:** project 2, machiilabs.com view.

## Exceptions to the shared rules

- The site has no app build: "build and install after every change" means `npm run build` passes, and the owner reviews the Vercel preview on the PR.
- No `ROADMAP.md` or `CHANGELOG.md`. Site changes are recorded in each product's release notes (for Skagway, `src/lib/skagway-releases.ts`) and in the merged pull requests.

## Release branches and shipping

- Products the site offers for download: `skagway`, `flasher-mac` (15CE Flasher for Mac), `flasher-win` (15CE Flasher for Windows). Each release gets a branch `<product>-X.Y.Z` holding its unreleased site copy, release notes, manual changes and download metadata.
- Keep a release branch current by merging `origin/main` into it, never the other way round. Never branch other work from a release branch: a branch cut from `skagway-1.3.0` and fast-forwarded onto main once shipped the 1.3.0 site early.
- To ship: a PR from the release branch into main with the label `ship:<product>-X.Y.Z`. Add that label only after the owner says to ship that release. For Skagway, the owner's release request is that approval, and Skagway's `release.sh` opens the labelled PR once the DMG is live. The owner merges it.
- **Guards:** the GitHub ruleset "Protect main" (PRs only, no force-push); `scripts/check-production-release.sh`, run on every PR into main by the "Production release check" workflow, fails a PR that carries release-branch commits or changes a public download (version, build, SHA-256, filename, URL) or the Skagway coming-soon promo without the matching `ship:` label, or whose download fields disagree. The local `scripts/git-hooks/pre-push` runs the same check on pushes to main; install it once per clone with `bash scripts/install-git-hooks.sh` and never use `--no-verify`. The hook and the workflow both run the copy of the check that is on main, so a branch can't weaken its own check. A red check means stop and tell the owner, not relabel.
- **If unreleased work reaches main anyway:** stop and tell the owner; don't improvise on main. A revert leaves the release commits in main's history, so after any revert rebuild the release branch on top of the new main by re-applying its full diff, and check that `git diff origin/main <release-branch>` is exactly the unreleased work.

## Skagway pages

- Release notes: `src/lib/skagway-releases.ts`, newest first. On each release add a top entry with `highlights` and turn the previous top entry's `highlights` into `items` (Feature / Bug / Polish). The home page and `/skagway` read `latestSkagwayRelease()`; there's no separate version constant.
- Download: `src/lib/skagway-download.ts` (version, build, SHA-256 of the notarized DMG). Update `src/app/page.tsx` / `src/app/layout.tsx` metadata only if the marketing story changed.
- Show marketing versions (`vX.Y.Z`), never build numbers, on the site and download buttons. Don't change the download button.
- **Coming soon:** keep `SKAGWAY_UPCOMING` until the version actually ships, then set it to `null`. While it's set, the home page and the cream band on `/skagway` show the promo and the shipped release sits below as "Now shipping". Never list an unreleased version as `SKAGWAY_RELEASES[0]` or in `skagway-download.ts`.
- The Skagway manual has its own rule: `.claude/rules/skagway-manual.md`.

## Procedures

- **Newsletter:** all newsletter work (new issues, edits, sends, corrections) follows the `/newsletter` skill (`.claude/skills/newsletter/SKILL.md`); start with `npm run newsletter status`. The owner's guide is `docs/newsletter-guide.md`; keep it current with the skill. One newsletter per calendar month (only an emergency correction is exempt), sends only on the owner's word in that session, approved issues can't change unnoticed, sent issues are frozen, and issue files hold plain text only (the look lives in `src/lib/newsletter/render.ts`).
