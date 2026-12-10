# Lottie inbox

Drop new or updated animations here, then run the **Import Lotties** workflow
on your branch. It validates the files, moves them to
`libs/symbols/src/lotties/assets/`, generates one module per animation, empties
this folder and opens a pull request.

- Export as **dotLottie** (`.lottie`), not JSON.
- One file per theme: `<name>.light.lottie` and `<name>.dark.lottie`
  (`<name>-light.lottie` works too). Names are normalized to kebab-case:
  `Cloud Sync.dark.lottie` becomes `cloud-sync.dark.lottie`, imported as
  `@ledgerhq/lumen-symbols/lotties/cloud-sync`.
- A new animation needs both themes. To update an existing one, dropping a
  single theme is enough.
- Both themes should have the same size, frame rate and duration: the import
  warns when they don't.

Locally: `npx nx run design-build:lotties`.
