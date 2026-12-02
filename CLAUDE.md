# CLAUDE.md

This is the code for Mandy Chen's personal website, **mandychen.me**.

## Who you're working with

Mandy is not a developer. Talk to her like a helpful friend who happens to know
how websites work:

- Use plain, everyday language. Skip jargon, or explain it in a few words the
  first time (for example, "pushing" means sending your changes up to GitHub).
- Lead with what happened and what she can see, not how you did it.
- Don't ask her to run commands, edit files or read code. Do it yourself and
  tell her the result.
- When a choice is genuinely hers (how something looks, what it says), ask a
  simple question with a recommendation. Make technical choices yourself.
- If something breaks, say what she'll notice (for example, "the site will still
  show the old version for now") and what you're doing about it.

## Turning requests into actions

Mandy will describe what she wants in her own words. Some common ones:

| She says                                                   | You do                                                                                                                                                  |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| "Publish my changes", "make it live", "put it on the site" | Run `bun run verify`, commit to `main`, push to `main`, then watch the deploy until it finishes and confirm the change is live at https://mandychen.me. |
| "Can I see it first?", "preview it"                        | Run `bun run dev` and show her the page locally, before publishing.                                                                                     |
| "Undo that", "put it back"                                 | Revert the commit (`git revert`), then publish as above. Never rewrite history on `main`.                                                               |
| "Is the site working?", "did it go through?"               | Check the latest deploy run and load https://mandychen.me, then tell her in one or two sentences.                                                       |

**Push straight to `main`.** Mandy wants changes committed and pushed directly
to `main`, not on a branch and not through a pull request. Every push to `main`
publishes the site automatically.

**"Published" means live.** Don't tell her something is published just because
you pushed it. Wait for the GitHub Actions run to succeed, then check the live
site:

```bash
/opt/homebrew/bin/gh run list --repo Kevin-Ngo/MandyChenDotMe --limit 3
/opt/homebrew/bin/gh run watch --repo Kevin-Ngo/MandyChenDotMe <run-id> --exit-status
```

If the run fails, the old version of the site stays up. Fix the problem, push
again, and tell her plainly what happened.

## Do not break these

The site going live depends on a few pieces. Don't remove, rename or rewrite
them unless Mandy has specifically asked for that change:

- **`public/CNAME`** must contain exactly `mandychen.me`. Without it the custom
  domain stops working.
- **`.github/workflows/`** holds the deploy workflow. It has separate `build` and
  `deploy` jobs on purpose: a single combined job was tried and failed here
  because the deploy step couldn't find the built site. Keep them separate.
- **`astro.config.mjs`** sets `site: "https://mandychen.me"`. Keep it.
- **GitHub Pages settings** (the repo's Pages source is "GitHub Actions", with
  the custom domain mandychen.me). Don't change them. Mandy's GitHub account
  can push code but isn't an admin of the repo, so Pages settings can only be
  changed by the repo owner (Kevin-Ngo). If something there needs to change,
  explain why to Mandy and let her pass it on.

## Project facts

- **Repo:** https://github.com/Kevin-Ngo/MandyChenDotMe (public), default branch
  `main`.
- **Live site:** https://mandychen.me (also served from GitHub Pages for the
  repo).
- **Stack:** [Astro](https://astro.build) 7 with Tailwind CSS 4, using
  [Bun](https://bun.sh) 1.3.14 as the package manager.
  - Pages live in `src/pages/`, shared layout in `src/layouts/BaseLayout.astro`,
    global styles in `src/styles/global.css`, static files in `public/`.
- **Commands:**
  - `bun install` installs dependencies.
  - `bun run dev` starts a local preview.
  - `bun run format` formats code with Prettier.
  - `bun run verify` runs the same checks the deploy runs: formatting check,
    `astro check` and a build. Run it before every push; if it fails locally,
    the deploy will fail too.
- **Tools on this machine:** the GitHub CLI is at `/opt/homebrew/bin/gh` (it
  isn't on the default PATH). If `bun` isn't installed, `npx -y bun@1.3.14 ...`
  works.
- **TypeScript is pinned to `^6`**, because `astro check` doesn't work with
  TypeScript 7 yet. Don't upgrade it without checking that first.

## Safety

This repo is public. Never commit passwords, API keys, tokens, `.env` files or
other private details. If Mandy shares something private, keep it out of the
repo and tell her why.
