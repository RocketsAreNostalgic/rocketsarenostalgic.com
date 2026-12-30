# Rockets Are Nostalgic Website Agent Guidance

This repository is the public static Astro 7 source for `rocketsarenostalgic.com`. Routes
`/docs/booster/` and `/docs/plugins/<slug>/` are reserved for Wave 1 product documentation
ingestion.

## Critical: nothing from a local machine goes public

Treat everything on GitHub as public: PR and issue titles and bodies, comments, reviews, commit
messages, branch names, release notes, source, and docs. Editing a post doesn't remove the old text.

- **Never include** a real path from your machine (`/Users/...`, `/home/<name>/...`, `C:\...`,
  `file://...`, a worktree, or a temporary folder), a computer or login name (GitHub usernames are
  fine), a local site's name or URL (plain `localhost` is fine), or a link that only opens on one
  machine (`t3-thread://...`). This includes pasted commands, test output, and screenshots.
- **Write instead** a path inside the repository, or `/path/to/rocketsarenostalgic.com` if it has
  to be absolute. To link to a file, use its full `https://github.com/...` address at a commit.
- **Check before you commit or post.** Search the exact text for your home folder, login name, and
  local site names, then run this on it:

  ```sh
  grep -nE '/Users/|/home/|file://|t3-thread:|Local( |%20)Sites|/private/tmp|/var/folders|[A-Za-z]:\\|\.local([^[:alnum:]_-]|$)'
  ```

  Don't go ahead until every match is gone or is a made-up example. Reviewers check the PR's title,
  body, comments, and commit messages as well as the diff.

- **If something is already public,** edit the post, or fix the file in a new commit. Never rewrite
  pushed history. Then tell the owner. Pass this rule on to every agent you brief.

## Design & Content Authority

- **Visual system:** Follow `RAN-DS · 1.0` Regime B — Parchment (`#f2efe5`), Sheet (`#f6f5ef`),
  Ink (`#1f1e1b`), Booster Navy (`#10364e`), self-hosted `Public Sans` (`@fontsource/public-sans`),
  and canonical `[data-ran-volume]` tokens in `src/styles/ran-tokens.css`.
- **Hard visual constraints:** Zero sci-fi gradients or glow effects, zero soft blur shadows, zero
  fabricated live telemetry, zero third-party ad/analytics trackers, zero external font CDNs, and
  strict WCAG 2.2 AA contrast and keyboard accessibility.
- **Single-authority documentation:** Product documentation lives in its owning repository. Wave 0
  links directly to each repository README; Wave 1 reserves `/docs/booster/` and
  `/docs/plugins/<slug>/` for build-time ingestion from pinned revisions. Never commit forked copies
  of product manuals here.
- **Public product contract:** List only products that meet the launch contract in the public
  catalogue; never fabricate support SLAs, placeholder email addresses, or speculative feature docs.

## Quality Gates & Tooling

- **Pinned toolchain:** Node `24.21.0` (`.node-version`) and `pnpm@11.7.0` (`packageManager`).
  Confirm `node --version` and `pnpm --version` before blaming checks.
- **Required local gate:** Run `pnpm check` locally before opening any PR. It runs Prettier,
  ESLint (`eslint-plugin-astro` + strict `jsx-a11y`), Stylelint, `astro check`, `tsc --noEmit`,
  `astro build`, and `tests/site-hygiene.test.mjs`.
- **Static-first output:** Keep `astro.config.mjs` static (`output: 'static'`) unless an explicit,
  owner-approved server/edge requirement justifies an adapter.

## Commits, Pull Requests & Attribution

- **Commits:** Conventional Commits (`<type>[scope]: <desc>`, imperative, lowercase, no trailing
  period, <=72 chars; blank line + 72-char body). Amend unpushed mistakes; never rewrite pushed
  history.
- **Pull requests & merging:** Every PR requires independent agent review against its exact base
  and head SHAs before merge. Agents never merge without explicit owner authorization.
- **Blacksmith AI prohibition:** Never invoke, tag, enable, or use Blacksmith `[code]smith`,
  `@codesmith-bot`, Autofix, CI Tuning, Testbox agents, or any Blacksmith AI feature. Inspect CI
  logs directly.
- **AI tools are tools, not authors:** Never add `Co-Authored-By`, `Generated with`, or any AI
  attribution to commits, PRs, issues, reviews, release notes, or docs.
