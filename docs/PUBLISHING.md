# Publishing Aaron’s Corner

[Reader](https://calderwong.github.io/hapa-aarons-corner/) · [Board](https://calderwong.github.io/hapa-aarons-corner/board/) · [Source](https://github.com/calderwong/hapa-aarons-corner)

The site is public and read-only. The private Overwatch ledger remains the source of task state. Static pages never contact a visitor’s local services. The date is the last source event. The local app may be newer.

## Build and check

Use Node.js 22 or later. Run `npm test`, then `npm run build:pages` in a clean checkout with a fresh, empty output location. Move any previous `.runtime/pages` aside before rebuilding. Run `npm run test:pages` with the same existing browser setup as the [reader checks](OPERATIONS.md). This test serves only the built files at the repository subpath.

The build uses an explicit asset list, the reviewed source Markdown and `.hapa/snapshot.json`. It does not download scripts, fetch the live board or copy the Git directory. The public document preserves all catalog and proposal IDs. Private source locators are omitted. The source digest in `.hapa/board.json` identifies this public edition.

## Check illustrations in the requirements

The master document contains the questions, captions, image links and [task index](Aarons_Corner_Full_Requirements_2026-12-20.md#illustrated-reading-paths). The reader builds its links from the same index. When updating a question, keep the linked title and guide destination identical in its callout and index row. Keep examples outside the requirement and verification paragraphs. Check the guide anchor and the text alternative for every image. A new exercise also needs a reviewed reader control and a browser check.

Run `node tests/reading.mjs` to validate the links and asset list. After building Pages, run `node tests/reading-browser.mjs` using the existing browser setup. It checks both delivery paths, exercises, keyboard controls, phone widths, guide returns and task links. After publication, repeat with `--public`.

Editorial changes to the master change its SHA-256. Review the new digest in `.hapa/board.json` and confirm it matches both the built edition and the exported task edition. For an illustration-only revision, compare every task definition and status with the preceding edition. The approved board snapshot and task event history must remain unchanged. If an obligation or test has changed, treat it as a requirements revision and review the mapping before publication.

## Check the Interface Lab

The [screen guide](prototype/README.md) pairs the saved UI with draft requirements. Keep each screen’s question, destination and record IDs in the master table aligned with `web/prototype/screens.js`. Check the public allowlist in `scripts/learning-assets.mjs`. Include only the reviewed viewer, lab copies and screen captures. Never copy an entire source directory, profile or export into the public build.

Run `node tests/prototype.mjs` before publication. It reverses the hosting changes in memory and verifies the four source digests, all screen links and complete proposal coverage. After building Pages, run `node tests/prototype-browser.mjs` with the existing browser setup. Repeat with `--public` on the deployed site. Check mobile and desktop navigation, version changes, simulated actions, resets, return links and request isolation. These checks exercise only the viewer and examples. Keep the product verification counts unchanged.

## Publish the illustrated guides

[Field guide](https://calderwong.github.io/hapa-aarons-corner/learn/) · [Evidence and replay](moderation-lab/README.md)

The local and static readers share the explicit list in `scripts/learning-assets.mjs`. Run `node tests/learning.mjs` and, with the existing browser setup, `node tests/learning-browser.mjs`. The browser check serves the built subpath and the local reader. After publication add `--public` to check the live Pages edition. Review the PDF, links, public source facts and all retained experiment files before publishing. Never copy the model folder, private records or the working directory into the site. An educational revision leaves the board event ledger and its approved snapshot unchanged.

The [network guide](https://calderwong.github.io/hapa-aarons-corner/architecture/) has a separate [source and method note](architecture/README.md). Run `node tests/architecture.mjs` and `node tests/architecture-browser.mjs` before publishing. After deployment, run the browser check again with `--public`. Verify the ten-page PDF, seven diagrams, stand-alone comparison and three public example files. The outage exercise pins their exact bytes from the moderation guide. If those files change, review the evidence and update the manifest, counts, print edition and tests together. Never relax verification to make an example load.

## Refresh the public board

1. Leave automatic private publication paused for this project. It is restricted to private destinations. Use the authorized owner checkout and `HAPA_OVERWATCH_KANBAN_ROOT` described in [Operations](OPERATIONS.md). Run `node scripts/export-board.mjs` to prepare a fresh local candidate under `.runtime/board`. No remote writes occur. Move any previous candidate aside first.
2. Compare the candidate board.json to the tracked snapshot. Check all changed fields, names, evidence summaries, decision text, task descriptions, personal references and links for public suitability. Inspect the generated Markdown and HTML as well. Stop for unmapped IDs, unapproved changes or sensitive content. A filter cannot certify disclosure safety.
3. Copy the reviewed board.json to `.hapa/snapshot.json`. Retain stable IDs. Recheck source mappings, tests and both mobile and desktop navigation. Update tests that assert the initial undecided state only when supporting decision evidence is available. Commit the approved snapshot on a project branch and integrate into main.
4. Publish only the reviewed three files from `.runtime/board` at the root of the **hapa-board** branch and only the contents of `.runtime/pages` including .nojekyll at the root of **gh-pages**. Use clean worktrees or temporary indexes based on the current remote tips. Review diffs and use normal fast-forward pushes. Never publish .runtime itself, machine paths, tokens, working profiles, private source addresses or the event log. Use a GitHub no-reply identity.
5. In GitHub Pages use branch **gh-pages**, folder **/**. After deployment, run `npm run test:pages -- --public`. Check repository links, current board source digest, task counts and the deployed build SHA. Exercise the BEN, MOD and VAL views and compare the downloaded run template with the source edition. The board README groups the same 30 task links. Never publish a filled team packet or its private observations as part of a board refresh. If an ordinary release fails, publish a reverting commit restoring the last reviewed files. If a privacy issue is suspected, suspend publication and address repository history and cached copies as well.

Public publication is a separate, deliberate operation from local workflow updates. No automatic exposure of future owner activity is authorized by the snapshot.
