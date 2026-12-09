---
name: open-pr
description: >-
  Open a PR from the current branch to `main`: find the DLS ticket in the
  current sprint, ensure an Nx version plan exists, commit, push, and create the
  PR from the repo's PR template, with before/after screenshots for visual
  changes. Run only when the user explicitly asks to
  open/create a PR.
disable-model-invocation: true
---

# open-pr

Run the whole flow without asking for confirmation. Only stop to ask where a
step says so, or when something fails.

## 1. Ticket and branch

Resolve the DLS key once; the title and the body both use it.

1. If the branch name contains `DLS-<n>` (any case), use it.
2. Otherwise run the current-sprint lookup from the `jira-ticket` skill and
   match the summaries against the branch name and the diff. Use a single clear
   match silently; otherwise ask one question with the top candidates plus
   "No ticket".
3. If the Jira tools are missing or unauthorized, ask once for the key or "No ticket".

On `main`, create the branch once the key is known:
`git checkout -b DLS-<n>-<short-slug>` (just `<short-slug>` without a ticket).

## 2. Commit

Commit any uncommitted changes with a conventional message, so every later
check sees the whole change.

## 3. Version plan

Run the same check as CI, against a fresh `origin/main`:

```bash
git fetch origin main && npx nx release plan:check --base=origin/main --verbose
```

It lists every affected publishable package that has no plan, and already
ignores tests, stories and docs (`nx.json` → `ignorePatternsForPlanCheck`). Add
one plan per listed package following the `release-plan` skill, commit them,
and rerun until it passes.

## 4. Screenshots

Capture them by default for any change a reviewer can see: a visual change
under `libs/ui-react/src` or `libs/ui-rnative/src` (component, story, token
that alters rendering). Skip for tests, types, docs, tooling, `internals/*` and
`design-core`/`utils-shared` changes with no rendered effect.

- **Before/after** when the change alters an existing visual; **after only**
  for a new component or state. Same story, same args, same viewport, so the
  pair differs only by the change.
- Shoot the story that shows the change (Storybook via the browser preview
  tools for `ui-react`, the iOS simulator `control` tool for `ui-rnative`).
  One pair per distinct visual change, usually 1–3 pairs; crop to the
  component, no full-page shots.
- **Before** comes from `origin/main`. The tree is clean after step 2, so
  `git checkout --detach origin/main`, shoot, then return to the branch. Ask
  once before switching branches. If main can't be run, say so in the PR and
  ship after-only.
- Save to `$TMPDIR/pr-shots/` with names like `button-loading-before.png`,
  never inside the repo. Do not commit them.
- If no preview can run (no browser/simulator available, or the story fails),
  continue without screenshots and mention it in the final message.

## 5. Push

Push to the branch's own name, never to its upstream (a branch created from
`origin/main` tracks `main`, and a bare push would target it):

```bash
git push -u origin "HEAD:refs/heads/$(git branch --show-current)"
```

If `gh pr view --json url` finds a PR, print its URL and stop.

## 6. Title

`<prefix> DLS-<n> <type>(<scope>): <summary>`, e.g. `[M] DLS-1023 feat(Toast): add Toast component`

- `<prefix>`: the platform prefix defined in the `jira-ticket` skill, derived
  from the changed libs.
- `<type>`: `feat`, `fix`, `refactor`, `perf`, `chore`, `docs` or `test`.
  Add `!` after the scope when consumers must change their code (removed or
  renamed export or prop, changed default): `feat(Link)!: …`, as in the
  version plan (see the `release-plan` skill).
- Without a ticket, drop `DLS-<n>`.

## 7. Body

Fill `.github/pull_request_template.md` from `git diff origin/main...HEAD`, then strip
every HTML comment:

Keep it short: a reviewer should get the high-level change and anything
important in under a minute. Every line must earn its place. No narration of
how you found the fix, no restating the diff, no numbers or logs the reviewer
doesn't need.

- **Context**: the why in 1–2 sentences, readable by someone who won't open the
  code. Set the ticket link, or remove that line without a ticket.
- **Technical details**: 2–4 one-line bullets on what changed and where to start
  reviewing, never a file-by-file list. A fix states the root cause in one
  bullet, a feature shows a short usage snippet, an architectural change links
  its ADR in `docs/adr/`.
- **How to test**: 1–3 steps or story names. Remove it when CI covers the change.
- **Screenshots**: when step 4 produced images, add this section after
  **How to test**, referencing each file by its local path (`gh` uploads it in
  step 8). Skip the section otherwise.

  ```markdown
  ## Screenshots

  | Before                                 | After                                |
  | -------------------------------------- | ------------------------------------ |
  | ![before](./button-loading-before.png) | ![after](./button-loading-after.png) |
  ```

  After-only: a single `![after](./….png)` line, no table.

- **Breaking change**: uncomment and fill (before → after, migration) when the
  title has `!` after the scope; remove it otherwise.

Put deeper detail in a collapsible block, and only when it helps the reviewer
(a tricky root cause, a rejected alternative, repro measurements). Leave it out
otherwise:

```markdown
<details>
<summary>Root cause in detail</summary>

…

</details>
```

## 8. Create

Without screenshots:

```bash
gh pr create --base main --head "$(git branch --show-current)" --title "<title>" --body-file - <<'EOF'
<body>
EOF
```

With screenshots, `gh pr create` can't upload files, so create the PR first
(body without the Screenshots section), then rewrite the body with `--attach`.
`gh` uploads each referenced local file and rewrites the path to its GitHub URL:

```bash
cd "$TMPDIR/pr-shots"   # the body's ./name.png paths resolve from here
gh pr edit <PR_URL> --body-file body.md \
  --attach button-loading-before.png --attach button-loading-after.png
```

- Write the full body, Screenshots section included, to `body.md` in that folder.
- Each file once per command, at most 50 files; needs push access.
- Alt text can follow a `#`: `--attach './x.png#Loading state'`. An attached
  file the body never references is appended at the end.
- If `--attach` is unknown, `gh` is too old: tell the user to upgrade it
  (`brew upgrade gh`) and leave the PR without images.

Print the PR URL. If `gh` is missing or unauthenticated, tell the user to install
the [GitHub CLI](https://cli.github.com/) and run `gh auth login`.
