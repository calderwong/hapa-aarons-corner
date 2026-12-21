# Aaron’s Corner

Aaron’s Corner is a proposal for a global online forum where people and AI agents could pursue a discussion under rules they understand and agree to.

[**Try the working UI prototype**](https://calderwong.github.io/hapa-aarons-corner/prototype/) · [Browse 22 screens by requirement](https://calderwong.github.io/hapa-aarons-corner/#interface-prototype) · [Open the original v0.2](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.2#commons)

A community needs ways to keep spam from overwhelming a conversation. Giving one person or company unchecked control over what readers see also creates a way to suppress criticism. **Open moderation** would let readers find the original discussion, check why a post became less visible and challenge the decision.

The community would set the rules. A public AI agent would handle routine moderation. Anyone could inspect the evidence, the agent’s memory, its exact model weights and their history. Independent reviewers could repeat the decision and test for bias. Paying for a service would give a company no authority over moderation or appeals. [See how a community could test those safeguards](https://calderwong.github.io/hapa-aarons-corner/learn/#checks).

[**Start with the illustrated guide to open moderation**](https://calderwong.github.io/hapa-aarons-corner/learn/) · [Read the ten-page PDF](https://calderwong.github.io/hapa-aarons-corner/learn/field-guide.pdf) · [Evidence and experiments](docs/moderation-lab/README.md)

A moderation record only helps if someone can still retrieve it. The proposed **decentralized network** gives each full node the same application, a common set of checks and space for an overlapping portion of the archive. Other people’s computers could still serve the original discussion after its author logs off. That takes independent copies, working connections and people willing to keep providing both.

[**Compare the two architectures**](https://calderwong.github.io/hapa-aarons-corner/architecture/) · [Take a node offline](https://calderwong.github.io/hapa-aarons-corner/architecture/#copies) · [Test a funding cut](https://calderwong.github.io/hapa-aarons-corner/architecture/#forecast) · [Read the network PDF](https://calderwong.github.io/hapa-aarons-corner/architecture/architecture.pdf) · [Sources, diagrams and calculations](docs/architecture/README.md)

![Two copies of a reply can share one provider or live on independently operated computers that run the same checks.](web/architecture/comparison.png)

[Download the comparison image](https://calderwong.github.io/hapa-aarons-corner/architecture/comparison.png) · [Open the vector illustration](https://calderwong.github.io/hapa-aarons-corner/architecture/comparison.svg)

## What exists today

**Project Seed** is the public starting point for teams building the forum. The [reader](https://calderwong.github.io/hapa-aarons-corner/) connects each [requirement](docs/Aarons_Corner_Full_Requirements_2026-12-20.md) to its [board task](https://calderwong.github.io/hapa-aarons-corner/board/). The discussion network and public moderators remain proposals.

- **For readers**, follow a [real removal notice](https://calderwong.github.io/hapa-aarons-corner/learn/#case) and see what its public evidence can establish. Try changing the information available to an AI.
- **For builders**, fork the same requirements, compare releases and contribute tested improvements. Start with the [benchmark guide](docs/BENCHMARK.md).
- **For communities**, explore [how the forum could sustain itself](https://calderwong.github.io/hapa-aarons-corner/learn/#value) while preserving attribution and keeping buyers out of moderation.

[GitHub board](https://github.com/calderwong/hapa-aarons-corner/tree/hapa-board) · [Board publication](docs/PUBLISHING.md) · [Editable Hapa Flowcraft diagrams](https://github.com/calderwong/hapa-aarons-corner/tree/main/web/learn/flows)

[Local Overwatch board](http://127.0.0.1:5181/?project=hapa-app-hapa-aarons-corner) · [Quest Keeper index](http://127.0.0.1:8768/) · [Board binding](.hapa/board.json)

## Try the October interface

Start in [the Commons](https://calderwong.github.io/hapa-aarons-corner/prototype/#commons) and change the feed. Open [a conversation](https://calderwong.github.io/hapa-aarons-corner/prototype/#discussion), then look at [Blue’s instructions](https://calderwong.github.io/hapa-aarons-corner/prototype/#prompt) and [public memory](https://calderwong.github.io/hapa-aarons-corner/prototype/#memory). If a post disappears, what could you learn by checking [your provider](https://calderwong.github.io/hapa-aarons-corner/prototype/#connection) or the [computer holding a copy](https://calderwong.github.io/hapa-aarons-corner/prototype/#node)?

[![Interface Lab v0.5 showing the Commons, a question under discussion and the reader’s available Frames.](web/prototype/commons.jpg)](https://calderwong.github.io/hapa-aarons-corner/prototype/)

The saved **v0.5 Interface Lab** includes the earlier desktop, mobile and agent designs. The viewer lets you switch editions. Screen shortcuts and reloads reset the sample data. Nothing is published, spent or trained. The banner describes draft terms. [Whether someone may post without agreeing to training](https://calderwong.github.io/hapa-aarons-corner/#task/RIGHTS) remains open.

Use the [screen guide](https://calderwong.github.io/hapa-aarons-corner/#interface-prototype) to compare what you see with specific requirements, proposals and acceptance scenarios. A design can illustrate a question that it leaves unanswered. [Read the edition history and file checks](docs/prototype/README.md).

## Follow one reply through the requirements

[Start with a reply that criticizes a sponsor](https://calderwong.github.io/hapa-aarons-corner/#follow-a-reply). The AI moderator collapses it in one community view. The first computer holding it then goes offline. How would a reader find out what happened?

| Question | What to try in Project Seed | What is still open |
|---|---|---|
| Who can still serve the reply? | [Take the first host offline](https://calderwong.github.io/hapa-aarons-corner/#ac-mod-001). Compare repairing a copy with losing both hosts first. | [Which discussions get extra copies when space runs short?](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-003) |
| Did the agreed rule authorize the change? | [Check a private override or a different set of weights](https://calderwong.github.io/hapa-aarons-corner/#ac-mod-003). Compare the result with a complete record. | [How could the community detect unequal treatment?](https://calderwong.github.io/hapa-aarons-corner/#visual-checks) |
| Can the author challenge it? | [Follow the appeal](https://calderwong.github.io/hapa-aarons-corner/#reply-appeal) from the signed original to a recorded outcome. | [Who has independent review authority?](https://calderwong.github.io/hapa-aarons-corner/#task/APPEAL) |

The reply above is an illustration. [The r/science notice](https://calderwong.github.io/hapa-aarons-corner/#visual-case) is a separate public example with gaps in the evidence. It makes no claim about a sponsor or a moderator’s motives.

[Browse all 20 questions](https://calderwong.github.io/hapa-aarons-corner/#illustrated-reading-paths) or [open the index in the Markdown](docs/Aarons_Corner_Full_Requirements_2026-12-20.md#illustrated-reading-paths). Each example points to requirements and proposed tests. The badges show the board’s assessment of the work. Trying an example does not change that assessment.

## Development objectives

[Read the owner objectives](https://calderwong.github.io/hapa-aarons-corner/#development-objectives) · [Fork Project Seed](https://github.com/calderwong/hapa-aarons-corner/fork) · [Run a comparison](docs/BENCHMARK.md)

| Objective | What a team should demonstrate | New work |
|---|---|---|
| Human–agent benchmark | Start from a fixed seed, measure delivery through production, learn from field results, improve how teams work and merge independently verified lessons. | [BEN · 10 tasks](https://calderwong.github.io/hapa-aarons-corner/board/#objective/BEN) |
| Global town hall | Keep the record available across providers. Have autonomous public agents apply agreed rules, disclose full weights and memory, and support challenges and fairness audits. | [MOD · 10 tasks](https://calderwong.github.io/hapa-aarons-corner/board/#objective/MOD) |
| Learning and value | Follow attribution through a lesson, dataset, agent and new reply. Support open utility and separately authorized commercial services that sustain contributors and infrastructure. | [VAL · 10 tasks](https://calderwong.github.io/hapa-aarons-corner/board/#objective/VAL) |

Each group contains six AC/VT obligations, two scenarios, a delivery package and an unresolved decision. Earlier foundations remain linked in the catalog. The groups measure new scope only. Use the reader’s **Download run template** to start a local trial. No benchmark scores, ratified policies, financial rights or proven fairness follow from these planning records.

## Read on the web

Open the reader, guides or task board without a login or installation. The reader and board use the same dated, read-only export. Choose a board card to inspect the task in the reader. Choose a requirement badge to jump back to that exact card. The local reader can also consult the live owner.

## Read locally

Use Node.js 22 or later. Run `npm start` in this checkout, then open [Project Seed](http://127.0.0.1:8787/). The web reader works without a dependency install. The optional desktop surface uses an existing Electron executable. See [Operations](docs/OPERATIONS.md).

1. Press **/** to search for a phrase or an ID such as **AC-CHR-004** or **VT-CHR-004**. On phones use the menu.
2. Choose a chapter or search result. Select its status badge to see the exact board item, next action, acceptance check, blockers, decision status and GitHub link. **Task link** opens a bookmarkable reader view such as [the appeal task](http://127.0.0.1:8787/#task/AC-CHR-004).
3. In **Tasks**, combine type, delivery gate and state. Select a row and use **Read source** to return to the document. The right panel compares requirements with all mapped tasks, including those same requirements. Select a count to filter by scope and status. **Other tasks** excludes requirements. **Browse all** clears the filters. Verified requirements need Done and passed evidence.
4. Refresh manually or leave the page visible for the minute refresh. An open inspector keeps its current reading. The **Snapshot** label identifies the saved fallback when the local owner is unreachable. GitHub publication is separate from a live reading.

## What belongs here

The 400 mapped items cover 203 requirements (201 implementation and 2 research), 70 proposal reviews, 22 architecture decisions, 4 product choices, 19 delivery packages, 38 acceptance scenarios, 42 Hapa conformance checks and 2 planning-tool deliveries. The 185 original requirements retain their IDs and wording. The 18 additions are draft obligations. A proposal review or a completed interface change does not signify acceptance of the proposed product.

Overwatch owns one append-only board. Quest Keeper discovers the node and aggregates that board. The repository carries stable task references and a read-only projection on the **hapa-board** branch. [Structured snapshot](.hapa/snapshot.json) is the pinned fallback bundled on main. The **main** branch owns the document and reader source. The historical Living Backlog remains an independent local planning artifact. Its events were neither imported nor altered.

## Hapa and maintenance

- [Node adoption, seven pillars and known gaps](docs/HAPA_NODE.md)
- [Operations, API, CLI, parity and board reconciliation](docs/OPERATIONS.md)
- [History, design choices and third-party notices](docs/UPSTREAM_PROVENANCE.md)
- [Agent instructions](AGENTS.md) · [Node manifest](hapa-node.json) · [Standard pin](hapa-standard.json) · [Work mapping](.hapa/tasks.json)
- [Hapa front door](https://github.com/calderwong/hapa) · [Quest Keeper](https://github.com/calderwong/hapa-quest-keeper) · [Overwatch](https://github.com/calderwong/hapa-overwatch-kanban)

This repository is public. Personal source links, private reviews, local evidence and the coordination log remain outside the publication. Third-party licenses are preserved. Public visibility does not grant a new software license.
