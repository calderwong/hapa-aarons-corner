# Operating Project Seed

## Run and inspect

- Web — `npm start` on Node 22+. The service binds only literal 127.0.0.1. Set AC_PORT to choose another free port. Stop with Ctrl+C.
- Desktop — with an existing Electron runtime on PATH, use `npm run desktop`. An isolated window loads the same reader from an ephemeral loopback port and closes its server on quit. There is no system-wide installation. For a hidden load check, run `npm run desktop -- --smoke` with an isolated Electron user data directory.
- CLI — `node scripts/cli.mjs health`, `capabilities`, `summary`, `board`, `task AC-CHR-004`, `docs requirements` or `io`. The CLI returns JSON and nonzero on error. For server traffic inspection, provide the same local AC_API_TOKEN and AC_PORT as the running server.
- Checks — `npm test` uses Node only. `npm run test:browser` needs an existing Playwright runtime and its Chromium, optionally located via PLAYWRIGHT_ROOT and CHROMIUM_PATH. It starts one ephemeral server and a bounded headless browser, with shutdown in finally. No component installs software.
- Settings — the operator controls the port and optional API credential via the environment. Do not put credentials in Git, URLs or the UI.

## Team isolation and objective scope

Use `AC_SNAPSHOT_ONLY=1 npm start` to avoid contacting Overwatch from a fork. Keep issued IDs immutable and create separate team workspaces. A download from the reader is a local starter packet with no upstream write credentials. Use `node scripts/cli.mjs docs benchmark` for the field guide. The board API includes objective metadata and a code on each of the 30 new product records. BEN, MOD and VAL each filter to ten direct tasks. Foundation links reference inherited obligations outside those counts. OBJECTIVES tracks this documentation and interface delivery separately. The original SEED record remains unchanged.

See the [benchmark guide](BENCHMARK.md) for evaluation and merge practice.

## Surface parity

| Capability | Web and desktop | CLI | API |
|---|---|---|---|
| Health | Connection indicator and source notice | health | GET /health |
| Documents and operating guides | Reader and Docs | docs and name | GET /v1/docs |
| Task status and counts | Tasks, badges and right panel | board or summary | GET /v1/board |
| Specific task | Inspect by ID | task and key | GET /v1/task/{source key or task ID} |
| Traffic | Expand I/O activity | io | GET /v1/io |
| Capabilities | Operations guide | capabilities | GET /capabilities |
| Mutations | Link to owner board | Scoped owner sync script | Existing Overwatch writer only |

Health is public on loopback. Other JSON reads require a bearer passed through AC_API_TOKEN (at least 24 characters), or the first-party HttpOnly session. Same-origin pages establish a 30-minute session via an empty POST to /session with the X-Seed-Intent read header and exact Host, Origin and same-origin fetch metadata. No credentials enter browser-readable storage. A 401 permits one recovery for an idempotent read. There is no reader-side task writer. The UI renders a fixed list of Markdown sources through a tag and attribute allowlist. External links open only on selection.

## Board reconciliation

- **Owner** · hapa-overwatch-kanban
- **Project** · hapa-app-hapa-aarons-corner
- **Workflow** · hapa.work-tracks/v1 on hapa-overwatch-kanban/0.1.0
- **Projection** · hapa.repository-board/v1 on the public hapa-board branch

One Overwatch task maps to one scoped source key. Type is encoded in workTracks, lane and type tags, and recorded as taskType on creation. The installed engine projects workTracks. An explicit verification gate requires Done and recorded evidence for each prerequisite. Proposal references are associations, not blanket dependencies. The 4 governance choices have independent decision cards. An outcome stays unset until reviewed. Overlapping proposals call for a disposition, avoiding a second implementation obligation. The AC acceptance key VT points to the same task. The initial mapping includes a separate card per architecture decision, package, scenario and standard check.

Set HAPA_OVERWATCH_KANBAN_ROOT to the existing owner checkout on the Nexus. Use `node scripts/sync.mjs` to preview. Only after reviewing the changes use `node scripts/sync.mjs --apply`. The script reads the reviewed edition and issued ID map, requires the correct owner project and founding event, and appends only missing creations through the owner writer. It rejects source drift and missing issued mappings. It never resets later status edits. Restore a missing ledger from its authorized full backup. The initial local seed alone contains only the delivery card and cannot recover subsequent events. The source projection is insufficient to restore private history.

For a revised specification, retain historical IDs and versions. Review the digest, parser expectations, proposed changed scope, acceptance checks, evidence and affected task dependencies together. Allocate new opaque IDs once for genuinely new work and persist them in the mapping. Use owner update events for existing scope. Do not overwrite the initial event or silently change a previously reviewed gate. The sync command is scoped to this edition.

The automatic Overwatch publisher requires a private destination. Keep that binding paused for this public repository. Follow the [publication guide](PUBLISHING.md) to refresh the reviewed board and static site. A live local reading can be newer than the website.

## Failure handling and telemetry

Read status from the exact owner project. A failed, malformed or timed-out response selects the dated repository snapshot, with unavailable live state disclosed. A partial live reading keeps unmapped or missing cards unknown. An unsuccessful refresh from the reader retains the preceding reading as stale. The UI reports update time, check time and publication separately. Traffic reports measured UTF-8 application bytes and milliseconds, excluding transport overhead. Response issued is local server activity, without proof the client retained it. The last 40 observations stay in process memory. The interface shows eight at once. Close the service to clear them. Never treat these diagnostics as signed evidence.

The web process, model parser and CLI spawn no subprocesses. The browser test harness owns one Playwright browser instance and one page, with ephemeral ports and no nested harness, retries or user profile. The optional Electron shell owns one window and delegates external links to the operating system only on explicit activation. A lost connection never triggers writes or unattended installations.
