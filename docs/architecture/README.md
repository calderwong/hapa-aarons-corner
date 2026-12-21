# How a discussion could outlast its hosts

[Illustrated network guide](https://calderwong.github.io/hapa-aarons-corner/architecture/) · [Print edition](https://calderwong.github.io/hapa-aarons-corner/architecture/architecture.pdf) · [Editable diagrams](../../web/architecture/flows/) · [Requirements](../Aarons_Corner_Full_Requirements_2026-12-20.md)

If someone questions a moderator’s decision a year from now, can a new reader still find the original reply, the rule in effect and the record of the decision? Each could have a different author, a different audience and a different set of computers keeping it available.

A single company can buy redundant storage and still control the only route to all three records. Aaron’s Corner would let a reader try an independent route and check the result against the same public rules. Independence requires someone to keep the bytes, a way to find that person’s computer, and an app that can still check the answer. Any one of those can fail.

**What you can try now.** The guide compares the designs, divides a disk budget, checks real files in a simulated outage and compares three storage policies. It runs on a static website. The examples make no peer connections, process no payments and collect no reading histories. The network, its economic rules and its governance still need implementation and tests.

[Compare the jobs](#start-with-the-job-that-has-to-get-done) · [Check a file](https://calderwong.github.io/hapa-aarons-corner/architecture/#copies) · [Reproduce the forecast](#reproduce-the-burst) · [Test the economics](#what-would-make-the-economics-sustainable) · [Review the checks](#reproduce-the-illustrations-and-checks)

## Start with the job that has to get done

[One operator](../../web/architecture/operator.svg) · [Independent nodes](../../web/architecture/peers.svg) · [Company services](../../web/architecture/flows/platform.svg) · [A reply between peers](../../web/architecture/flows/journey.svg)

| What a reader needs | A typical large service | Aaron’s Corner proposal | How the proposal could fail |
|---|---|---|---|
| Submit a reply once | Clients reach the operator’s application servers through a routing layer. The service checks accounts and writes the accepted reply. | The app checks the intended parent, permissions and limits before signing. Each receiving peer checks the version, size, signature, authority and references under the same rules. Retries identify the same record. | A valid signature can refer to a missing parent. Expose the gap and distinguish a local draft, receipt and storage commitment. |
| Find the discussion later | A search index or ranked feed points to records in the operator’s stores. | Rebuild indexes from checked records. Ask several providers, import peer lists or use replaceable relays. Show the coverage each search could reach. | A sole directory could hide results. An empty search cannot establish that a post never existed. |
| Read through a surge | An operator can spread requests across production services, caches, replicas and content delivery networks. | Several peers can offer the same verified record. A client can prefer a responsive peer, retry within limits and check the answer. Each operator can cap uploads. | Six disks on one home connection can share a single bottleneck. Simultaneous retries can make overload worse. |
| Recover an old correction | The company manages replicas, backups and restoration. | Independent holders can take overlapping assignments with expiry, verification and handoff terms. Preserve parents, appeals and evidence even under low demand. | Names, signatures and past receipts can survive after every usable copy is gone. |
| Learn what needs capacity | Workers process change events. Analysts can query historical measurements in a warehouse. | Use recent checks, expiring assignments and bounded, privacy-preserving demand estimates. Operators work from partial information. | Reports may be stale, incomplete or inflated. Two peers can perform the same repair. |
| Keep the rules agreed | The operator can change its software across the fleet. | Independent distributors supply a reviewed version and common examples with expected outcomes. Each installation checks before activating it. | One compulsory update host or one unreviewable signing authority could regain control. |

### What Reddit has actually described

The diagram combines public engineering accounts with common production practices. These accounts span several systems and dates. They do not establish a single current topology or show a specific comment traveling through every box.

| First-party source | What it supports |
|---|---|
| [Reddit Engineering on the comment backend](https://www.reddit.com/r/RedditEng/comments/1mbqto6/modernizing_reddits_comment_backend_infrastructure/) | The write migration covered PostgreSQL comment data, Memcached and Redis change events. This is the strongest direct evidence about comments. |
| [Reddit Engineering on feed routing](https://www.reddit.com/r/RedditEng/comments/1ttwqaj/from_proxy_to_proxyless_removing_envoy_from/) | The ranking platform moved routing and load balancing into gRPC clients using centrally supplied configuration. Here a client can be another internal service. One company can distribute work widely and still control the routing rules. |
| [Reddit Engineering on media delivery](https://www.reddit.com/r/RedditEng/comments/1k4o2mc/evolving_reddits_media_infrastructure/) | Separate workers process media. Image optimization and thumbnail caching can happen at the delivery network. This concerns media, a different workload from comment text. |
| [Reddit Engineering on analytics events](https://www.reddit.com/r/RedditEng/comments/1dydjqd/decomposing_the_analytics_monoschema/) and [BigQuery](https://www.reddit.com/r/RedditEng/comments/13iat74/wrangling_bigquery_at_reddit/) | Events and analytical tables support later work. A warehouse serves a different purpose from the store that accepts a live comment. |

The IPFS documentation on [finding and moving data](https://docs.ipfs.tech/concepts/lifecycle/) and [keeping it available](https://docs.ipfs.tech/concepts/persistence/) gives a real example of why finding a reference and retaining its content are separate problems. It supplies background, without selecting a transport for Aaron’s Corner.

## What every full node would keep

One installation would expose the reader and writer, run the protocol checks, keep a bounded store and serve other participants. Full nodes for a compatible version would verify a common package. Its precise contents, size, release authority and recovery path remain open. A **shard** here means the portion that a particular node keeps. A **replica** is an additional copy of one record. Overlap is intentional. It lets one host leave while others continue to serve the record.

A phone can sign locally and choose a provider without volunteering a full node’s disk space. Switching data providers does not fix a compromised app download. Both code distribution and data discovery need independent recovery paths. A computer behind a restrictive home router may need a relay. A computer asleep or on a capped connection may have data it cannot serve right now.

The [storage exercise](https://calderwong.github.io/hapa-aarons-corner/architecture/#capacity) starts with the [10 GB commitment](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-001). One GB is one billion bytes. The other numbers are example inputs.

- Four full nodes at 10 GB each reserve 40 GB.
- Each spends 2 GB on common data and 1 GB on working space. The remaining 7 GB per node gives 28 GB for assignments.
- Two copies of each record allow at most 14 GB of different assigned data. Three copies reduce that ceiling to about 9.33 GB. Adding another computer under the same owner helps with disk space while doing little for operator diversity.

The bound assumes perfect placement and a distinct host for each copy. Real measurements need indexes, proofs, temporary writes, reserve margins and file sizes. Models and private archives require separate budgets. The outage exercise uses much smaller files and a different space limit.

[One installation](https://calderwong.github.io/hapa-aarons-corner/#ac-int-001) · [Common data](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-002) · [Operator limits](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-008) · [Phone trust](https://calderwong.github.io/hapa-aarons-corner/#adr-02) · [Replaceable transport](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-006)

## Exercise 1 · What survives an outage?

[Take a node offline](https://calderwong.github.io/hapa-aarons-corner/architecture/#copies) · [Inspect the checks and placement rule](../../web/architecture/model.js) · [Read the case and its limitations](../moderation-lab/README.md)

These are public files from the existing moderation guide. They let readers check real bytes without inventing a town hall conversation. The letters identify files in this exercise. They do not assign meaning to the data inside them.

| File | Size in bytes | Initial holders |
|---|---:|---|
| R · [case record](../../web/learn/record.json) | 5,066 | A and B |
| P · [paper list](../../web/learn/inputs.json) | 1,346 | A and C |
| E · [experiment results](../../web/learn/results.json) | 2,995 | B and D |
| **Distinct content** | **9,407** | **18,814 bytes with two copies** |

At startup and reset, the browser loads these three files from the site, checks size and SHA-256 against this edition’s manifest and creates separate in-memory copies. Every simulated computer has two slots and 9,000 bytes. A round checks each reachable copy. The displays separate current verified copies, the target and time since previous checks. Offline copies remain on their simulated disks. Reset starts a new exercise from the site.

1. **Try a damaged transfer.** The exercise changes one byte in the response from A. The reader rejects it and tries B. A’s stored copy survives. The same action with B offline leaves no successful response that round.
2. **Take A offline.** B still holds R. C still holds P. Each is now the sole reachable holder of that file.
3. **Repair the gaps.** The rule first chooses the file with the fewest possible destinations. B is full and C already holds P. C sends P to D. B then sends R to C. The two checked transfers total 6,412 bytes. If R went to D first, P would have nowhere to go.
4. **Disconnect B and read R.** C can now answer. Reset and disconnect both A and B before repairing. C and D still know the fingerprint of R and neither can supply it. Reconnect a holder to restore access.

This is a small, deterministic placement rule. It has a complete view of four simulated hosts and no real latency. It never fetches a replacement from the website during a repair. Real peers can disagree about what is available. The hash check assumes a trusted copy of the guide. It demonstrates byte matching, without authenticating authors, proving independent ownership or guaranteeing future service.

## What to keep when space is scarce

[Replication flowchart](../../web/architecture/flows/repair.svg) · [Storage policy](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-003) · [Commitments](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-004) · [Availability](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-005) · [Eviction](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-007)

The draft protects the context needed to read and challenge a decision. A rarely accessed parent or appeal can deserve the next copy even while a popular reply attracts many readers. The minimum for each class, how to estimate independent coverage and the precise priority rule need a public decision.

One possible protocol would let peers advertise small offers with deadlines, evidence of recent checks and requests for help. A willing provider names the bytes it can hold, the term, the check and the way it can withdraw. The new provider retrieves a surviving copy and verifies it. Another peer tries reading it before relying on the handoff. Old claims expire. Simultaneous repair attempts, partitions and stale offers must remain visible in the accounting.

After protecting the minimums, compare recent legitimate requests and failures with earlier forecasts. Combine that evidence with age, dependency importance, expiring commitments and bounded preservation signals. Add copies where the next host could make a difference. Let surplus commitments lapse after checking obligations and replacements. An upvote can raise priority under the proposed design. [How the user expresses support](https://calderwong.github.io/hapa-aarons-corner/#task/SIGNALS) remains open. A vote by itself cannot authorize spending, change the source or establish truth.

## Exercise 2 · When does forecasting pay off?

[Change the demand and funding](https://calderwong.github.io/hapa-aarons-corner/architecture/#forecast) · [Incentive flowchart](../../web/architecture/flows/funding.svg)

This is a separate, invented workload. It assumes the parent, appeal and reply each have an available source at the start of a period. It computes capacity under a policy. It does not simulate the transfer of these records from one period to the next. A real system must pass the previous exercise’s survival test as well.

| Default input | Teaching assumption |
|---|---|
| Six hosts | Each offers two slots. Each can hold one copy of any given item. Each slot holds one item for one period. |
| Four donated slots in total | The example charges only for occupied slots beyond those four. Volunteers still bear real costs. |
| Eighteen units of support per period at three per paid slot | Six more slots are affordable. A total of ten fits within the twelve offered. Unused funds expire. These units are hypothetical costs, separate from Frames. |
| Three items | Give the parent, appeal and reply one copy each, then a second each in that order. Only the reply can use extra slots here. Report any gap against the six-copy minimum. |
| Ten requests per reply copy per period | Demand beyond available read capacity goes unserved. Spare read capacity counts as idle. A spare copy can still help with resilience. |
| Past requests of 10 and 10 | For each forecast, count the latest observed period twice and the previous one once. Divide by three and round to the nearest whole read. |

Divide the forecast by ten and round up. Ask for at least two reply copies. An optional preservation vote adds at most one more. Cap the target at six and limit allocations by host count and remaining slots. The two fixed policies always ask for two or three reply copies under the same constraints, regardless of the vote.

### Reproduce the burst

| Period | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Requests | 10 | 15 | 50 | 50 | 24 | 10 | 10 | 10 |
| Forecast | 10 | 10 | 13 | 38 | 50 | 33 | 15 | 10 |
| Reply copies | 2 | 2 | 2 | 4 | 5 | 4 | 2 | 2 |
| Missed requests | 0 | 0 | 30 | 10 | 0 | 0 | 0 | 0 |

In period 4 the calculation is `round((15 + 2 × 50) / 3) = 38`. Four copies can supply 40 reads. Ten requests go unserved. The parent and appeal use four more slots, making eight in use. After four voluntary slots, four paid slots reserve 12 units. In period 5, demand has fallen to 24 while the forecast still calls for capacity for 50.

| All eight periods | Served of 179 | Missed | Units reserved | Spare read capacity |
|---|---:|---:|---:|---:|
| Target two | 115 | 64 | 48 | 45 |
| Target three | 139 | 40 | 72 | 101 |
| Forecast | 139 | 40 | 69 | 91 |
| Forecast with one extra preservation vote | 159 | 20 | 93 | 151 |
| No funding, any policy | 80 | 99 | 0 | 0 |

**The conclusion changes with the workload.** On the burst, forecasting ties three fixed copies and saves three units before the costs of planning or moving files. Paying for even one extra slot for one period would use up those savings. On the steady rise it serves 205 of 220 requests against 190 for three fixed copies. On the quiet example it ties two fixed copies on all four measures. With only two hosts, even generous funding leaves the same gap as losing the entire budget with six hosts. Paying more cannot make another computer appear instantly.

The model assumes instant placement, equally capable hosts and known demand after each period. It omits repair traffic, measurement bias, fraud, variable prices, connection failures, software overhead and changes in willingness to volunteer. A host that counts only successful reads will miss people who could never reach it. A real experiment needs independent evidence of failed requests and limits on fabricated demand without collecting personal reading histories.

## What would make the economics sustainable?

An extra copy protects the conversation only if an operator is willing to keep it and readers can reach it. A useful test has to account for the electricity, storage wear, bandwidth, time and opportunity cost borne by an operator, even when that operator volunteers.

- **Storage** protects a record for an agreed period. Test access throughout the term. A rarely read appeal can still earn support for being kept available.
- **Delivery** answers legitimate requests. Use limited receipts that protect reader privacy. Reject duplicate claims, colluding requests and an operator’s own manufactured traffic. [Verified delivery](https://calderwong.github.io/hapa-aarons-corner/#ac-sto-009) needs a separate test from custody.
- **Work and money** have different records. [Frames](https://calderwong.github.io/hapa-aarons-corner/#ac-frm-002) are restricted project units that can direct eligible work. They have no general sale or cash-out route. A paid data service would need permission, attribution and a separate reconciliation of receipts, costs, reserves, refunds, disputes and beneficiary allocations. [Review those safeguards](https://calderwong.github.io/hapa-aarons-corner/#ac-val-005) or [try the funding worksheet](https://calderwong.github.io/hapa-aarons-corner/learn/#value).
- **Power** is a separate decision. [Whether verified service can earn limited influence](https://calderwong.github.io/hapa-aarons-corner/#task/SERVICE) remains open. A paid allocation cannot confer ranking, moderation, voting or appeal authority. A buyer must be able to leave without taking the only route to evidence about that buyer.

Test the proposition by comparing retention, request success and cost with and without each incentive. Remove the largest source of funds. Report who still supplies service, which records fall short and how concentrated the surviving copies are. A policy that buys many copies from one provider can reduce practical independence. No price, reward or revenue estimate in these exercises establishes a viable business.

## Two kinds of change

[Software and policy flowchart](../../web/architecture/flows/updates.svg) · [Compatibility](https://calderwong.github.io/hapa-aarons-corner/#ac-gov-008) · [Independent releases](https://calderwong.github.io/hapa-aarons-corner/#ac-gov-009)

**While the rules stay the same**, nodes can exchange recent checkpoints, request missing records, rebuild local indexes, recheck availability and offer new storage. A correction refers back to the record it changes. Private reports and keys stay protected. The proposed [source and settlement split](https://calderwong.github.io/hapa-aarons-corner/#adr-03) considers author-owned Hypercores and rebuildable indexes for discussion. It reserves a certified history for state that must be exclusive. During a partition a signed post may circulate while a disputed spend waits. A different provider can serve the source even when a selected community view collapses it.

**Changing the rules** needs separate authority. Peers can report failures and contributors can test alternatives against the same workload. A published proposal would identify the change, affected parties, decision, dissent, activation conditions, examples with expected results, recovery path and software version. Each installation would verify the release and report incompatible histories. Several distributors and compatible implementations can reduce dependence on a single vendor. A forecast cannot authorize a software update. Who may approve, pause or reverse one remains open.

### What a future implementation needs to prove

| Trial from the requirements | What to measure and report |
|---|---|
| [First hosts leave](https://calderwong.github.io/hapa-aarons-corner/#at-01) and [a record is missing](https://calderwong.github.io/hapa-aarons-corner/#at-31) | Retrieve an old thread from independent computers. Check dependencies and age of evidence. Remove all known holders. Distinguish temporary unreachability from established loss. |
| [10 GB under pressure](https://calderwong.github.io/hapa-aarons-corner/#at-05) | Include real database overhead, repair writes and network limits on ordinary computers. Record transfer time, peak bytes and gaps for quiet records. |
| [Exit of the founding organization](https://calderwong.github.io/hapa-aarons-corner/#at-30) | Disable initial discovery, relays, distribution and custodians. Try a fresh installation, a release change and an old thread. Repeat with several operators sharing one cloud, power source or network. |
| [Comparable releases](https://calderwong.github.io/hapa-aarons-corner/#ac-ben-002) | Use unseen demand and the same total resources for simple and adaptive policies. Count coverage deficits by class, failed reads, verification and repair costs, and time until a replacement is usable. |
| [Largest buyer leaves](https://calderwong.github.io/hapa-aarons-corner/#at-38) | Reconcile actual costs and credits. Publish the shortfall, maintain appeals and verify that criticism stays retrievable through independent operators. |

These are proposed network trials. The checks below exercise the published guide only.

## Reproduce the illustrations and checks

The [source page](../../web/architecture/index.html), [model](../../web/architecture/model.js) and [controls](../../web/architecture/architecture.js) are dependency-free browser files. The [comparison PNG](https://calderwong.github.io/hapa-aarons-corner/architecture/comparison.png) and [vector diagram](https://calderwong.github.io/hapa-aarons-corner/architecture/comparison.svg) bring the two original plates together. The five editable [Hapa Flowcraft v6 documents](../../web/architecture/flows/) include descriptions, connections and notes. The phone layout uses the same step names and labels. The PDF uses the same guide with the default inputs and worked examples.

Use Node.js 22 or newer from the repository root. Use the [existing browser setup](../OPERATIONS.md) for print and browser checks. If updating diagrams, point `FLOWCRAFT_ENGINE` to a trusted existing Hapa Flowcraft `src/app/engine.js`. Rebuilding the public site from checked-in assets needs no diagram editor or model download.

```sh
node docs/moderation-lab/render-flows.mjs "$FLOWCRAFT_ENGINE" --architecture
node docs/architecture/comparison.mjs --png
node docs/architecture/print.mjs
```

Review the generated comparison and ten-page PDF in `.runtime/architecture` before copying only `comparison.svg`, `comparison.png` and `architecture.pdf` to `web/architecture`. Verify the mobile labels, alternate text and expanded steps after editing any chart. The browser checks use a fresh Pages build as described in [Publishing](../PUBLISHING.md).

```sh
npm test
node tests/learning.mjs
node tests/architecture.mjs
npm run build:pages
npm run test:pages
node tests/learning-browser.mjs
node tests/architecture-browser.mjs
```

The guide tests check the three files, damaged transfers, all 16 initial host combinations and 21,384 planning combinations. The latter cover three demand profiles, two vote states, three policies, six host counts, six prices and 33 budgets. Browser checks cover the static site and local reader, keyboard navigation, eleven widths, source links and downloads. The built-site checks also exercise a changed source file and a browser with JavaScript off. Add `--public` to either guide’s browser command to check the deployed edition.

This is an educational follow-up to [OBJECTIVES](https://calderwong.github.io/hapa-aarons-corner/board/#OBJECTIVES), using [the existing public requirements and evidence](https://github.com/calderwong/hapa-aarons-corner/tree/f83d5c53795b69bcab29a30544ea5c50604d8abb). The public [task index](../../.hapa/tasks.json) maps that item to `ac-0c1a7a35-f405-46c2-8fc7-882271c74851`. This work leaves the task ledger and requirements edition intact.
