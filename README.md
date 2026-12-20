# Aaron’s Corner

**Project Seed** is the Hapa reader and planning workspace for a decentralized discussion commons. Start with the [full functional and technical requirements](docs/Aarons_Corner_Full_Requirements_2026-12-20.md). The discussion network itself remains a proposed product.

[**Open Project Seed**](https://calderwong.github.io/hapa-aarons-corner/) · [**Open the board**](https://calderwong.github.io/hapa-aarons-corner/board/) · [Board publication guide](docs/PUBLISHING.md)

[Read the GitHub board](https://github.com/calderwong/hapa-aarons-corner/tree/hapa-board) · [Live Overwatch board](http://127.0.0.1:5181/?project=hapa-app-hapa-aarons-corner) · [Quest Keeper index](http://127.0.0.1:8768/) · [Board binding](.hapa/board.json)

## Read on the web

Open either page above without a login or installation. Both views use the same dated, read-only export. Choose a board card to inspect the task in the reader. Choose a requirement badge to jump back to that exact card. The local reader can also consult the live owner.

## Read locally

Use Node.js 22 or later. Run `npm start` in this checkout, then open [Project Seed](http://127.0.0.1:8787/). The web reader works without a dependency install. The optional desktop surface uses an existing Electron executable. See [Operations](docs/OPERATIONS.md).

1. Press **/** to search for a phrase or an ID such as **AC-CHR-004** or **VT-CHR-004**. On phones use the menu.
2. Choose a chapter or search result. Select its status badge to see the exact board item, next action, acceptance check, blockers, decision status and GitHub link. **Task link** opens a bookmarkable reader view such as [the appeal task](http://127.0.0.1:8787/#task/AC-CHR-004).
3. In **Tasks**, combine type, delivery gate and state. Select a row and use **Read source** to return to the document. The right panel compares requirements with all mapped tasks, including those same requirements. Select a count to filter by scope and status. **Other tasks** excludes requirements. **Browse all** clears the filters. Verified requirements need Done and passed evidence.
4. Refresh manually or leave the page visible for the minute refresh. An open inspector keeps its current reading. The **Snapshot** label identifies the saved fallback when the local owner is unreachable. GitHub publication is separate from a live reading.

## What belongs here

The 369 mapped items cover 183 implementation requirements, 2 research requirements, 70 proposal reviews, 19 architecture decisions, 4 product choices, 16 delivery packages, 32 acceptance scenarios, 42 Hapa conformance checks and the reader delivery card. Proposal review and approval are distinct. Requirements, tests and decisions in the source remain drafts until assessed.

Overwatch owns one append-only board. Quest Keeper discovers the node and aggregates that board. The repository carries stable task references and a read-only projection on the **hapa-board** branch. [Structured snapshot](.hapa/snapshot.json) is the pinned fallback bundled on main. The **main** branch owns the document and reader source. The historical Living Backlog remains an independent local planning artifact. Its events were neither imported nor altered.

## Hapa and maintenance

- [Node adoption, seven pillars and known gaps](docs/HAPA_NODE.md)
- [Operations, API, CLI, parity and board reconciliation](docs/OPERATIONS.md)
- [History, design choices and third-party notices](docs/UPSTREAM_PROVENANCE.md)
- [Agent instructions](AGENTS.md) · [Node manifest](hapa-node.json) · [Standard pin](hapa-standard.json) · [Work mapping](.hapa/tasks.json)
- [Hapa front door](https://github.com/calderwong/hapa) · [Quest Keeper](https://github.com/calderwong/hapa-quest-keeper) · [Overwatch](https://github.com/calderwong/hapa-overwatch-kanban)

This repository is public. Personal source links, private reviews, local evidence and the coordination log remain outside the publication. Third-party licenses are preserved. Public visibility does not grant a new software license.
