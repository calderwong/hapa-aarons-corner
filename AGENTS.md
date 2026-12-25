# Working on Aaron’s Corner

Start with Hapa Start and the owner’s current shared grounding, Agent Start, protocol standards and Git and Remote First guidance. Check the node, branch, remote visibility and existing [board binding](.hapa/board.json) before edits. Read [the master requirements](docs/Aarons_Corner_Full_Requirements_2026-12-20.md), [operations](docs/OPERATIONS.md) and [adoption record](docs/HAPA_NODE.md).

The only project board is hapa-app-hapa-aarons-corner. Overwatch owns events. Use the existing writer and record a specific task ID, evidence, unresolved gaps and source SHA. Never edit state directly in a published snapshot, overwrite history, regenerate mappings or treat a proposal as owner acceptance. Check scope before changing source or board visibility. Publish only reviewed, filtered snapshots. The private publisher must stay paused for this public repository. Keep credentials, raw histories and machine-specific paths outside Git.

Run npm test and the applicable browser checks. Verify current remote commits and live task counts separately. Keep the prior local Living Backlog and unrelated boards intact. Report specific unknowns and avoid claiming deployed features from a design or demo.

## Code and documentation always sync — 2026-12-25

Push what you commit, at once. Code and documentation always sync to this repository's home on GitHub, public or private, and nobody asks Calder about it. Data that a running copy made follows `.hapa/sync.json`; without a rule it stays. Keys never go. Never force. The rule: [Code, documentation and data](https://github.com/calderwong/hapa/blob/main/docs/CODE_DOCS_AND_DATA.md).
