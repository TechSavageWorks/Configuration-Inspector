# Repository maintenance

## Where the full rules are

This file holds only what every change needs. The detailed rules, gotchas and feature notes that used to be here were moved word for word to [`docs/agents/`](docs/agents/README.md) on 2026-12-15; they still apply. **Before you change a feature, search `docs/agents/` for the feature, file or function you are touching and read what it says.** New detailed rules go there too, as numbered rules in `docs/agents/rules/` with a line in [the index](docs/agents/README.md); keep this file under 16,000 characters (CI checks it, `docs/REPOSITORY_STANDARDS.md` section 5).

## Standing release rules

Follow the [shared release standard](https://github.com/TechSavageWorks/.github/blob/main/docs/CROSS_AGENT_HANDOFF.md#standing-release-rules) for every release. Where this app ships on Windows, build, validate, sign as required, publish, and verify its Windows release before starting the related README, tour, screenshots, or demo. Required release metadata stays in the release path. For apps without a Windows deliverable, ship the primary deliverable first.

Reduce runner wait, reuse only matching verified results, cache pinned dependencies and compiler outputs where safe, and run independent work in parallel. Aim for 5–8 minutes from release start to verified publication where feasible, without skipping required tests, signing, or platform checks.

Read README.md and docs/PUBLIC_SOURCE_AUDIT.md before changing source or fixtures.

Keep the root limited to the explicit allowlist in scripts/test_repository_layout.py.
Put new guides and handoffs in docs/, automation in scripts/, and regression checks
in tests/. Preserve webview/ build and embedded-resource paths.
Update all consumers and tests together for intentional path moves; preserve archive
entry names, complete editable source, licenses and historical release notes.
Do not commit build output, private configuration backups or client reports.

Before promotion, run python3 -m unittest discover -s scripts -p "test_*.py" -v and the
quick core checks (`npm run test:core`, plus the other steps of the `checks` job).
Owner's standing instruction (2026-12-06): quicker releases, fewer tests. Releases are gated
on the core checks only (fast unit tests, launch and main-feature browser smoke tests, and
the slower tests of the areas a change touches: `AREAS` in `scripts/core-checks.cjs`); the
complete suite (`npm test`, `npm run test:browser`) runs nightly in
`.github/workflows/nightly-full-tests.yml`, not per release. A failed nightly run is fixed
in the next change. Add a new test to `npm test`/`test:browser`, and to `CORE_BROWSER` or an
`AREAS` entry only when it is quick or guards that area. New root entries require an intentional review
of the allowlist and a reason in the change description; never relax it to a glob.
Rebase older feature branches on current main and rerun checks after integration.
Organization changes do not authorize version bumps, releases, tag/asset replacement
or repository access changes.

Owner's standing instruction (2026-11-04): the owner does not use GitHub directly.
For user-visible changes, agents open the pull request, merge it once all checks
are green, and release it (bump `VERSION`, add `docs/releases/VERSION.md`, merge to
`main`) without asking, then verify the published assets. Never replace an
existing release or its assets. Preserve the polished README layout.

Owner's standing instructions (2026-11-07): never ask permission for routine work; merge when all
checks are green and release without waiting. Make anything the owner must see impossible to miss,
as a bold line at the top of the message: **🚀 PUBLISHED: Config Inspector X.Y.Z is live** when a
release is out (with the link and what to check), and **⚠️ ACTION NEEDED: ...** whenever input,
a decision or a test on the owner's own machine (for example opening an export in Visio) is needed.

## Repository standards (all contributors and AI tools)

This repository follows the shared TechSavage1989 standard in [`docs/REPOSITORY_STANDARDS.md`](docs/REPOSITORY_STANDARDS.md), the same file in every app repository. Read it before changing anything. In short:

- **README:** centered header (real icon, one `<h1>`, tagline, quick links Download · Get started · Features · Screenshots · Updates · Development, hero image), then the standard section order. Update it in the same pull request as any user-visible change.
- **Screenshots:** real captures with fictional data in `docs/images/` (`hero.png` + kebab-case names). Recapture any screenshot a UI change makes stale, in the same pull request.
- **Layout:** compact root; respect the root allowlist and checks above. Never commit build output, binaries, archives, logs, caches or secrets.
- **Branches:** short-lived `feat/` `fix/` `docs/` `chore/` `release/` branches, one focused change per pull request, merge only on green checks, delete the branch after merging.
- **Instructions:** this file is the single source of project rules for every tool; `CLAUDE.md` imports it. Add new rules and gotchas here.

Where this file's project-specific rules differ from the shared standard, this file wins; an enforced check script wins over both.

## Cloud agent handoffs

For Claude Code and Codex Cloud, follow the [shared handoff standard](https://github.com/TechSavageWorks/.github/blob/main/docs/CROSS_AGENT_HANDOFF.md). Record approved project scope in the issue or draft PR before editing. Push small, reviewed checkpoints during the work and before long builds; include actual test results, blockers, and the next step. Have one writer per task branch, and preserve this repository’s existing release rules. The GitHub checkpoint captures pushed work only.

## Moved topics

- [Gotchas](docs/agents/gotchas-1.md)
