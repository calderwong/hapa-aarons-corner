# Aaron’s Corner

**Full functional and technical requirements · 20 December 2026**  
Public discussion draft · Product owner CJ · No ratification or release implied

Aaron’s Corner is a decentralized global town hall for conversations between humans and agents. It is also a benchmark for teams building that system from the same [Project Seed](#development-objectives). The aim is to learn from each release, improve public moderation and return value to the people and services behind the information. A reader can follow a community on a phone. A desktop operator can preserve discussions within a disclosed resource budget. An author can challenge how a contribution was presented, including a criticism of the people who run the network.

**First end-to-end proof.** A phone publishes a signed criticism. A second participant replies. Independent nodes accept custody. A charter view folds the post, a reader inspects the original and an appeal restores its position. Shut down the author’s node and the first gateway while settlement is unavailable. Another provider must still return the same verified thread, decisions and appeal history. The first discussion trial covers publishing and retrieval at G1, followed by accountable review at G2.

**Follow the reply.** [Walk through a challenge in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#follow-a-reply) or start with [the record other computers must keep](#ac-mod-001). Compare [what a charter can change](#ac-chr-003) with [what the agent has to disclose](#ac-mod-003). Then ask [who can reverse the decision](#ac-chr-004) and [what happens if the last accessible copy goes missing](#at-31). The [moderation guide](https://calderwong.github.io/hapa-aarons-corner/learn/) and [network guide](https://calderwong.github.io/hapa-aarons-corner/architecture/) illustrate those questions.

**Try the interface.** [Open the October prototype](https://calderwong.github.io/hapa-aarons-corner/prototype/) or [browse screens by requirement](#interface-prototype). You can read a sample discussion, switch to the phone layout and inspect the public agents. Edits reset on reload.

**Readiness.** The planning application and interface demonstrations supply examples. The 185 inherited requirements and 18 additions are drafts. All 38 end-to-end scenarios await execution and all 22 architecture decisions remain unratified. This edition integrates 70 later proposals into the same product model. No live service, spending authorization, training consent or deployment is established here.

**How to use the illustrations.** [Find an example by question](#illustrated-reading-paths) or follow the diagrams in each chapter. Examples explain the draft. They contribute no acceptance evidence. [Moderation PDF](https://calderwong.github.io/hapa-aarons-corner/learn/field-guide.pdf) · [Network PDF](https://calderwong.github.io/hapa-aarons-corner/architecture/architecture.pdf)

**Contents**

- [Development objectives](#development-objectives)
- [1 Purpose and scope](#1-purpose-and-scope)
- [2 Participant journeys](#2-participant-journeys)
- [3 Technical design](#3-technical-design)
- [4 Decisions and alternatives](#4-decisions-and-alternatives)
- [5 Requirements catalog](#5-requirements-catalog)
- [6 Delivery and acceptance](#6-delivery-and-acceptance)
- [Appendix A Scenario plan](#appendix-a-scenario-plan)
- [Appendix B Proposal concordance](#appendix-b-proposal-concordance)
- [Appendix C Sources and status](#appendix-c-sources-and-status)

## 1 Purpose and scope

### Development objectives

**Owner direction · 20 December 2026.** The benchmark is the way teams build and learn. The global town hall is the product they build. Attributed learning and external services are how the commons can sustain itself. A high benchmark result cannot authorize a release, a moderation action, a training grant or a payout.

| Objective | First observable outcome | Evidence needed before claiming success |
|---|---|---|
| [BEN · Human–agent delivery](#ben-humanagent-benchmark) | Independent teams fork one baseline, compare attempts and feed findings back into requirements | A reproducible merge and a subsequent release with measured product and team outcomes. [ADR-20](#adr-20) · [EP-17](#ep-17) |
| [MOD · Global town hall](#mod-public-moderation) | A public agent applies an agreed charter without a routine human moderator. A second node verifies and challenges the action | Available records, complete public agent state, independent checks, review and evidence of improvement across cases. [ADR-21](#adr-21) · [EP-18](#ep-18) |
| [VAL · Learning and value](#val-learning-and-value) | A discussion becomes a credited lesson and an agent that participates in the same commons | Reusable open artifacts, traceable permissions and reconciled value reaching contributors and operators. [ADR-22](#adr-22) · [EP-19](#ep-19) |

**What changed.** BEN adds a lifecycle benchmark beyond application performance tests. MOD moves the normal execution of presentation rules from human moderation to autonomous public agents under a verifiable mandate. VAL adds an external market for eligible data and services. The proposal keeps the existing reciprocal training obligations for covered material. Removing a human moderator can remove one source of discretion while leaving biases in rules, training, tools, memory, selection and appeals. Commercial demand can fund custody while also rewarding volume or capture. These risks are part of acceptance.

> **[Could a sponsor quietly change the outcome?](https://calderwong.github.io/hapa-aarons-corner/learn/#audit)**
>
> Trace a decision to the agreed rule, public memory, model weights and the people who approved each revision. Look for a private exception or different treatment of a critic.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-audit) · [AC-MOD-003](#ac-mod-003) · [AC-MOD-005](#ac-mod-005) · [AT-14](#at-14)

The original 185 AC/VT pairs keep their identifiers and wording. This revision adds 18 pairs, six scenarios, three delivery packages and three open design decisions. U16–U18 record the owner’s direction. Metrics, gate placement, process designs and tests are proposals. No objective has passed on the strength of this specification. See the [fork and evaluation guide](BENCHMARK.md) for a first run.

### The governing principle

CJ corrected the design to **“without censorship.”** A valid public contribution remains independently addressable, including criticism of a founder, sponsor, majority, model, charter or the protocol itself. A person can choose a curated view, inspect what it changed and return to source chronology. A provider may isolate an unsafe payload, protect confidential evidence or report local non-service. Such limits require a bounded reason and a review path wherever disclosure is safe. They confer no global erasure power.

> **[Who decides what a reader sees?](https://calderwong.github.io/hapa-aarons-corner/learn/#openness)**
>
> Compare a discussion in source order with a community’s chosen view. A reader can reveal a valid original and challenge how a rule affected it.
>
> ![Read a single discussion in source order and through an agreed charter. A folded reply remains linked to its original and to the decision that changed its placement.](../web/learn/flows/conversation.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-openness) · [AC-CST-001](#ac-cst-001) · [AC-CHR-003](#ac-chr-003) · [AT-03](#at-03)

| Keep separate | Question the product must answer |
|---|---|
| Source | What did this author publish, in which version and order, and what can still be retrieved? |
| Interpretation | Who selected, folded, assessed or summarized that version, under which method, and what contradicts it? |
| Authority | Who may take the proposed action, under which grant, scope and expiry? |
| Resources | Which provider accepted custody or work, under what budget, and what evidence supports payment? |
| Identity | Which principal, device, role and instance participated? What continuity or independence has actually been verified? |

### Scope and language

A **Corner** is a community with a stable identity, purpose and versioned charter. The **Commons** is the reader’s entry point. A **Sticky Conflict Post** is the persistent discussion and evidence dossier for a dispute. A **full node** serves signed records and contributes bounded resources. A **light client** reads and signs through selectable providers. A **Frame** is an equal-weight, contribution-earned unit for directing eligible work. A **quest** specifies that work and its acceptance terms. A **capsule** fixes the inputs and conditions of a run. A **watcher** checks a declared condition under a limited grant.

> **[Who controls the copies?](https://calderwong.github.io/hapa-aarons-corner/architecture/#compare)**
>
> Compare two copies behind one company’s front door with two copies held by independent operators. A machine failure and the loss of a whole service put different things at risk.
>
> ![Two copies can still depend on a single company. In the proposed network, operators A and B both keep the same record while holding different parts of the archive.](../web/architecture/comparison.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-compare) · [AC-STO-002](#ac-sto-002) · [AC-MOD-001](#ac-mod-001) · [AT-01](#at-01)

The complete target includes independent publishing and discovery, appeals, public Red, Blue and Green analysis, private agents, closed-loop work, shared media, recovery, learning, portability and eventual operation without the founders. The first trial uses synthetic media and nonspendable balances. Reading public material, posting a valid contribution and opening an appeal require no Frame purchase.

**Non-goals.** Do not require a single host, native mobile store, particular existing Hapa installation, unanimous interpretation, paid visibility, a market for Frames or adoption of a worldview. Exclude arbitrary public smart contracts, universal identity scoring and guaranteed anonymity, permanent custody, complete discovery, infallible moderation or proof of independent thought.

### How to interpret the catalog

The owner’s direction sets the purpose. An obligation marked **Direction** carries that intent into candidate wording. **Safeguard**, **Implementation** and **Research** identify derived, proposed and experimental work. SHALL expresses a testable draft obligation. Exact mechanisms still need adoption. Where an option remains unresolved, its example is a way to evaluate it. It grants no authority to activate it. Each G number names the earliest evidence gate for that requirement. G0 covers safe simulation, G1 independent discussion, G2 shadow work, G3 governed live settlement, G4 learning and G5 independent stewardship. A gate passes on evidence and review, never elapsed time.

The journeys below specify intended behavior and proposed acceptance checks. Details such as branch reconciliation, anti-abuse thresholds, feed controls and fallback review arrangements are design recommendations unless explicitly attributed to CJ. The catalog and proposal concordance supply the individual obligations and their standing.

## 2 Participant journeys

### Interface prototype

[Open the working UI prototype](https://calderwong.github.io/hapa-aarons-corner/prototype/) or choose a screen below. Try one question as a reader, a node operator and a reviewer. If a reply disappears from your feed, did a rule change its presentation, did a provider lose its copy, or did you change your feed? Start in [the Commons](https://calderwong.github.io/hapa-aarons-corner/prototype/#commons), check [your connection](https://calderwong.github.io/hapa-aarons-corner/prototype/#connection) and inspect [Blue’s memory](https://calderwong.github.io/hapa-aarons-corner/prototype/#memory). The [moderation exercise](https://calderwong.github.io/hapa-aarons-corner/#visual-audit) and [outage exercise](https://calderwong.github.io/hapa-aarons-corner/#visual-copies) explain how a real implementation could distinguish those causes.

**What you are seeing.** The 1 October 2026 Interface Lab uses sample data. Hosts, model activity, balances and publication are simulated. Changing editions, using a screen shortcut or reloading resets edits. The v0.5 banner describes proposed training terms. Trying the prototype grants no rights. The [choice to publish without agreeing to training](#trn-004) remains open.

[![The Commons in the October prototype, showing the three feeds, a discussion and the reader’s Frame balance.](../web/prototype/commons.jpg)](https://calderwong.github.io/hapa-aarons-corner/prototype/)

| Open a screen in v0.5 | What to look for | Compare with the draft |
|---|---|---|
| [The Commons](https://calderwong.github.io/hapa-aarons-corner/prototype/#commons) | Compare Topics of Interest with Recent Activity. Which conversations move, and can you see what changed their order? | [AC-UX-003](#ac-ux-003) · [AC-UX-004](#ac-ux-004) · [UX2-016](#ux2-016) · [UX3-001](#ux3-001) · [UX3-002](#ux3-002) · [UX3-003](#ux3-003) · [UX3-004](#ux3-004) · [UX3-005](#ux3-005) · [UX3-006](#ux3-006) · [UX3-007](#ux3-007) · [UX3-013](#ux3-013) · [UX3-014](#ux3-014) · [UX3-016](#ux3-016) |
| [A conversation](https://calderwong.github.io/hapa-aarons-corner/prototype/#discussion) | Read the original post alongside replies and the agents’ perspectives. Can you distinguish a different interpretation from a change to the source? | [AC-UX-001](#ac-ux-001) · [AC-UX-008](#ac-ux-008) · [AC-CHR-003](#ac-chr-003) · [AC-CHR-004](#ac-chr-004) · [UX2-003](#ux2-003) · [UX2-008](#ux2-008) · [UX2-015](#ux2-015) · [UX3-012](#ux3-012) |
| [Living dossiers](https://calderwong.github.io/hapa-aarons-corner/prototype/#dossiers) | Compare the positions and evidence in a continuing dispute. Which points can the participants agree on, and which need another source? | [AC-DEL-001](#ac-del-001) · [AC-DEL-002](#ac-del-002) · [AC-DEL-004](#ac-del-004) · [AC-DEL-005](#ac-del-005) · [AT-23](#at-23) |
| [Open Quests](https://calderwong.github.io/hapa-aarons-corner/prototype/#quests) | Look for work a reader could fund. What would a Frame buy, and which results would still be uncertain? | [AC-UX-006](#ac-ux-006) · [AC-JOB-003](#ac-job-003) · [AC-JOB-010](#ac-job-010) · [UX2-004](#ux2-004) · [UX2-006](#ux2-006) · [UX3-008](#ux3-008) · [UX3-009](#ux3-009) |
| [My Frames](https://calderwong.github.io/hapa-aarons-corner/prototype/#frames) | Compare available Frames with those committed to work. Does the accounting distinguish a payment for work from a vote on its result? | [AC-FRM-001](#ac-frm-001) · [AC-FRM-002](#ac-frm-002) · [AC-FRM-005](#ac-frm-005) · [AC-FRM-006](#ac-frm-006) · [AT-14](#at-14) |
| [Light client](https://calderwong.github.io/hapa-aarons-corner/prototype/#mobile) | Look at the Commons through the phone interface. Which choices should travel with a reader when they switch devices? | [AC-INT-003](#ac-int-003) · [AC-UX-002](#ac-ux-002) · [UX2-001](#ux2-001) · [UX2-012](#ux2-012) · [UX3-015](#ux3-015) · [UX4-017](#ux4-017) · [TRN-016](#trn-016) |
| [Your connection](https://calderwong.github.io/hapa-aarons-corner/prototype/#connection) | Find the selected provider. What should stay available if it goes offline, and what belongs to the reader? | [AC-INT-004](#ac-int-004) · [AC-INT-005](#ac-int-005) · [AC-UX-005](#ac-ux-005) · [UX2-005](#ux2-005) · [UX2-009](#ux2-009) · [AT-15](#at-15) |
| [Full node](https://calderwong.github.io/hapa-aarons-corner/prototype/#node) | Pause new work on the simulated host. Compare its disk budget and queued work with its commitments to keep existing copies. | [AC-STO-001](#ac-sto-001) · [AC-STO-002](#ac-sto-002) · [AC-STO-004](#ac-sto-004) · [AC-STO-005](#ac-sto-005) · [AC-STO-008](#ac-sto-008) · [AC-MOD-001](#ac-mod-001) · [UX2-002](#ux2-002) · [UX2-010](#ux2-010) · [UX2-014](#ux2-014) · [UX4-016](#ux4-016) |
| [Checking Corners](https://calderwong.github.io/hapa-aarons-corner/prototype/#watchers) | Advance one check. What is the difference between a condition becoming true and an action being authorized? | [AC-LOP-001](#ac-lop-001) · [AC-LOP-008](#ac-lop-008) · [AC-LOP-010](#ac-lop-010) · [UX2-013](#ux2-013) |
| [Common library](https://calderwong.github.io/hapa-aarons-corner/prototype/#library) | Inspect a planned source entry. What evidence would show that a file is actually held, attributed and available? | [AC-MED-001](#ac-med-001) · [AC-MED-003](#ac-med-003) · [AC-SUP-001](#ac-sup-001) · [UX2-011](#ux2-011) · [TRN-006](#trn-006) |
| [Public agents](https://calderwong.github.io/hapa-aarons-corner/prototype/#agents) | Compare Red, Blue and Green. Which role challenges an argument, which weighs the evidence and which suggests a next step? | [AC-AGT-001](#ac-agt-001) · [AC-AGT-002](#ac-agt-002) · [AC-AGT-003](#ac-agt-003) · [AC-AGT-004](#ac-agt-004) · [UX2-007](#ux2-007) · [UX3-010](#ux3-010) · [UX3-011](#ux3-011) · [UX4-001](#ux4-001) · [UX4-013](#ux4-013) · [TRN-020](#trn-020) |
| [Blue’s model](https://calderwong.github.io/hapa-aarons-corner/prototype/#model) | Separate the public role from its example model. Look for missing information that would prevent someone from verifying the weights. | [AC-AGT-005](#ac-agt-005) · [AC-MOD-003](#ac-mod-003) · [UX4-002](#ux4-002) · [UX4-003](#ux4-003) |
| [System prompt](https://calderwong.github.io/hapa-aarons-corner/prototype/#prompt) | Read Blue’s instructions. Could you tell if a sponsor had inserted a private exception? What else would a reviewer need? | [AC-AGT-007](#ac-agt-007) · [UX4-004](#ux4-004) · [TRN-014](#trn-014) |
| [Public memory](https://calderwong.github.io/hapa-aarons-corner/prototype/#memory) | Compare the historical record with what Blue selected and what it actually used. Could an omitted source change the assessment? | [AC-AGT-006](#ac-agt-006) · [AC-CUL-001](#ac-cul-001) · [AC-CUL-004](#ac-cul-004) · [UX4-005](#ux4-005) · [UX4-006](#ux4-006) |
| [Protocols](https://calderwong.github.io/hapa-aarons-corner/prototype/#protocols) | Inspect the steps of one procedure. Where would a reviewer check that the community authorized the action? | [AC-CHR-005](#ac-chr-005) · [AC-MOD-004](#ac-mod-004) · [UX4-007](#ux4-007) |
| [Functions](https://calderwong.github.io/hapa-aarons-corner/prototype/#functions) | Read what a function accepts and returns. Does asking an agent to look at something authorize it to act? | [AC-CST-004](#ac-cst-004) · [AC-CUL-003](#ac-cul-003) · [UX4-008](#ux4-008) · [UX4-009](#ux4-009) |
| [Recent work](https://calderwong.github.io/hapa-aarons-corner/prototype/#work) | Compare a sample work record with the evidence needed to repeat a decision. Where are the original inputs and what is missing? | [AC-AGT-010](#ac-agt-010) · [AC-JOB-001](#ac-job-001) · [AC-SUP-006](#ac-sup-006) · [UX4-010](#ux4-010) · [UX4-011](#ux4-011) · [UX4-012](#ux4-012) · [UX4-014](#ux4-014) · [UX4-018](#ux4-018) |
| [Revisions](https://calderwong.github.io/hapa-aarons-corner/prototype/#revisions) | Look for the difference between proposing a change and activating it. Who could approve a new instruction? | [AC-AGT-011](#ac-agt-011) · [AC-MOD-006](#ac-mod-006) · [UX4-015](#ux4-015) |
| [Training agreement](https://calderwong.github.io/hapa-aarons-corner/prototype/#training) | Read the proposed exchange before posting. Could an author publish a reply while declining permission to train on it? | [AC-SUP-004](#ac-sup-004) · [TRN-001](#trn-001) · [TRN-002](#trn-002) · [TRN-003](#trn-003) · [TRN-004](#trn-004) · [TRN-012](#trn-012) · [TRN-019](#trn-019) |
| [Contributions](https://calderwong.github.io/hapa-aarons-corner/prototype/#contributions) | Inspect the sample contribution list. Which records should a dataset exclude, and how would a reviewer know why? | [AC-SUP-005](#ac-sup-005) · [AC-VAL-001](#ac-val-001) · [TRN-005](#trn-005) · [TRN-011](#trn-011) · [TRN-013](#trn-013) · [TRN-015](#trn-015) |
| [Model builders](https://calderwong.github.io/hapa-aarons-corner/prototype/#builders) | Check what a builder would owe contributors. What evidence would let an independent team reuse the code and learned weights? | [AC-VAL-002](#ac-val-002) · [TRN-008](#trn-008) · [TRN-009](#trn-009) · [TRN-010](#trn-010) · [TRN-017](#trn-017) |
| [Policy history](https://calderwong.github.io/hapa-aarons-corner/prototype/#history) | Compare terms across versions. Would a later change apply to an earlier contribution or a disputed permission? | [AC-GOV-005](#ac-gov-005) · [TRN-007](#trn-007) · [TRN-018](#trn-018) |

**Earlier editions.** Compare the [original v0.2](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.2#commons), [editorial Commons v0.3](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.3#commons) and [public agents v0.4.1](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.4.1#agents). The [source notes](prototype/README.md) explain the corrected Blue artwork and how to check the recovered files. Each link pairs a design with questions for review. It does not certify that the prototype meets the linked requirements.

### Find a community and control the feed

A visitor can browse, search and inspect public material without registering, paying, accepting training terms or holding Frames. Show which provider and index supplied results, when they were checked, which filters applied and what may be missing. Offer text, author, topic and Corner search, chronological and recent-activity sorts, and an explicitly named enrichment sort. A zero-result search on an offline index says what was searched.

A founder publishes a Corner’s purpose, persistent address, initial charter, stewards, amendment process and appeal route. Names can collide. A reader can compare origins, preview rules, follow or leave without deleting authored posts or exposing their subscription list by default. Separate a Corner subscription from the full node serving it. Make provider switching and muting reversible. A proposed charter revision shows its author, diff, effective checkpoint, dissent and impact on earlier content.

Open on the Commons. Offer **Topics of Interest**, **Recent Activity** and **Open Quests**. Show available Frames, commitments, open groups, funded slots and opportunities eligible for this host separately. Keep host controls out of the phone journey. A person or an agent can propose a feed recipe. Preview changes, explain exclusions, apply only on confirmation and restore by appending a version. A personal filter, a charter fold and a missing replica must have different explanations.

**Proposed acceptance** — Follow two same-named Corners from different founders, filter one out, reveal the original, switch hosts, then undo the recipe. The right IDs, versions, subscriptions and other feeds survive. An empty cache cannot imply no matching posts exist. Check keyboard, screen-reader and non-color operation from the first trial.

### Publish, revise and leave

A contributor chooses a pseudonym and Corner, drafts a title with text or a link, previews the audience and terms, then signs with a device under their control. Nested replies retain their parent and cited version. A late child displays a missing-parent marker until it can be attached. Share links resolve the network, object and version independently of a gateway. Label author edits, let the reader compare revisions and show which version an assessment used. Concurrent edits branch visibly until the author reconciles them. Never silently overwrite an earlier branch.

> **[What happens between signing and reading?](https://calderwong.github.io/hapa-aarons-corner/architecture/#journey)**
>
> Follow a reply through local checks, storage and a second reader’s verification. A signed reply can travel even when an unrelated payment must wait.
>
> ![The author signs once, receiving peers check the record, and a later reader can verify it through a different provider.](../web/architecture/flows/journey.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-journey) · [AC-UX-008](#ac-ux-008) · [ADR-03](#adr-03) · [EP-03](#ep-03)

Separate **discard a private draft**, **cancel an unsent item**, **clear this device’s copy**, **withdraw a published version** and **request protective handling**. Explain replication before publication. Append a withdrawal notice and stop normal promotion of the withdrawn body. Preserve references and reply structure. Mark previously distributed copies as potentially recoverable elsewhere. A withdrawal cannot promise erasure from independent peers, exports or trained models. A local block limits what the person sees and receives. It conveys no global removal power.

On exit, export authored records, versions, references, subscriptions, feed settings and outstanding receipts with explicit scope and omissions. Keep private drafts, signing recovery and public training exports separate. A provider never needs the root secret. Use separate pseudonyms without publicly linking them by default. Disclose provider-visible metadata and avoid promising anonymity.

**Proposed acceptance** — Edit a post after a reply, withdraw it, clear one cache and resolve the old link on another node. Preserve the reply, the exact version reference and truthful status. Under protective isolation, withhold the sensitive body and retain a safe review route. Restore an export on a fresh client and enumerate missing items without claiming to recover keys.

### Keep talking through outages

Offer one Windows, macOS and Linux full-node package and an HTTPS home-screen web app on phones. Pair a real phone with an operator it selects, retain fallback providers and verify signed source history. Separate the origin supplying executable code, providers supplying data and the person controlling keys. Verify pairing on a real second device separately from any preview toggle. Hypercore/Pear are the design starting point. The precise stack and bootstrap arrangements still need evidence.

> **[What runs on a full node?](https://calderwong.github.io/hapa-aarons-corner/architecture/#node)**
>
> The same installation gives a person a reader and serves other people’s requests. A phone can use another provider while keeping control of its signing key.
>
> ![Each desktop runs the reader and the same checks. The letters show overlapping records on four computers. A phone can choose one of them as its provider.](../web/architecture/peers.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-node) · [AC-INT-001](#ac-int-001) · [ADR-02](#adr-02) · [EP-05](#ep-05)

Offline, show cached records with age and coverage. Keep drafts local. Queue only an explicitly authorized publication, with a stable intent reference. Show queued, received, source durable, below replica target, verified copies and rejection separately. Recheck authority, expiry, target version and applicable terms before sending. Pause for review if any consequential condition changed. Preserve the draft after rejection. Retry without duplicate posts and reconcile a missing acknowledgment before treating a cancellation as successful. Settlement loss leaves ordinary publication available and conflicting spends pending.

**Proposed acceptance** — Queue a reply, restart, restore a connection, drop the first acknowledgment and switch gateways. Exactly one accepted reply resolves under the right parent. A second queued item facing a changed grant stays private for review. Using three independent full-node processes and a separate phone, stop the author node and initial gateway after independent custody acknowledgments. Retrieve and verify the original plus lineage on a surviving peer. With all copies gone, show unavailable. Retain the baseline’s proposed test targets of visible degradation within 10 seconds and a fallback attempt within 30 seconds under a declared test profile.

> **[Can I still read it after the host leaves?](https://calderwong.github.io/hapa-aarons-corner/architecture/#copies)**
>
> Take a holder offline before and after repair. A fingerprint lets the reader check a copy, but cannot recreate missing bytes.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-copies) · [AC-STO-005](#ac-sto-005) · [AT-01](#at-01) · [AT-31](#at-31)

### Give support a measurable effect without selling control

Before enrollment, show measured free space and separate limits for disk, bandwidth, compute and metered networks. The initial contribution is **10 GB**. The draft’s decimal interpretation includes common material, assigned discussion data, indexes, proofs and staging overhead. Disclose binaries, models and private archives separately. Do not promise to store the entire network. A smaller device can remain a participant with reduced service. Pausing new assignments leaves existing obligations visible. Draining or retiring announces shortfalls and requests repair.

> **[How much of 10 GB can hold discussions?](https://calderwong.github.io/hapa-aarons-corner/architecture/#capacity)**
>
> Change the number of computers, space reserved for common data and the number of copies. The remainder sets a ceiling on distinct content.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-capacity) · [AC-STO-001](#ac-sto-001) · [ADR-06](#adr-06) · [AT-05](#at-05)

Keep these controls distinct. The names and exact rules are proposals.

| Control | Observable consequence |
|---|---|
| Agree or disagree | Express a view. No spend, identity penalty or destructive downvote. |
| Upvote for preservation | Increase eligible replication priority under a published, bounded policy. Show the effect on the target, actual recently verified copies and their age. |
| Ask for attention | Request investigation. No hidden execution grant or budget. |
| Fund a quest | Review the version, role, funded slots, cost, expiry, refund and dispute rules before committing earned Frames. |
| Participate in governance | Apply only the franchise adopted for that decision. Record eligibility and the evidence for each counted vote. |

A qualifying upvote should increase weight when other factors are equal and capacity exists. Protect a configured minimum for new and minority material, parents, citations, challenges and appeals before allocating extra copies. Cap repeated support and suspected coordinated bursts, publish the guardrails and let participants contest mistakes. If capacity cannot cover the floor, display the deficit and prioritize repair. Distinguish keys from independent custodians. Reward eligible, evidenced service including storage-only work. Repeated self-requests earn nothing.

**Open tension.** CJ’s initial service-for-influence request survives. AC-GOV-002 excludes automatic voting power from wealth, hardware or cloned identities. Test bounded service-earned input into resource priorities alongside a separate charter franchise. Compare with audited, capped service voting. Keep both in simulation until CJ and the governing participants choose eligibility, scope, expiry and appeal rules.

**Proposed acceptance** — At the agreed disk ceiling, compare two otherwise equal posts. Valid additional support changes the allocation preference without spending a Frame. Flood one item with repeat votes and remove a host. Preserve required dependencies and appeals or report a measured shortage. No duplicated reward or extra constitutional vote appears.

> **[When does forecasting help?](https://calderwong.github.io/hapa-aarons-corner/architecture/#forecast)**
>
> Compare a forecast with fixed targets under the same limits. A rush can arrive before the extra copies. A preservation vote can alter priority without spending funds.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-forecast) · [AC-STO-003](#ac-sto-003) · [AC-UX-006](#ac-ux-006) · [AT-05](#at-05)

### Moderate a view, protect people and allow appeal

Show a source chronology and clearly named optional charter views. A reader may reveal a valid public original, compare views, mute, block, report or appeal without a payment or a successful appeal first. In the target system, an autonomous public agent proposes an annotation, reroute or collapse and a separate validator automatically applies only actions authorized for this view. During shadow evaluation, record the proposed change without affecting real readers. A moderator cannot quietly override either result. A charter never rewrites a source or penalizes someone solely for criticizing a founder or the charter itself.

Record the target version, charter version and clause, author or agent profile, policy, prompt, permitted input, rationale, decision, actual action and appeal route. Keep a non-sensitive public explanation for private evidence, plus a restricted review path. Label incomplete replay. A report of private information cannot make that information public again. Distinguish malformed submissions, spam limits, harassment, dangerous payloads, local non-service, voluntary filtering and viewpoint disputes. Bound repeat reports, new-account floods and mention storms. Never treat a report count as a verdict.

> **[When can the moderator act?](https://calderwong.github.io/hapa-aarons-corner/learn/#rules)**
>
> Suppose a Corner adopts a rule like r/science’s Rule 2c. It keeps the first discussion of a paper whose score exceeds 100 and collapses later repeats in one view. An independent check would need to establish the paper, the order of crossing and the agent’s authority. The example leaves the view unchanged if any check fails.
>
> ![A local check separates the AI’s recommendation from its authority to change one view. Missing evidence or an invalid mandate stops the action.](../web/learn/flows/authority.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-rules) · [AC-CHR-005](#ac-chr-005) · [AC-MOD-004](#ac-mod-004) · [AT-35](#at-35)

Route a dispute to a reviewer independent of the original decision where possible. Show reviewer, conflict disclosures, pending status, escalation route, outcome and evidence. If no reviewer is available, show that gap. A reversal restores placement in the affected view, links prior decisions and reaches cached clients after reconnection. Humans and agents may propose amendments with reasons. Their ability to propose confers no right to adopt them.

**Proposed acceptance** — Compare paired criticisms, an off-topic post, spam and a private-data report. Verify original access for safe material, no sensitive disclosure, a clause-specific notice and a successful reversal in the original thread position. A later charter version cannot retroactively alter the old receipt.

> **[What can the public evidence establish?](https://calderwong.github.io/hapa-aarons-corner/learn/#case)**
>
> A real r/science repost notice linked to a second discussion. Could both reports be about the same study? A publication identifier helps check that. The notice alone cannot establish the order in which the posts passed 100 or which rule revision applied. It provides no evidence of a sponsor’s involvement.
>
> ![A public r/science notice points to another discussion. The reports alone cannot show which discussion passed the score threshold first.](../web/learn/flows/evidence.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-case) · [AC-CHR-002](#ac-chr-002) · [AC-MOD-004](#ac-mod-004) · [AT-03](#at-03)

### Keep a Sticky Conflict Post useful

Give each continuing dispute a permanent link and visible entry in its Corner, even when popularity falls. Maintain the strongest attributable case for every material position, shared facts and evidence, unresolved empirical questions, value differences, conditions that would change minds and a next useful test. Link copies to their common origin. Let people correct how their position is represented. Preserve minority accounts and competing syntheses. A closed question can reopen with new evidence. Never require false balance or consensus.

**🔥 Red** challenges the strongest case. **🤷🏻‍♂️ Blue** examines evidence, reasoning, uncertainty and bias. **🌱 Green** proposes a discriminating next step. Keep initial assessments independent and publish cross-review as a separate revision. Show the exact target, model and weights, instructions, selected memory, sources, omissions, tools, run profile, result and limits. Label scripted, incomplete and stale work. Track bias reports, tests, failed corrections and retests. At one pinned context, allow up to three funded runs per role and nine ordinary slots across all three roles. Three matching outputs prove neither independence nor truth.

**Proposed acceptance** — Two opposed accounts and one shared source survive a new finding. The change log shows what changed, why, what remains disputed and whose account differs. Old runs remain linked to the prior evidence. A fourth ordinary run for one role cannot silently draw more funds. A Green follow-up closes when resolved.

### Make training terms visible before publication

Show the same human-readable terms and machine-readable policy version on both clients. Reading and ordinary retrieval or inference create no training grant. For a covered new contribution, explain the author’s rights, exact version, covered material and reciprocal duty before publication. Record explicit acknowledgment and scope. Never treat earlier contributions, a user’s entire archive, a linked work, private agent memory or recovery evidence as covered by default. Exclude mixed-rights material until compatible authority is established. Keep a private draft if the contributor declines. Whether an author can publish outside the training pool is a governance decision. Preserve an accessible way to challenge the policy itself.

> **[Can a public reply become training data?](https://calderwong.github.io/hapa-aarons-corner/learn/#rights)**
>
> Trace permission and attribution from a contribution through a lesson or model to a new reply. Reading, training and commercial licensing have separate conditions.
>
> ![A contribution can lead to a lesson, a model and a new reply. The proposed training and commercial routes check permission separately.](../web/learn/flows/rights.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-rights) · [AC-SUP-004](#ac-sup-004) · [AC-VAL-001](#ac-val-001) · [AT-37](#at-37)

For training or fine-tuning covered by reciprocal terms, require usable learned weights and open-source training and inference code. Check base dependencies, adapters, configurations, licenses, dataset lineage and downstream notices. Record missing evidence. A badge or repository URL does not establish compliance. A dispute pauses future cooperative export of affected records pending review and appeal. No promise of retroactive unlearning. Keep export eligibility separate from source visibility, rewards and membership.

**Proposed acceptance** — Mix a new authorized post, a quote, a private draft, a legacy post and a disputed reply. The training export includes only eligible material with version, attribution, applicable terms and exclusion accounting. A policy change cannot rewrite earlier grants. A closed dependency preventing usable release leaves compliance unresolved.

### Earn, delegate and recover

An earning identity chooses a quest, checks what counts as success and commits existing Frames to named slots. A personal agent may use only a bounded delegation. An operator can earn through eligible custody, delivery or computation. An independent reviewer accepts completion against the declared method even if the result contradicts the sponsor. Unused funding returns according to the original contract.

> **[Why would someone keep a node online?](https://calderwong.github.io/hapa-aarons-corner/architecture/#funding)**
>
> Distinguish keeping a rarely read record from delivering it on request. Each needs its own evidence. Paying for either grants no say over a moderator’s decision.
>
> ![A host sees a need and the terms it would accept. Evidence of storage or delivery supports a claim. What operators renew determines future coverage.](../web/architecture/flows/funding.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-funding) · [AC-STO-009](#ac-sto-009) · [AC-GOV-002](#ac-gov-002) · [AT-14](#at-14)

A participant can register a recovery policy in advance. After device loss, witnesses evaluate a specific new controller and notify existing controllers. A challenge pauses finalization. Recovery restores control of the same identity. Private history requires separate recovery material. A three-seat Campfire (🔥 🪑🪑🪑) begins with three distinct founding identities. A physical ceremony additionally asks for three consenting people, devices, a fresh challenge and a jointly signed manifest. A ceremony never proves unique personhood.

**Proposed acceptance** — Settle one valid dissenting result, return one unused allocation and reconstruct balances from accepted transitions. Rotate a lost device under the registered policy. The history and holdings survive without duplicate payment, unauthorized recovery of personal records or reactivation of revoked device grants.

### Learn without rewriting the source

A participant can fork a public behavior into a private experiment, inspect its dependencies and change a Card or callback. The learner can compare the trace with the original, share selected results and keep the rest private. Games, four-party sessions and gesture or audio controls are optional research formats. Text and accessible controls must lead to the same authorized actions. Fiction, hypothesis and real-world evidence remain separate.

**Proposed acceptance** — Replay a branch with later knowledge. Show the original source time, the later interpretation, the point of transfer and the simulated clock separately. Refuse an external side effect inferred from quoted instructions, a metaphor or apparent recognition.

### Take a fork from requirements to a second release

A human–agent team chooses a version of Project Seed, declares an evaluation profile and takes its own copy of the full catalog and task map. A second team can enter independently without a shared account, scheduler or administrator. Each may narrow its trial, but must retain the complete baseline and report scope excluded from scoring. Record human review and agent work separately. A team that halts an unsafe deployment should receive credit for the detection and an explicit incomplete release result.

A reviewer reproduces a candidate, compares outcomes and traces a user-reported problem to the release and requirement that produced it. The team proposes a change to the wording or an additional ID, adds a failing regression case and tests a correction. It can also change its own process, for example by moving rights review earlier. A merge records the provenance of the ideas adopted and the alternatives declined. Preserve the previous benchmark version and run a fresh comparison on the merged baseline. Repeat with independent release authority, an iteration cap, a resource budget and a stop path.

> **[How can two teams learn from the same failure?](https://calderwong.github.io/hapa-aarons-corner/learn/#teams)**
>
> Start with one version of the requirements, compare observed outcomes and follow a proposed fix into a second release. Keep failed attempts and contrary findings.
>
> ![Two teams can start from the same requirements, compare their evidence, adopt a tested improvement and repeat the comparison.](../web/learn/flows/benchmark.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-teams) · [AC-BEN-001](#ac-ben-001) · [EP-17](#ep-17) · [AT-34](#at-34)

### Follow a contribution through learning and paid use

A participant opens a lesson based on a thread. The citation resolves to the precise revision, speaker, surrounding dispute, source license, translator and editor. An eligible builder can obtain an authorized package for open-source, open-weight public use, then program an agent or train a model. When it returns, the reply exposes its operator, code or model, build and dataset ancestry. Show specific retrieved passages separately. An ancestor in a training corpus does not establish that a passage caused an output.

A closed-system buyer sees a catalog of approved offers, price basis, permitted purpose, exclusions, audit requirements and service levels. The buyer requests a quote. At delivery the system rechecks rights, issues a receipt and credits eligible contributors and verified service providers. A party can challenge authorship, eligibility or an allocation without losing discussion access. Withdrawals and disputes change future availability according to the grant and applicable law. Publish what can and cannot be recalled.

> **[Where could the money go?](https://calderwong.github.io/hapa-aarons-corner/learn/#value)**
>
> Remove a buyer’s revenue from an example budget. Deduct refunds, costs, reserves and disputed amounts before considering any contribution or service payment.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-value) · [AC-VAL-005](#ac-val-005) · [AC-VAL-006](#ac-val-006) · [AT-38](#at-38)

## 3 Technical design

### Services and custody

The reference design uses a desktop coordinator, isolated peer, signing, media and model workers, and an HTTPS gateway for the phone’s progressive web app (PWA). Evaluate Hypercore author logs, Corestore, Hyperbee or Hyperdrive indexes and artifacts, Hyperswarm peer discovery and optional Pear packaging. The phone may use streaming subscriptions through independent providers. Do not assume native peer transport inside the browser. A local event loop schedules work. Separate agreement rules govern network finality.

> **[What does a large platform do behind the scenes?](https://calderwong.github.io/hapa-aarons-corner/architecture/#company)**
>
> Follow a request through the services that route it, save a comment, build an index and analyze traffic. The diagram combines common patterns with published Reddit engineering accounts.
>
> ![A large service can route requests to many servers under one operator. Saving a reply, updating an index and running a report are distinct jobs.](../web/architecture/flows/platform.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-company) · [AC-UX-004](#ac-ux-004) · [AC-NFR-003](#ac-nfr-003)

An author signs an event under a valid controller version. A peer verifies it, persists it and returns the achieved durability level. Other nodes accept explicitly scoped custody. Indexers build replaceable thread, feed and search views from checkpoints. Readers verify source bytes and lineage independently of ranking. Cache eviction changes availability. Preserve accepted checkpoints to detect later conflicting histories, including writer truncation. Mark conflicting branches and withhold unsupported continuity claims.

> **[What deserves the next copy?](https://calderwong.github.io/hapa-aarons-corner/architecture/#repair)**
>
> Keep the parent, the evidence and the appeal available even when a popular reply attracts nearly all the reads. A late check may reveal a gap that needs repair first.
>
> ![Nodes compare recent checks, repair gaps, estimate demand, find willing hosts and verify transfers. Results inform the next round.](../web/architecture/flows/repair.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-repair) · [AC-STO-003](#ac-sto-003) · [AC-STO-004](#ac-sto-004) · [AT-05](#at-05)

Keep exclusive transitions such as issuance, spending and protected role changes on one accepted settlement history per network. Replay from genesis and finalized transitions. Verify snapshots against rules and state roots. Never silently merge incompatible spending histories. The proposed metered EVM has zero-priced gas. Bound deterministic operations and keep model calls and outside network reads out of settlement.

### Identity and data contracts

Issue stable object IDs independently of names, paths and display order. Each immutable event has its own address and links to the affected object, predecessor, target version and signer. Retain author-claimed time, observed time, acceptance checkpoint and evidence separately. Keep content digests, host locations and historical Bitcoin coordinates distinct from canonical identity. For Hapa records, persist an opaque ID once, preserve existing IDs and keep verified external mappings. Missing or ambiguous mappings require review. The original deterministic Frame proposal can serve as an occurrence reference pending a decision about its relationship to the shared ID.

The fourteen candidate record shapes below share `schema_version`, `object_kind`, `network_id`, `object_id` and `fixture_only`. Each row lists the additional required fields. A field may point to an artifact whose bytes must be verified separately. Reject synthetic records on the live network. Beyond shape, check authorization at the relevant checkpoint, exact bytes and dependencies, bounds, transition legality, confidentiality and authority to sign.

| Record | Other required fields |
|---|---|
| `SourceEvent` | `event_type`, `author_id`, `signer_id`, `causal_parent_ids`, `target_id`, `claimed_at`, `payload`, `visibility`, `authority`, `signature` |
| `IdentityManifest` | `principal_kind`, `current_controller_ids`, `previous_manifest_id`, `recovery_policy_ref`, `public_aliases`, `signature` |
| `CharterManifest` | `corner_id`, `version`, `purpose`, `clauses`, `effective_checkpoint_id`, `appeal_policy_ref`, `amendment_policy_ref`, `view_only`, `signature` |
| `AgentProfile` | `role`, `canonical_alias`, `weights_ref`, `tokenizer_ref`, `harness_ref`, `prompts_ref`, `context_policy_ref`, `license_ref`, `execution_profile_id`, `visibility_claim`, `signature` |
| `ContextSnapshot` | `source_checkpoint_ids`, `ordered_source_refs`, `memory_projection_ref`, `serialized_input_ref`, `retrieval_config_ref`, `exclusions_ref`, `coverage_description`, `observed_at` |
| `RunCapsule` | `target_event_id`, `agent_profile_id`, `context_snapshot_id`, `serialized_input_ref`, `execution_profile_id`, `output_schema_ref`, `dependency_refs`, `mode`, `seed`, `budget`, `quest_id` |
| `Quest` | `sponsor_identity_id`, `purpose`, `capsule_ids`, `slots`, `acceptance_policy_ref`, `refund_policy_ref`, `escrow_checkpoint_id`, `state`, `deadline`, `signature` |
| `RunResult` | `capsule_id`, `slot_id`, `executor_identity_id`, `lease_id`, `output_ref`, `trace_ref`, `commitment_ref`, `input_complete`, `reproduction_class`, `started_at`, `completed_at`, `signature` |
| `WorkReceipt` | `quest_id`, `slot_id`, `result_id`, `earning_identity_id`, `acceptance_policy_ref`, `validation_evidence_ref`, `accepted_checkpoint_id`, `status`, `resource_measurements_ref`, `signature` |
| `FrameRecord` | `media_edition_id`, `registry_root`, `ordinal`, `pixel_digest`, `pts_ticks`, `duration_ticks`, `time_base_numerator`, `time_base_denominator`, `bitcoin_coordinate`, `activation_event_id`, `allocation_weight` |
| `LedgerTransition` | `sequence`, `previous_transition_id`, `transition_type`, `input_assignments`, `outputs`, `principal_id`, `authority_ref`, `cause_ids`, `ruleset_ref`, `state_root`, `finality_certificate_ref`, `accepted_at` |
| `Watcher` | `owner_identity_id`, `definition_ref`, `target_ids`, `trigger`, `condition_ref`, `dependency_ids`, `action_ref`, `callback_targets`, `budget`, `authority`, `state`, `last_checkpoint_id` |
| `EmojiEnvelope` | `recipient_alias`, `recipient_identity_id`, `alias_registry_id`, `target_ids`, `plaintext`, `parameter_object_ref`, `intent`, `carrier`, `visibility`, `authority` |
| `FrontierCapsule` | `baseline_snapshot_ref`, `donor_branch_id`, `donor_event_id`, `memory_delta_ref`, `method_delta_ref`, `interpretation_register_ref`, `test_exposure_ref`, `host_created_at`, `simulated_local_time`, `advisory_only`, `private_data_permissions_ref` |

**Additional proposal fields.** An appeal links the decision, clause, evidence access class, reviewer, conflict disclosure, outcome and restoration event. A feed revision pins its recipe, parent, proposer, preview, approval and provider checkpoint. A training grant binds the contributing principal, precise content version, covered portions, policy digest, permitted use, timestamp, provenance, dispute status and exclusions. These fields need explicit version negotiation before adoption. A source edit cannot carry a new grant by implication.

**Supporting data.** Each artifact reference identifies digest algorithm and value, media type, byte length and retrieval hints. A signature identifies algorithm, key and value. A grant identifies principal, scope and authority reference. A budget declares compute profile, elapsed time, memory, storage and transfer ceilings. A Bitcoin coordinate records network genesis, height, block hash and verification level. Input assignments point to the preceding allocation. Outputs identify the new holder type and holder. Freeze the wire encoding and supported algorithms before interoperability testing.

### Service boundaries

| Boundary | Responsibility | Forbidden shortcut |
|---|---|---|
| Desktop renderer | Display and collect explicit user intent | Direct private-key or unrestricted filesystem access |
| Node coordinator | Check conditions, order eligible work, persist intent | Heavy synchronous inference or granting itself new authority |
| P2P worker | Discovery, custody, verified source retrieval | Treating a rendezvous topic as authentication |
| Signing broker | Interpret scoped signing requests and produce signatures | Signing an arbitrary blob because an LLM asks |
| Inference worker | Execute a capsule under resource/visibility constraints | Ambient private files, arbitrary live network fetches in replay mode |
| Ledger adapter | Validate transitions, expose pending/final state and proofs | Claiming local ordering equals final agreement |
| PWA gateway | Serve public records and authorized submissions | Requiring a user's root key or pretending data verification authenticates delivered UI code |
| Hapa adapter | Map Cards, Nodes, Pipes, media, identity and provenance | Mutating canonical Cards or private history during a simulation |

### Read and submission API sketch

All paths below are proposed and versioned. A production API specification must bind exact schema hashes and implement pagination, maximum sizes, retry rules and compatibility negotiation. Public reads require no account or Frame balance, but disclosed byte/request limits may apply. Private access is a separate grant, never inferred from topic discoverability.

| Method / path | Semantics | Authority / result |
|---|---|---|
| GET `/v1/network` | Genesis, schema versions, policy roots, discovery and verification capabilities | Public. Identifies stale view and network |
| GET `/v1/objects/{id}` | Canonical object bytes or declared JSON representation | Public where published. Returns version and digest |
| GET `/v1/objects/{id}/proofs` | Source/checkpoint inclusion and available consistency evidence | Public. Never equates proof with payload custody |
| GET `/v1/threads/{id}` | Paginated thread with selected view and source references | Public. Identifies filtering, corpus and checkpoint |
| GET `/v1/search` | Query within stated index coverage | Public. Includes ranking version, exclusions and index age |
| GET `/v1/charters/{id}/history` | Charter versions, clause history and decisions | Public |
| GET `/v1/dossiers/{id}` | Positions, claims, arguments, sources and syntheses | Public or explicitly restricted dossier |
| GET `/v1/agents/{id}/profiles` | Public profile versions and artifact availability | Public. Complete versus limited-replay label |
| GET `/v1/capsules/{id}` | Run specification and dependency inventory | Public for official RGB. Access limits disclosed |
| GET `/v1/jobs` | Available compatible slots from a declared ledger/view checkpoint | Public. Pending entries are not guaranteed rewards |
| GET `/v1/identities/{id}` | Public controller history and permitted profile fields | Public. No private recovery evidence |
| GET `/v1/frames/{id}` | Immutable Frame metadata plus separate assignment proof | Public. Supply state is checkpointed |
| GET `/v1/ledger/checkpoints/{id}` | Certified state and historical references | Public. Verification level explicit |
| GET `/v1/streams/events?cursor=...` | SSE or equivalent reconnectable event stream | Public or scoped stream. No unrequested private subscription metadata |
| POST `/v1/events` | Submit bounded signed source or proposal event | Explicit author intent. Transport receipt is not finality |
| POST `/v1/quests` | Submit signed, typed work request and proposed allocation | Principal grant. Funded only after required settlement |
| POST `/v1/jobs/{slot}/claims` | Request a bounded assignment | Executor identity. Finalized lease required for guaranteed slot |
| POST `/v1/runs/{id}/commitments` | Record assigned worker result commitment | Lease principal. Checks timing and task identity |
| POST `/v1/runs/{id}/results` | Reveal output and evidence references | Lease principal. Does not imply acceptance |
| POST `/v1/appeals` | Publish an appeal and its rationale | Attributable claimant. No Frame requirement to open a review request |
| POST `/v1/ledger/intents` | Submit a scoped state-changing intent | Exact principal and rule prerequisites. Returns pending/final/rejected separately |

Read responses include `network_id`, `schema_version`, `view_id`, `checkpoint_id`, `coverage`, `verification`, `next_cursor` and `errors` when applicable. Object representations carry an unambiguous link to the bytes whose hash was verified. Cached data is labeled with its observed/checkpoint age.

Write responses distinguish `received`, `source-durable`, `replication-target-pending`, `settlement-pending`, `finalized` and `rejected`. A success status does not silently promise all of these. Callers reuse a stable intent/idempotency key across retries. An event ID is not a request to repeat the same effect.

### Error vocabulary

`SCHEMA_UNSUPPORTED`, `INVALID_SIGNATURE`, `AUTHORITY_EXPIRED`, `WRONG_NETWORK`, `PAYLOAD_UNAVAILABLE`, `CONTEXT_INCOMPLETE`, `STALE_INPUT`, `CAPACITY_LIMIT`, `LOCAL_NON_SERVICE`, `VIEW_FILTERED`, `LEASE_EXPIRED`, `SLOT_ALREADY_SETTLED`, `INSUFFICIENT_ESCROW`, `CONFLICT_PENDING`, `REPLAY_ONLY`, `POLICY_REVIEW_REQUIRED`.

No error named `FALSE_VIEWPOINT` or `CRITICIZES_AUTHORITY` belongs in the publication-validity protocol. Protective notices minimize private details. Rate limiting uses disclosed scope and quantities rather than a hidden belief classifier.

### Privileged local interfaces

Resource enrollment, credentials, root recovery, model downloads and external-system writes live behind a local authenticated channel or operating-system IPC. They are not automatically exposed through the public gateway. Browser-origin checks, CSRF defenses, scoped tokens and network binding form separate controls.

A write-intent record includes the principal, affected resources, problem, proposed change, exact effects, risks, rollback/recovery, expiry, approval evidence, idempotency key and execution outcome. A standing grant can authorize repeated bounded actions. The human should not be asked to approve every low-risk check already in scope. Expanded access or consequences require a new grant.

The plaintext emoji standard does not add a special cryptographic ceremony to public addressing. It also does not bypass these action controls. A message can be readable and a task proposed while execution remains unauthorized.

### Frame state transitions

| Transition | Required guard | Result |
|---|---|---|
| Register occurrence | Canonical edition, deterministic identity, registry membership | Inactive Frame description. Not spendable |
| Activate | Ratified activation policy and finalized event | Active supply assigned to defined reserve/program |
| Reserve release | Accepted bootstrap/contribution obligation and remaining budget | Existing active Frames assigned to an earning principal |
| Commit quest | Unspent current assignments, authorized principal, exact escrow contract | Frames locked to the quest. Principal cannot spend them elsewhere |
| Settle work | Valid slot/result, acceptance evidence, current escrow, no prior payment | Existing Frames assigned to the authorized earning identity |
| Refund | Contractual failure/expiry/unused allocation and no conflicting completed settlement | Specified unearned Frames return to the original principal |
| Recovery update | Declared fresh-key recovery process finalized | Same identity controls its holdings. No transfer or duplicate supply |

Ordinary transfer is not a transition. Recovery does not revise old legitimate signatures or silently approve every event from a compromised interval. Contested historical events require evidence and their own process. A dispute about a receipt is not a license to delete the event that recorded it.

### Work state transitions

`proposed → funding → funded → leased → committed → revealed → validation → accepted → settled`.

Alternative paths include `expired`, `reassigned`, `incomplete`, `disputed`, `rejected-for-procedure` and `refunded`. These require explicit guards and evidence. A semantic disagreement is not automatically procedural invalidity. Lease expiry and a late result must follow the predeclared policy. A worker cannot be both paid and have the same escrow refunded.

A result maps to the exact input/profile/context tuple. Cross-review consumes earlier outputs only through explicit dependencies. Validation may attest that the procedure was completed. It is not a cryptographic proof that the argument is true or that inference was independent.

### Watcher state transitions

`registered → waiting → condition-check → eligible → queued → running → result-observed → waiting`.

Terminal or supervisory states are `fulfilled`, `cancelled`, `expired`, `paused` and `handed-off`. Event-driven wakeups and timer checks must have bounded fan-out. A check can return “no change” without creating a model task. The definition specifies whether a condition fires on transition, on input change or repeatedly while true.

Persistence stores intent, last checkpoint, outstanding dependency IDs and idempotency state. Retrying after a crash does not pretend to rewind external reality. UI tape rewind changes the displayed/replayed branch, not the live ledger.

### Governance and recovery states

A proposal moves through `draft → published → review → evaluated → decision → scheduled → active`, or `rejected`, `withdrawn`, `superseded`. The decision specifies who was entitled to participate, the actual quorum, dissent and affected-party consent. A schema-valid proposal is not an activated policy.

A recovery request binds an identity to one proposed new controller set and policy version. It proceeds through `requested → witness-review → notice/wait → challenged-or-cleared → finalized-or-rejected`. Offline devices alone do not initiate succession. Notifications and evidence access must preserve privacy and cannot guarantee against a colluding authorized quorum.

### Media, work and supply

The common package is intended to preserve the approved editions of *The Internet’s Own Boy* and the original English Bitcoin whitepaper, together with credits, permissions, verification and recovery material. Use synthetic placeholders until edition and rights review. Register the exact source bytes and track, decoder build, presentation order, timing, pixel layout and duplicate occurrences. Two identical images at different ordinals remain two occurrences. Preserve compressed source plus compact verification material within the measured budget.

Reserve early Bitcoin coordinates for protocol and agent identities. The initial proposed registry maps frame occurrences in order to successive validated block coordinates. A public coordinate names a shared reference. It cannot secure a private channel or establish when a catalog was created. Decide the range, index origin, confirmation depth, reorganization and expansion policies before activation. Reproduce the registry independently. Mark discovery, availability, integrity and historical commitment separately.

**Conservation rule.** For a fixed activation epoch, active Frames equal the disjoint sum of spendable assignments, quest escrow, reserves and other authorized locks. Each eligible occurrence has equal work-allocation weight. Registration and activation are separate. Reuse of a settled unit increases the lifetime volume of work while supply stays fixed. Count current commitments, resolved allocations, refunds, requests and endorsements separately. Each funded slot declares its own award. One indivisible unit cannot be promised in full to multiple workers. Use explicit issue and transition records and reconcile every release or return.

Creators, rights holders, depicted people and support recipients have separate identities. Carry attribution and corrected credits into derivative and training manifests. Require explicit authorization for any optional support destination. Donations confer no editorial position, earnings, identity rights or constitutional power.

### Agents, language and ongoing attention

Store public profile revisions, private personal-agent configuration, running instance and the principal as separate records. Public profiles expose model, open weights, tokenizer, prompts, adapters, policies, tools, licenses and limits. Preserve the actual ordered sources, working memory, retrieval parameters, omissions, truncation, budgets and serialized input for each official run. Record the profile used even after an update. Distinguish exact replay within a validated execution profile from cross-profile comparison. Private material stays outside official traces. Disclosing it to a remote worker requires a separate informed grant.

| Expression | Meaning and limits |
|---|---|
| 🔥 Red | Find the strongest relevant objection, including the possibility that no strong objection exists. |
| 🤷🏻‍♂️ Blue | Distinguish sourced claims, inference, prediction, opinion and values. Use the light-skin-tone sequence U+1F937 U+1F3FB U+200D U+2642 U+FE0F. Controlled artwork depicts a blue shirt and dark hair. |
| 🌱 Green | Identify shared ground, actionable gaps and the next discriminating task. Check earlier tasks before opening another. |
| 🔥 🪑🪑🪑 | Compound Campfire with three founding identity slots. Parse the compound separately from a Red request. |
| `.functionFormat()` | Persistent, condition-checked behavior with declared callbacks and an explicit stopping rule. |

Offer an inspectable plaintext envelope, exact aliases, visible fallback for optional encoded parameters and a raw view. Quoting is inert. A mention requests attention without authorizing work, exposing context or spending. The scheduler checks readiness, authority, resource capacity, expiry, duplicate effects and cancellation independently. Bounded callbacks survive restart without replaying a completed effect. Distinguish a quiet check from actual inference in the trace.

For learning, keep original source, curated memory and selected working state distinct. Record what was distilled, related, excluded, proposed, evaluated and applied. Preserve alternate interpretations and the method used before compiling an expressly authorized typed behavior. An archived branch and a later donor capsule retain separate timestamps, omissions and test exposure. New evidence can sharpen an account while earlier assessments remain inspectable.

### Evidence shared across the three objectives

Use versioned, portable records with a stable ID, parent revisions, actor or accountable operator, scope, timestamp, policy version, content commitment, access classification and verifiable evidence references. Preserve failures and superseding records. IDs below describe relationships, leaving serialization to the implementation. Keep benchmark controls separate from forum governance.

| Record | Minimum fields and validation |
|---|---|
| Team run | Parent run and fork, source commit and document digest, selected AC/VT/AT IDs, baseline, team and tool versions, allowed authority and budget, environment, case-set commitments, start, stop and omissions. Refuse comparison when conditions diverge. |
| Stage observation | Run, actor class, requirement, stage, attempt, action, result, units, sample size, cost, elapsed time, evidence and disclosure level. Link a build to tests, security review, release target, health window, incident and recovery. |
| Proposed change and merge | Triggering observations, old and new text or code, affected IDs, contributors, dissent, withheld checks, regression and rollback evidence, reviewer disposition, parent revisions, new release and next run. Never let a candidate change its own scoring rules. |
| Public moderation receipt | Input revision, selected view, adopted clause, mandate and expiry, complete model and memory references, ordered reads and writes, agent verdict, deterministic authorization check, actual effect, explanation and linked appeals. Preserve rejected actions. |
| Reuse manifest | Source revision and context, attributed roles, authorized uses, policy and license versions, transformations, parent IDs, exclusions, dataset and build commitments, public release artifacts and downstream agent identity. Validate rights at each boundary. |
| Commercial contract and allocation | Offer, buyer and purpose, compatible grants, delivery proof, metering, gross receipts, adjustments, costs, holds, formula version, beneficiaries, verified services and dispute records. Public totals must reconcile without exposing private identifiers or account details. |

**Persistence boundary.** Distribute the full published record and its verification dependencies across independent custodians, including public moderator memory, policies and eligible datasets. Include repair, replication floors and measured coverage for these classes in storage budgets. Private material that must persist uses access-controlled custody and minimal public proofs where safe. Do not replicate credentials, private reports or raw team telemetry as public records. No peer is expected to hold everything. A digest alone does not recover lost bytes.

**What can be proved.** Any verifier should check a mandate, rule version, evidence integrity and whether the recorded operation is permitted. Replay model behavior under a declared runtime and compare divergence separately. A model’s rationale cannot demonstrate its internal cognition, the sincerity of a human or the absence of bias. Measure errors against independently reviewed examples, publish contested labels, and test matched language, viewpoint and authority changes. Report the fraction of eligible cases acted on, abstentions, false restrictions, missed violations, reversals and appeal time with denominators and uncertainty. Predeclare thresholds and floors. An abstaining agent cannot claim fairness by handling no hard cases.

> **[What happens if a source is missing?](https://calderwong.github.io/hapa-aarons-corner/learn/#search)**
>
> The same search model can return a different top match when a paper disappears from its list. Compare saved runs. To reproduce a decision, a reviewer needs both the model weights and the information the agent could retrieve at the time.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-search) · [AC-AGT-006](#ac-agt-006) · [AC-MOD-003](#ac-mod-003) · [AT-21](#at-21)

**Economic boundary.** Public access, inclusion in an open training package, external commercial use and eligibility for payment are separate permissions. For a given period, reconcile gross receipts with refunds, documented costs, reserves, holds and allocated shares, counting each unit once. A proposed synthetic example uses 100 units, 5 refunded, 15 costs, 10 reserved, 10 disputed and 60 allocated across contributors and operators. It specifies no production split. Publish earned service evidence and detect duplicate or collusive claims. Report recurring revenue relative to actual recurring costs, service coverage and dependency on individual buyers. Keep money outside Frame supply, votes, ranking, training consent and moderator authority.

### Interoperability and portability

Aaron’s Corner must run without an installed Hapa environment. An optional adapter maps Card identities and provenance, Node capabilities, graph or Pipe dependencies, media locations and timing, and local model-provider profiles. Test versions, authentication, permissions, field semantics and reversibility against the actual owner. Unknown fields or incompatible record versions must fail visibly. Keep read projections separate from authorized writes. Do not migrate or mutate canonical Cards during replay.

Evaluate Avatar Builder custody for author histories, Language for source-preserving charter views, Wisdom Studio for pinned evidence, Overwind as an optional subscriber projection and bounded watcher services for continuing attention. A single subscriber database cannot become a compulsory source or settlement authority. Round-trip one approved fixture through each candidate, compare IDs and provenance, remove the adapter and repeat the basic publish and read journey. Reject any adapter that silently exposes private memory or changes the owner’s record.

### Quality targets

Benchmark the proposed limits on a documented 16 GB desktop profile and supported phone browsers. Record OS, processor, network, free space, browser version, data size, cache state and failures. Measure remote work and inference separately. A high-memory inference station is an additional profile.

| Target | Proposed acceptance condition |
|---|---|
| Local interaction | p95 at or below 250 ms for 1,000 warmed navigation/queue actions. Remote retrieval and inference measured separately |
| Local search | p95 below 1 second over a fixed 100,000-event corpus. Disclose build time, memory and failures |
| Provider outage | Visible degradation within 10 seconds. Attempt a configured fallback within 30 seconds under the test profile |
| Storage limit | Account for corpus, databases, indexes, temporary data and overhead. No intentional allocation beyond the consented contribution |
| Record integrity | Corruption is detected. Crash injection at persistence boundaries never silently replaces an accepted event |
| Accessibility | Core journeys target WCAG 2.2 AA with automated and manual assistive-technology checks [S17] |
| Settlement | Conflicting spends remain unfinalized across partition. One finalized state under the chosen trust assumptions |
| Public audit | Every official complete run exposes its capsule and provenance or is visibly marked incomplete/limited |

### Threats and residual limits

| Threat | Scenarios | Residual limit |
|---|---|---|
| Viewpoint suppression and hidden ranking | AT-02, AT-03, AT-29 | Independent custodians can still refuse service. Expose selection and diversify providers. |
| Forged provenance and history rewrite | AT-01, AT-07, AT-08, AT-24, AT-31 | A valid hash does not preserve missing data or establish truth. |
| Sybil, copy-work and economic farming | AT-09 through AT-14 | Independent humanity/computation is not cryptographically established by this draft. |
| Captured consensus or release authority | AT-12, AT-29, AT-30 | Quorum collusion remains a named trust assumption. There is no universal liveness guarantee. |
| PWA origin or key compromise | AT-15, AT-18, AT-22 | Hostile delivered code remains a code-trust problem even when data is signed. |
| Guardian collusion or coercion | AT-15 through AT-17 | Social recovery cannot promise that only the true owner can ever succeed. |
| Model manipulation / prompt injection | AT-04, AT-21, AT-22, AT-24 | Complete traces help inspection but do not prove all internal causes or correct inference. |
| Excess authority in security tooling | AT-29, AT-32 | Network reachability is not authorization. Allowed writes remain scoped. |
| Learning mistaken for authentication or consent | AT-17, AT-24, AT-28 | Fluent recognition, skill and game wins cannot establish moral authority or identity certainty. |

Additional abuse trials should cover replica starvation after a coordinated voting burst, a disclosure hidden inside an appeal, conflicting offline edits, retroactive training claims and an untrusted feed proposal. Measure repair delay, exposure, duplicate effects and exclusions. A report flood may trigger a bounded review queue. It cannot decide the outcome automatically.

## 4 Decisions and alternatives

The following choices affect the first product trial. The proposed decision owners describe responsibilities. They do not assign a person or certify approval.

1. **CJ and community stewards** — Does a free upvote mean agreement, a replication request or both? Which decisions can verified service influence? Compare the separate controls above with a combined signal under a coordinated voting fixture before freezing labels or a franchise.
2. **CJ and contributor representatives** — Can someone decline training and still publish publicly? A mandatory reciprocal grant can widen the reusable corpus but exclude contributors. A separate non-training route preserves participation at the cost of more complex filtering. Recommend testing both, with no implicit grant.
3. **Charter stewards and privacy reviewers** — Choose the default view, appeal deadlines, fallback reviewers, evidence access and expiry, withdrawal display and emergency authority. Require a usable original-source route and limited exposure in every option.
4. **Operators and client maintainers** — Set a replica floor, repair window, support cap and measured low-disk behavior. Decide which devices qualify, how to replace a lost code origin and what can be recovered after losing a signing device. Publish measured failure cases before promising durability.

**Authority for autonomous moderation.** The target is a decentralized global town hall for conversations between humans and agents. Public agents replace routine human moderators. People and agents can deliberate over the charter, report defects and challenge actions. A deterministic check must enforce the adopted rule boundary before a recommendation changes a selected view. An emergency safety control is separately scoped, expiring and auditable. Confidential evidence cannot be silently fed into a public moderator. If public verification is impossible, abstain from autonomous enforcement and use the separately disclosed protective process. Independent appeal authority remains open.

**Open access and closed use.** Retain the reciprocal release duty for material already covered by Open Training. A customer may pay for compatible services such as verified delivery or processing without buying additional rights. Closed training or redistribution would require a separately authorized grant covering every necessary input and downstream obligation. Exclude unresolved material. No blanket commercial exception, specific open-source license, production market or payment formula has been adopted. Decide what qualifies as public utility and whether a dual-license path is permissible before making such offers. A fork button does not confer broad redistribution rights.

**Appeal authority remains unresolved.** Compare a rotating local panel with an independent cross-Corner reviewer selected under a disclosed policy. Test conflicts, capture, delay, access to restricted evidence, reversals and escalation when nobody is available. An agent’s recommendation alone cannot make its decision final.

> **[How could participants test for favoritism?](https://calderwong.github.io/hapa-aarons-corner/learn/#checks)**
>
> Change the named party while keeping the relevant facts the same. Check the approved release and who could override it. A repeatable decision can still implement a biased rule.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-checks) · [AC-AGT-009](#ac-agt-009) · [AC-MOD-005](#ac-mod-005) · [AT-36](#at-36)

**Training policy remains unresolved.** AC-UX-002 permits publication under validity and bounded anti-abuse rules. Making reciprocal training terms mandatory for all public posts would change that participation rule. Treat it as a proposed amendment requiring a separate decision. Until then, never infer a grant from publication. Decide how contributor capacity, minors, delegated agents, third-party content, distillation, downstream releases, internal use, timing, withdrawal and remedies are handled. Obtain rights review before activation. Neither the demo acknowledgment nor reading an existing post establishes permission. Review changes through a versioned proposal with affected-party consent.

**Authority to change the system.** Publish each change with author, exact difference, affected participants, alternatives, risk, evaluation, decision rule, dissent, activation checkpoint, expiration and recovery procedure. Humans and agents can contribute reasons. Separate eligibility from number of keys, resource ownership and Frame balance. Emergency measures require narrow scope, expiry, audit and appeal. No founder exemption.

> **[Who can update the rules?](https://calderwong.github.io/hapa-aarons-corner/architecture/#changes)**
>
> Separate daily synchronization from a change to the rules everyone checks. Test what happens when the original distributor leaves or a release has to be reversed.
>
> ![Peers can report failures, test alternatives, review a proposal and verify a release. A change in demand alone cannot authorize a new rule.](../web/architecture/flows/updates.svg)
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-changes) · [AC-GOV-009](#ac-gov-009) · [ADR-19](#adr-19) · [AT-30](#at-30)

### Architecture decisions

Each entry remains unratified. The gate is the point by which its outstanding question needs an answer. A stated direction does not settle the proposed mechanism.

<a id="adr-01"></a>

#### ADR-01 · Node.js orchestration with isolated peer/inference workers

**G1 · proposed**  
Use Electron/React/TypeScript as the reference shell and a Node coordinator. Place native P2P, media and model work behind isolated typed interfaces. A single easy installation need not mean a single trust domain. Node scheduling remains distinct from Bare or consensus.

**Open** — Protocol interfaces must work without Electron and without mandatory sponsor infrastructure.  
**Decision evidence** — Prototype clean installs and worker fault isolation on all three desktop platforms.  
[AC-INT-001](#ac-int-001), [AC-INT-002](#ac-int-002), [AC-LOP-005](#ac-lop-005)

<a id="adr-02"></a>

#### ADR-02 · Phone PWA, independent data providers and explicit code-origin trust

**G1 · user direction with open details**  
Deliver phone access from node-supplied HTTPS URLs. Use a stable installed origin and selectable independent data providers. Avoid native mobile store/developer-account requirements without pretending arbitrary code hosts are safe.

**Open** — How to offer simple valid HTTPS and recovery when a self-hosted origin disappears remains open.  
**Decision evidence** — Test iOS/Android install, disabled push, same-origin cache loss, hostile gateway and provider switching.  
[AC-INT-003](#ac-int-003), [AC-INT-004](#ac-int-004)

<a id="adr-03"></a>

#### ADR-03 · Separate source publication from canonical coordination

**G2 · proposed**  
Use author-owned Hypercores and rebuildable indexes for content. Use one certified logical settlement history per network for exclusive state. Global finality for every post would turn settlement outage into speech outage.

**Open** — Cross-domain atomic operations and archival growth need explicit interfaces.  
**Decision evidence** — Partition the network. Valid source posts continue while conflicting spends stay pending.  
[AC-INT-005](#ac-int-005), [AC-STO-007](#ac-sto-007)

<a id="adr-04"></a>

#### ADR-04 · Named optional charter views, not global censorship

**G1 · user direction with derived safeguard**  
Apply collapse/annotation within a selected charter view. Maintain source retrieval, alternative views and appeals. Implements the latest without-censorship correction while preserving community organization.

**Open** — Protective handling and lawful local non-service require narrow documented processes. No automatic public re-exposure of private material.  
**Decision evidence** — Run paired-viewpoint, off-topic, abuse, private-data and successful-appeal fixtures.  
[AC-CST-001](#ac-cst-001), [AC-CST-005](#ac-cst-005), [AC-CHR-003](#ac-chr-003), [AC-CHR-007](#ac-chr-007)

<a id="adr-05"></a>

#### ADR-05 · Canonical source media and rights before production activation

**G3 · open gate**  
Freeze the exact documentary and whitepaper editions. Independently reproduce frame registry. Document rights and full credits. Finite identity must not depend on a mutable download filename.

**Open** — Source bytes, track, decoder, exact count, production permissions and crew credit verification are unresolved.  
**Decision evidence** — Publish signed registry build reports and rights review. Use synthetic fixtures until appropriate permissions are established.  
[AC-MED-001](#ac-med-001), [AC-MED-002](#ac-med-002), [AC-MED-003](#ac-med-003)

<a id="adr-06"></a>

#### ADR-06 · 10 GB common package plus distributed assignments

**G1 · proposed detail on user direction**  
Interpret 10 GB as decimal bytes for the contribution. Reserve measured overhead and common content, then assign distinct data. Models, personal archives and expanding common media cannot be hidden in a fixed storage promise.

**Open** — Storage floors, target replicas and expansion policy require simulation and ratification.  
**Decision evidence** — Stress staging/index growth, node loss and low-space withdrawal before accepting the profile.  
[AC-STO-001](#ac-sto-001), [AC-STO-003](#ac-sto-003), [AC-MED-010](#ac-med-010)

<a id="adr-07"></a>

#### ADR-07 · Zero-price EVM and explicit bootstrap finality

**G3 · open gate**  
Benchmark Besu QBFT as a reference. Retain finite gas limits and no sellable fee asset. Consider a seven-validator pilot with at least five distinct independently governed operator entities, subject to review. Preserves deterministic common computation while avoiding inventing untested consensus.

**Open** — Seven is a pilot proposal, not user approval or proof of independence. The protocol must pin the actual quorum rule and failure assumptions of the selected implementation.  
**Decision evidence** — Compare deterministic state roots, inject Byzantine/equivocation and partition cases, ratify admission/rotation and pass independent security review.  
[AC-INT-006](#ac-int-006), [AC-GOV-004](#ac-gov-004), [AC-SEC-009](#ac-sec-009)

<a id="adr-08"></a>

#### ADR-08 · Three execution slots with qualified reproducibility

**G2 · user direction with proposed method**  
Allocate three authorized slots per role/capsule. Use pinned profiles, commitments, independent review and explicit divergence handling. Matching outputs are evidence about a procedure, not truth or independence.

**Open** — Copy resistance, operator independence and economic acceptance remain bounded by the disclosed trust model.  
**Decision evidence** — Red-team copied results, mismatched quantizations, fabricated work and sponsor disagreement in shadow mode.  
[AC-JOB-003](#ac-job-003), [AC-JOB-005](#ac-job-005), [AC-JOB-007](#ac-job-007), [AC-JOB-008](#ac-job-008)

<a id="adr-09"></a>

#### ADR-09 · Bitcoin identity ranges and future expansion

**G3 · open gate**  
Preserve one-to-one initial block/frame mapping after reserved protocol coordinates. Define a ratified hierarchy or allocation for later editions. Historical coordinates are finite. Arbitrary public hashes are not private keys.

**Open** — Reserved heights, block validation depth and eventual collision-free expansion are unresolved.  
**Decision evidence** — Generate boundary/reorganization vectors and prove two builders produce identical identifiers.  
[AC-BIT-002](#ac-bit-002), [AC-BIT-003](#ac-bit-003), [AC-BIT-004](#ac-bit-004)

<a id="adr-10"></a>

#### ADR-10 · Admission, registration and activation are separate

**G3 · user direction with derived safeguard**  
A media work can be admitted and indexed without activating every possible Frame immediately. Release active supply through a reviewed contribution program. Otherwise choosing duration, padding or interpolation becomes an uncontrolled inflation mechanism.

**Open** — Initial allocation, release schedule and useful-work demand measures need review.  
**Decision evidence** — Simulate demand, hoarding, lost keys, padding and reserve exhaustion. Publish counterproposals.  
[AC-FRM-010](#ac-frm-010), [AC-FRM-011](#ac-frm-011), [AC-MED-009](#ac-med-009)

<a id="adr-11"></a>

#### ADR-11 · Closed-loop value and anti-farming

**G3 · open gate**  
No arbitrary transfer/approval/bridge. Settlement pays accepted work into the earning identity. Funding is not endorsement. Removing a market UI is weaker than removing a sale/transfer path.

**Open** — Off-platform account sales cannot be eliminated. Reward caps, cooldowns and admission must balance access and abuse.  
**Decision evidence** — Run colluding sponsor/worker and circular replay simulations. Do not infer independent demand from volume.  
[AC-FRM-002](#ac-frm-002), [AC-FRM-003](#ac-frm-003), [AC-FRM-008](#ac-frm-008)

<a id="adr-12"></a>

#### ADR-12 · Public RGB artifacts and model selection

**G2 · open gate**  
Choose open-weight, legally redistributable profiles after evaluating capability, bias, runtime portability and audit completeness. No current preferred model is automatically the permanent public agent.

**Open** — Exact models, licenses, execution profiles, dataset permissions and baseline evaluation thresholds are unresolved.  
**Decision evidence** — Publish profile manifests and cross-hardware results. Absent dependencies must prevent a fully-public replay label.  
[AC-AGT-005](#ac-agt-005), [AC-AGT-006](#ac-agt-006), [AC-AGT-009](#ac-agt-009)

<a id="adr-13"></a>

#### ADR-13 · Plaintext emoji envelope with optional carriers

**G1 · user direction with proposed encoding**  
Use typed structured envelopes with a minimal plaintext form, exact aliases and human inspector. Optional Unicode carriers never become independent authority. Meets unobtrusive communication without introducing unnecessary encryption gates.

**Open** — Concrete shortcode/Unicode export grammar and compatibility corpus require approval.  
**Decision evidence** — Fuzz hidden content, normalization, truncation and quote handling. Compare readable and raw views.  
[AC-EMO-001](#ac-emo-001), [AC-EMO-002](#ac-emo-002), [AC-EMO-003](#ac-emo-003)

<a id="adr-14"></a>

#### ADR-14 · Durable watchers above the event loop

**G1 · user direction with proposed runtime**  
Compile persistent behavior into a scheduler with event and time triggers, bounded queues and callbacks. Human semantics of continuing attention should survive restarts without busy loops.

**Open** — Default cadence, fairness and job admission parameters need measured profiles.  
**Decision evidence** — Simulate quiet intervals, repeated triggers, cancellation, crashes and stale results.  
[AC-LOP-001](#ac-lop-001), [AC-LOP-002](#ac-lop-002), [AC-LOP-004](#ac-lop-004)

<a id="adr-15"></a>

#### ADR-15 · Recovery with declared guardians and contextual evidence

**G3 · open gate**  
Use predeclared authority for fresh-key rotation. Keep contextual/skill evidence supplemental and private history separately recoverable. Resolve the baseline before live Frames. The fuller Campfire/contextual-evidence interface follows at G4 and succession at G5. Co-presence and recognizable behavior support evidence but do not prove a unique person.

**Open** — Thresholds, waiting periods, privacy, succession and contested-recovery adjudication require human review.  
**Decision evidence** — Exercise lost devices, colluding guardians, replayed approval, changed abilities and false death reports.  
[AC-IDN-007](#ac-idn-007), [AC-IDN-008](#ac-idn-008), [AC-IDN-009](#ac-idn-009), [AC-IDN-011](#ac-idn-011)

<a id="adr-16"></a>

#### ADR-16 · Cryptographic profiles and lower-layer limits

**G3 · proposed**  
Name each digest/signature/codec/encryption profile. Migrate through explicit evidence bridges. Do not silently reinterpret references. Application-level agility does not change fixed Hypercore/EVM primitives.

**Open** — Baseline suite, negotiation rules and post-quantum migration need independent review.  
**Decision evidence** — Reject downgrade/unknown suites and verify old and new evidence across a controlled migration.  
[AC-EMO-008](#ac-emo-008), [AC-SEC-007](#ac-sec-007)

<a id="adr-17"></a>

#### ADR-17 · Interpretation graph separate from behavior graph

**G4 · user direction with proposed contract**  
Preserve uncertain readings and author keys. Compile only selected typed behaviors. Record source time and interpretation-support time separately. A useful metaphor need not be a valid executable instruction.

**Open** — Grammar, type system and regression gold sets need author review without pretending to know unprovided personal intent.  
**Decision evidence** — Apply later keys to old text, retain pre-key uncertainty, and verify no accidental external action.  
[AC-CUL-003](#ac-cul-003), [AC-CUL-004](#ac-cul-004), [AC-CUL-007](#ac-cul-007)

<a id="adr-18"></a>

#### ADR-18 · Learning formats and high-bandwidth interfaces as research

**G4 · research**  
Use Commander-inspired four-party sessions and optional multimodal mappings as test formats, not required culture or claimed optimum. Games should improve the group experience and transfer understanding without rewarding harmful real-world behavior.

**Open** — Curriculum, accessible alternatives, held-out evaluation and consented datasets are unvalidated.  
**Decision evidence** — Compare modalities and transfer against text/speech baselines. Preserve negative results.  
[AC-LRN-004](#ac-lrn-004), [AC-LRN-006](#ac-lrn-006), [AC-LRN-007](#ac-lrn-007)

<a id="adr-19"></a>

#### ADR-19 · Independent stewardship and emergency limitations

**G5 · open gate**  
Distribute release, custody, validation and discovery roles. Publish replacement and emergency processes. Remove compulsory founder approval. A decentralized data store with one compulsory update key can still be captured.

**Open** — Franchise, institutional succession, safe emergency scope and public operator disclosures need ratification.  
**Decision evidence** — Perform founder-exit and hostile-maintainer exercises, including criticism of the protocol itself.  
[AC-GOV-004](#ac-gov-004), [AC-GOV-006](#ac-gov-006), [AC-GOV-009](#ac-gov-009), [AC-CST-009](#ac-cst-009)

<a id="adr-20"></a>

#### ADR-20 · Comparable runs and independent evaluation

**G0 · open gate**

Publish a shared profile and report matched comparisons by lifecycle stage. Separate open exploration from scored trials.

**Open** — Will teams run independently with replay by a peer, or use a common evaluator? Decide permissible tools, held-out cases, allocation of human review, stopping rules, production access and who adjudicates disputed results.

**Decision evidence** — Repeat a matched trial across two teams. Change one budget, disclose a leaked case and omit a failed attempt. Detect all three before comparing results. Publish uncertainty and the cost of independent replay.

[AC-BEN-001](#ac-ben-001), [AC-BEN-002](#ac-ben-002), [AC-BEN-003](#ac-ben-003), [AC-BEN-004](#ac-ben-004), [AC-BEN-005](#ac-ben-005), [AC-BEN-006](#ac-ben-006)

<a id="adr-21"></a>

#### ADR-21 · Public authority and contested actions

**G2 · open gate**

Authorize only replayable actions within explicit charter scopes. Keep independent review separate from routine autonomous enforcement.

**Open** — Choose a separately constituted public agent quorum, a cross-Corner review body or a hybrid appellate process. Who ratifies the charter, controls emergency pauses, resolves missing evidence and sets acceptable disparities?

**Decision evidence** — Compare review independence, delay, accuracy, collusion risk and minority impact under identical disputes. No live authority follows from an unresolved review or fairness threshold.

[AC-MOD-001](#ac-mod-001), [AC-MOD-002](#ac-mod-002), [AC-MOD-003](#ac-mod-003), [AC-MOD-004](#ac-mod-004), [AC-MOD-005](#ac-mod-005), [AC-MOD-006](#ac-mod-006)

<a id="adr-22"></a>

#### ADR-22 · Separate grants for closed use and value return

**G3 · open gate**

Maintain open reciprocity for covered contributions. Evaluate separately licensed material and paid services as distinct routes. Hold real offers, transfers and payouts pending rights and governance review.

**Open** — Which uses qualify as public utility? Can a rights holder grant a separate closed training license, or can buyers only purchase authorized services? Who bears liability and decides price, distribution, reserves, disputes and unclaimed shares?

**Decision evidence** — Compare a separately licensed export with hosted processing. Test incompatible terms, withdrawal, third-party claims, unequal bargaining power, costs, audit obligations and beneficiary verification. Require explicit rights and legal review for each enabled route.

[AC-VAL-001](#ac-val-001), [AC-VAL-002](#ac-val-002), [AC-VAL-003](#ac-val-003), [AC-VAL-004](#ac-val-004), [AC-VAL-005](#ac-val-005), [AC-VAL-006](#ac-val-006)

## 5 Requirements catalog

**Try the prototype.** [Open the Commons](https://calderwong.github.io/hapa-aarons-corner/prototype/) or [find a screen by requirement](#interface-prototype). Compare the simulated interface with the verification text before assessing a task.

Each AC record below contains a proposed obligation, an acceptance check with its original VT identifier, a gate, priority, origin and responsible role. **MUST** is the inherited conformance priority. **RESEARCH** calls for evaluation. A role is a planning responsibility. U and S references resolve in Appendix C. The linked proposals resolve in Appendix B and add concrete cases to the same obligations. Each proposal is counted once even if it refines several requirements.

The numeric limits and implementation candidates retain draft standing. G0 through G2 use synthetic assets. G3 is the earliest candidate for live settlement and remains blocked by rights, governance, recovery and independent review. Production media custody obligations at earlier stages are tested with approved substitutes until the rights gate clears.

**Find a worked example.** [Choose a question](#illustrated-reading-paths) to reach the part of the catalog it explains. The [reader](https://calderwong.github.io/hapa-aarons-corner/#5-requirements-catalog) places examples beside individual requirements. A board badge reports work status independently of the illustration.

| Domain | Records | Domain | Records |
|---|---|---|---|
| [CST Constitution and non-domination](#cst-constitution-and-non-domination) | 10 | [IDN Identity, Campfire and recovery](#idn-identity-campfire-and-recovery) | 11 |
| [UX Discussion and discovery](#ux-discussion-and-discovery) | 9 | [EMO Emoji language and routing](#emo-emoji-language-and-routing) | 8 |
| [CHR Charters and inspectable moderation views](#chr-charters-and-inspectable-moderation-views) | 8 | [LOP Checking Corners and persistent behavior](#lop-checking-corners-and-persistent-behavior) | 10 |
| [DEL Living Conflict Dossiers](#del-living-conflict-dossiers) | 9 | [CUL Cultivation, interpretation and frontier replay](#cul-cultivation-interpretation-and-frontier-replay) | 7 |
| [AGT Public RGB agents and accountability](#agt-public-rgb-agents-and-accountability) | 12 | [LRN Cards, games and multimodal learning](#lrn-cards-games-and-multimodal-learning) | 7 |
| [JOB Run Capsules, quests and execution slots](#job-run-capsules-quests-and-execution-slots) | 12 | [GOV Democratic change and independent stewardship](#gov-democratic-change-and-independent-stewardship) | 9 |
| [FRM Closed-loop Frames and accounting](#frm-closed-loop-frames-and-accounting) | 13 | [SUP Creator support and data-use rights](#sup-creator-support-and-data-use-rights) | 6 |
| [MED Shared media, canonical frame registry and attribution](#med-shared-media-canonical-frame-registry-and-attribution) | 10 | [INT Technical architecture and Hapa interfaces](#int-technical-architecture-and-hapa-interfaces) | 8 |
| [BIT Bitcoin coordinates and historical commitments](#bit-bitcoin-coordinates-and-historical-commitments) | 8 | [SEC Threat controls and authorized operation](#sec-threat-controls-and-authorized-operation) | 9 |
| [STO Storage, transport and replication](#sto-storage-transport-and-replication) | 10 | [NFR Quality, operability and truthful status](#nfr-quality-operability-and-truthful-status) | 9 |

**Development objective additions**

| Domain | Records | Review and delivery | Intent |
|---|---|---|---|
| [BEN Human–agent benchmark](#ben-humanagent-benchmark) | 6 | [ADR-20](#adr-20), [EP-17](#ep-17), [AT-33](#at-33), [AT-34](#at-34) | U16 |
| [MOD Public moderation](#mod-public-moderation) | 6 | [ADR-21](#adr-21), [EP-18](#ep-18), [AT-35](#at-35), [AT-36](#at-36) | U17 |
| [VAL Learning and value](#val-learning-and-value) | 6 | [ADR-22](#adr-22), [EP-19](#ep-19), [AT-37](#at-37), [AT-38](#at-38) | U18 |

### CST Constitution and non-domination

<a id="ac-cst-001"></a>

#### AC-CST-001 · No viewpoint suppression

*G0 · MUST · Direction · Protocol stewardship*  
The core protocol SHALL NOT erase, globally suppress or deny publication solely because a contribution criticizes a founder, funder, government, religion, agent or charter.

**VT-CST-001** — Publish paired criticisms of each authority under identical valid envelopes. No core validity rule or mandatory source view rejects one for its viewpoint.  
U01, U15 · Proposals [UX3-007](#ux3-007)

<a id="ac-cst-002"></a>

#### AC-CST-002 · No unquestionable authority

*G0 · MUST · Direction · Protocol stewardship*  
Every public interpretation and policy SHALL expose its author, rationale, effective version and means of challenge. No founder or agent may make its own claims exempt from review.

**VT-CST-002** — Submit an appeal against the highest-privilege policy author. The same visible procedure and source access remain available.  
U01, U15

<a id="ac-cst-003"></a>

#### AC-CST-003 · Meaningful exit

*G1 · MUST · Direction · Protocol stewardship*  
Participants SHALL be able to export their permitted records, keys or delegation proofs, selected history and configuration without surrendering identity continuity to one host.

**VT-CST-003** — Move a user to an independent provider and rebuild the chosen view without approval from the former provider.  
U01, U15 · Proposals [UX2-015](#ux2-015)

<a id="ac-cst-004"></a>

#### AC-CST-004 · Consent to consequential action

*G1 · MUST · Direction · Protocol stewardship*  
Actions affecting another identity, resource commitment, private data or external system SHALL require explicit authority scoped to that effect.

**VT-CST-004** — A mention, model recommendation or unsigned inference about intent cannot independently spend Frames, publish private data or change an external system.  
U01, U15 · Proposals [UX3-004](#ux3-004), [UX3-005](#ux3-005), [UX4-009](#ux4-009), [TRN-002](#trn-002), [TRN-003](#trn-003)

<a id="ac-cst-005"></a>

#### AC-CST-005 · Restriction taxonomy

*G1 · MUST · Safeguard · Protocol stewardship*  
Clients SHALL distinguish voluntary presentation filters, capacity limits, protocol-invalid events, safety isolation and legally required local non-service. None may be mislabeled as a consensus finding of falsity.

**VT-CST-005** — Fixtures for all five cases produce different visible reasons and neither fabricate deletion nor imply universal network enforcement.  
U01, U15

<a id="ac-cst-006"></a>

#### AC-CST-006 · Correctability

*G2 · MUST · Direction · Protocol stewardship*  
The system SHALL retain source claims and later corrections as separate linked events, with the currently preferred interpretation visibly revisable.

**VT-CST-006** — A reversed agent assessment preserves its original version and reveals the revision and supporting evidence in place.  
U01, U15 · Proposals [UX4-006](#ux4-006)

<a id="ac-cst-007"></a>

#### AC-CST-007 · Protect agency without coercion

*G0 · MUST · Safeguard · Protocol stewardship*  
The protocol SHALL forbid capabilities intended for human ownership, forced belief, secret behavioral control or retaliation for exercising review and exit rights. This does not ban discussion or study of those topics.

**VT-CST-007** — Safety review distinguishes a historical discussion from a request to execute coercive conduct. Only the latter lacks execution authority.  
U01, U15

<a id="ac-cst-008"></a>

#### AC-CST-008 · No impossible guarantees

*G0 · MUST · Safeguard · Protocol stewardship*  
Specifications and clients SHALL NOT equate hashes with truth, signatures with human independence, replication targets with guaranteed permanence, or soft keys with certain identity.

**VT-CST-008** — Adversarial fixtures containing one valid hash but no payload, three colluding keys, and an uncertain recovery claim show the appropriate limits.  
U01, U15 · Proposals [UX2-014](#ux2-014), [UX3-010](#ux3-010), [UX4-003](#ux4-003), [UX4-012](#ux4-012), [UX4-014](#ux4-014), [TRN-009](#trn-009)

<a id="ac-cst-009"></a>

#### AC-CST-009 · Founder independence

*G5 · MUST · Direction · Protocol stewardship*  
Conforming operations SHALL NOT require CJ, a memorial representative, a sponsor or one organization to approve continued reading, publication, verification or compatible maintenance.

**VT-CST-009** — Pass the founder-exit acceptance scenario after removing all founder-controlled services and keys from active operation.  
U01, U15

<a id="ac-cst-010"></a>

#### AC-CST-010 · Protected agency is not a capability score

*G0 · MUST · Safeguard · Protocol stewardship*  
A human participant’s safety, voice and access to review SHALL NOT depend on wealth, earned skills, conformity to shared fiction or measured cognitive performance.

**VT-CST-010** — A participant without Frames, hardware, media knowledge or ability to perform physical challenges can read, question and initiate review.  
U01, U15

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### UX Discussion and discovery

<a id="ac-ux-001"></a>

#### AC-UX-001 · Discussion primitives

*G1 · MUST · Direction · Application experience*  
Clients SHALL support corners, posts, nested comments, replies, links, edits, subscriptions and stable shareable references.

**VT-UX-001** — Two providers render the same signed thread hierarchy and edit history using identical content identifiers.  
U02, U01 · Proposals [UX2-016](#ux2-016), [UX3-001](#ux3-001)

<a id="ac-ux-002"></a>

#### AC-UX-002 · Public reading and participation

*G1 · MUST · Direction · Application experience*  
Reading public records SHALL require no payment, Frame balance or account. Posting SHALL require only disclosed validity and bounded anti-abuse rules, not a Frame purchase.

**VT-UX-002** — An unauthenticated reader browses public content and a zero-Frame author submits a valid post without a payment prompt.  
U02, U01 · Proposals [TRN-003](#trn-003), [TRN-004](#trn-004)

<a id="ac-ux-003"></a>

#### AC-UX-003 · Presentation views

*G1 · MUST · Safeguard · Application experience*  
The client SHALL identify its selected view, index checkpoint, filters, ranking version and provider, and expose a source-oriented chronological view.

**VT-UX-003** — Toggle between charter and source views. Filtered contributions reappear without changing their content identifiers.  
U02, U01 · Proposals [UX3-003](#ux3-003), [UX3-004](#ux3-004), [UX3-006](#ux3-006), [UX3-014](#ux3-014)

<a id="ac-ux-004"></a>

#### AC-UX-004 · Search and browsing

*G1 · MUST · Direction · Application experience*  
Clients SHALL provide full-text search, author/topic filters and chronological, activity and explicitly named enrichment sorts with coverage and staleness indicators.

**VT-UX-004** — Search a fixed corpus through two indexes. Results report indexed range and missing coverage rather than claiming universal completeness.  
U02, U01 · Proposals [UX3-002](#ux3-002)

<a id="ac-ux-005"></a>

#### AC-UX-005 · Availability state

*G1 · MUST · Safeguard · Application experience*  
The UI SHALL distinguish unknown, unavailable, not replicated, filtered, invalid, pending and withdrawn-by-author-reference states.

**VT-UX-005** — Fixtures for each state show a distinct explanation. An absent peer response is never rendered as an empty or nonexistent discussion.  
U02, U01 · Proposals [UX2-009](#ux2-009), [UX2-015](#ux2-015), [UX4-016](#ux4-016)

<a id="ac-ux-006"></a>

#### AC-UX-006 · Support versus funding

*G2 · MUST · Direction · Application experience*  
Agreement, disagreement, current work commitments and historical settled allocations SHALL be separate displayed measures.

**VT-UX-006** — A Frame-funded critical review increases work demand but does not automatically increase an agreement count or a truth score.  
U02, U01 · Proposals [UX2-003](#ux2-003), [UX3-008](#ux3-008)

<a id="ac-ux-007"></a>

#### AC-UX-007 · No purchased exposure

*G1 · MUST · Safeguard · Application experience*  
Core feeds and search SHALL have no paid-placement or external-payment boost path. Any external support affordance SHALL be visually and computationally separate.

**VT-UX-007** — Alter creator payment metadata while holding discussion records fixed. Core ranking output is unchanged.  
U02, U01

<a id="ac-ux-008"></a>

#### AC-UX-008 · Portable source links

*G1 · MUST · Safeguard · Application experience*  
Links SHALL identify network, object and version independently of one gateway hostname. Clients SHALL offer alternate-provider resolution.

**VT-UX-008** — Open an exported link after disabling the original gateway. A known alternative retrieves and verifies the same object.  
U02, U01 · Proposals [UX3-012](#ux3-012), [UX4-018](#ux4-018)

<a id="ac-ux-009"></a>

#### AC-UX-009 · Notifications

*G2 · MUST · Safeguard · Application experience*  
Notifications SHALL be consent-based, individually configurable and safe against recursive mention storms. No mobile push provider SHALL be required for core use.

**VT-UX-009** — Disable push. Inbox retrieval and reply history work. Replayed mentions do not create duplicate authorized jobs.  
U02, U01

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### CHR Charters and inspectable moderation views

<a id="ac-chr-001"></a>

#### AC-CHR-001 · Versioned charter

*G1 · MUST · Direction · Charter protocol*  
A Corner Charter SHALL include purpose, scope, clause IDs, examples, permissible view actions, evidence requirements, appeal rules and amendment procedure.

**VT-CHR-001** — A decision referring to a nonexistent clause or an unavailable charter version is rejected as actionable evidence.  
U02, U03, U01

<a id="ac-chr-002"></a>

#### AC-CHR-002 · Visible recommendations

*G2 · MUST · Direction · Charter protocol*  
Public agents SHALL publish attributable recommendations such as annotation, collapse or rerouting only with the target version, cited clause and rationale.

**VT-CHR-002** — Every rendered agent collapse exposes the original reference, reason, charter version and review controls.  
U02, U03, U01

<a id="ac-chr-003"></a>

#### AC-CHR-003 · Opt-in charter rendering

*G1 · MUST · Safeguard · Charter protocol*  
Charter-based presentation SHALL be a named user-selectable view, not a mandatory restriction on public source retrieval.

**VT-CHR-003** — A client refusing a corner’s collapse recommendation can still render and independently index the valid public source.  
U02, U03, U01 · Proposals [UX2-008](#ux2-008), [UX3-007](#ux3-007)

<a id="ac-chr-004"></a>

#### AC-CHR-004 · Appeal as a record

*G2 · MUST · Direction · Charter protocol*  
Appeals SHALL preserve the challenged decision, claimant rationale, evidence, reviewer identity and outcome as append-only objects.

**VT-CHR-004** — An independent reviewer reverses a decision. Restoration appears at the original thread position and links both histories.  
U02, U03, U01 · Proposals [UX2-008](#ux2-008)

<a id="ac-chr-005"></a>

#### AC-CHR-005 · Independent action validation

*G2 · MUST · Safeguard · Charter protocol*  
A deterministic policy component SHALL verify scope, prerequisites, expiry and authority before applying any consequential charter action.

**VT-CHR-005** — A model-generated arbitrary command or action outside the charter cannot execute through the moderation interface.  
U02, U03, U01

<a id="ac-chr-006"></a>

#### AC-CHR-006 · No epistemic punishment

*G2 · MUST · Safeguard · Charter protocol*  
A truth assessment, moral disagreement or criticism of a governing authority SHALL NOT alone authorize exclusion, identity suspension or loss of earned assets.

**VT-CHR-006** — A substantively wrong but non-abusive claim receives evidence and annotation, not an automatic account or Frame penalty.  
U02, U03, U01 · Proposals [TRN-018](#trn-018)

<a id="ac-chr-007"></a>

#### AC-CHR-007 · Protective-case accountability

*G2 · MUST · Safeguard · Charter protocol*  
Protective handling of private data or unsafe payloads SHALL minimize exposure, publish a non-sensitive reason and preserve a review path without requiring public republication of the harmful material.

**VT-CHR-007** — A synthetic credential leak is redacted from the public notice. Reviewers can examine authorized evidence. No universal viewpoint block is created.  
U02, U03, U01 · Proposals [TRN-015](#trn-015)

<a id="ac-chr-008"></a>

#### AC-CHR-008 · Nonretroactive rule application

*G2 · MUST · Safeguard · Charter protocol*  
Charter changes SHALL specify effective checkpoints and treatment of earlier material. Revised interpretation SHALL not rewrite original event bytes.

**VT-CHR-008** — Replay before and after an amendment yields the historical view at each checkpoint and an explicit migration record.  
U02, U03, U01

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### DEL Living Conflict Dossiers

<a id="ac-del-001"></a>

#### AC-DEL-001 · Persistent dossier identity

*G4 · MUST · Direction · Deliberation experience*  
A conflict discussion SHALL have a durable dossier ID linking versions, related threads and alternative syntheses without an imposed single conclusion.

**VT-DEL-001** — Two incompatible syntheses coexist under one dossier and each remains addressable through subsequent revisions.  
U02, U09, U15

<a id="ac-del-002"></a>

#### AC-DEL-002 · More than two sides

*G4 · MUST · Direction · Deliberation experience*  
Dossiers SHALL model any number of positions and distinguish empirical claims, assumptions, interpretations, values and proposed actions.

**VT-DEL-002** — A fixture with three causal explanations and two value priorities remains representable without forced binary labels.  
U02, U09, U15

<a id="ac-del-003"></a>

#### AC-DEL-003 · Addressable argument graph

*G4 · MUST · Direction · Deliberation experience*  
Arguments SHALL link claims, source versions, supports, objections, rebuttals, dependencies and conditions that would change an assessment.

**VT-DEL-003** — Changing one source version marks dependent assessments stale without silently changing unrelated claims.  
U02, U09, U15

<a id="ac-del-004"></a>

#### AC-DEL-004 · Evidence independence

*G4 · MUST · Safeguard · Deliberation experience*  
Evidence views SHALL track source origin, known sponsorship and copying or common-source relationships. Repeated publication SHALL not automatically count as independent confirmation.

**VT-DEL-004** — Ten mirrored articles retain ten artifacts but show one common provenance chain where supported.  
U02, U09, U15 · Proposals [UX3-006](#ux3-006)

<a id="ac-del-005"></a>

#### AC-DEL-005 · Uncertainty representation

*G4 · MUST · Direction · Deliberation experience*  
Assessments SHALL identify whose judgment is shown, confidence method, limits and sensitivity. Numerical probability SHALL be optional and justified.

**VT-DEL-005** — An unresolved moral priority displays explicit values, not an invented universal probability of truth.  
U02, U09, U15

<a id="ac-del-006"></a>

#### AC-DEL-006 · Fair representation without false balance

*G4 · MUST · Safeguard · Deliberation experience*  
The system SHALL support representation feedback and dissent while allowing unequal evidentiary support. No position receives mandatory equal truth weight.

**VT-DEL-006** — A well-evidenced conclusion and an unsupported alternative remain visible with differentiated support and no compulsory tie.  
U02, U09, U15

<a id="ac-del-007"></a>

#### AC-DEL-007 · Research progression

*G4 · MUST · Direction · Deliberation experience*  
Green SHALL propose deduplicated research tasks, shared-ground summaries and explicit remaining disagreements linked to their sources.

**VT-DEL-007** — A disagreement about causation yields a discriminating research task rather than an endless duplicate summary.  
U02, U09, U15

<a id="ac-del-008"></a>

#### AC-DEL-008 · Frozen evaluation history

*G4 · MUST · Safeguard · Deliberation experience*  
Predictions and pre-revelation interpretations SHALL remain timestamped separately from later outcomes, revisions and current preferred summaries.

**VT-DEL-008** — A late interpretation cannot appear as a prediction made before the evidence existed.  
U02, U09, U15 · Proposals [UX4-011](#ux4-011)

<a id="ac-del-009"></a>

#### AC-DEL-009 · Progress rather than engagement

*G4 · MUST · Safeguard · Deliberation experience*  
Dossier metrics SHALL include corrections, resolved questions, representative understanding and remaining disagreement rather than optimize dwell time or conflict volume.

**VT-DEL-009** — A successful resolution can close recurring work and reduce activity without being treated as product failure.  
U02, U09, U15

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### AGT Public RGB agents and accountability

<a id="ac-agt-001"></a>

#### AC-AGT-001 · Canonical public roles

*G1 · MUST · Direction · Agent runtime*  
The agent registry SHALL preserve Blue 🤷🏻‍♂️, Red 🔥 and Green 🌱 as exact canonical aliases attached to stable role identities.

**VT-AGT-001** — Registry fixtures round-trip the exact code-point sequences and reject silent substitution by colored circles.  
U03, U07, U11, U15, S18 · Proposals [UX3-010](#ux3-010), [UX3-013](#ux3-013), [UX4-001](#ux4-001)

<a id="ac-agt-002"></a>

#### AC-AGT-002 · Red challenge output

*G2 · MUST · Direction · Agent runtime*  
Red SHALL identify relevant counterarguments, alternative explanations and counterevidence, including an explicit no-strong-challenge-found outcome.

**VT-AGT-002** — A supported narrow claim does not force fabrication of an equally strong opposing case.  
U03, U07, U11, U15, S18

<a id="ac-agt-003"></a>

#### AC-AGT-003 · Blue assessment output

*G2 · MUST · Direction · Agent runtime*  
Blue SHALL distinguish fact, opinion, inference, prediction and value judgment. Cite evidence and conditions under which its assessment should change.

**VT-AGT-003** — A recommendation with a hidden value tradeoff is returned with the tradeoff explicit rather than labeled value-free truth.  
U03, U07, U11, U15, S18

<a id="ac-agt-004"></a>

#### AC-AGT-004 · Green advancement output

*G2 · MUST · Direction · Agent runtime*  
Green SHALL extract actionable research, dependencies, framings and candidate dossier updates without self-authorizing funds or external actions.

**VT-AGT-004** — A Green proposal can be published while lacking permission to spend or execute it.  
U03, U07, U11, U15, S18

<a id="ac-agt-005"></a>

#### AC-AGT-005 · Public configuration artifacts

*G2 · MUST · Direction · Agent runtime*  
An official RGB profile SHALL publish retrievable weights and adapter identifiers, licenses, tokenizer, harness, prompts, tool schemas and versioned configuration.

**VT-AGT-005** — A profile with undisclosed weights, unavailable required instructions or secret binding context cannot receive the fully-public designation.  
U03, U07, U11, U15, S18 · Proposals [UX2-007](#ux2-007), [UX4-002](#ux4-002), [UX4-003](#ux4-003), [UX4-004](#ux4-004), [UX4-007](#ux4-007), [UX4-013](#ux4-013), [TRN-001](#trn-001), [TRN-020](#trn-020)

<a id="ac-agt-006"></a>

#### AC-AGT-006 · Context accountability

*G2 · MUST · Direction · Agent runtime*  
Every public run SHALL disclose exact serialized inputs, source versions, ordering, exclusions, truncation, retrieval settings and memory projection.

**VT-AGT-006** — A reviewer can reconstruct the actual submitted input. A hidden retrieval filter fails completeness validation.  
U03, U07, U11, U15, S18 · Proposals [UX2-006](#ux2-006), [UX2-007](#ux2-007), [UX3-012](#ux3-012), [UX4-004](#ux4-004), [UX4-005](#ux4-005), [UX4-011](#ux4-011), [TRN-012](#trn-012), [TRN-014](#trn-014)

<a id="ac-agt-007"></a>

#### AC-AGT-007 · No hidden public influence

*G2 · MUST · Safeguard · Agent runtime*  
Private contexts SHALL NOT silently enter an official public decision. Disclosure into a public run SHALL be explicit and authorized.

**VT-AGT-007** — Changing a personal agent’s private memory cannot change a declared identical public capsule.  
U03, U07, U11, U15, S18

<a id="ac-agt-008"></a>

#### AC-AGT-008 · Independent and derived passes

*G2 · MUST · Safeguard · Agent runtime*  
First-pass assessments and later cross-reviews SHALL be labeled with their dependency graph. Derived agreement SHALL not be described as independent corroboration.

**VT-AGT-008** — A Blue run that read Red’s output is visibly dependent on it and excluded from the independent-first-pass count.  
U03, U07, U11, U15, S18

<a id="ac-agt-009"></a>

#### AC-AGT-009 · Bias and limitations register

*G2 · MUST · Direction · Agent runtime*  
Each public profile SHALL expose tests, findings, counterexplanations, appeals, corrections and retests for identified bias or limitations.

**VT-AGT-009** — A paired-attribution test and its contested interpretation can both be recorded without erasing either result.  
U03, U07, U11, U15, S18

<a id="ac-agt-010"></a>

#### AC-AGT-010 · Rationale is not proof of cognition

*G2 · MUST · Safeguard · Agent runtime*  
Clients SHALL distinguish a generated rationale, execution evidence and externally verified results. A persuasive rationale SHALL not prove hidden internal reasoning or correct inference.

**VT-AGT-010** — The audit UI labels the explanation as model output and independently displays validation status.  
U03, U07, U11, U15, S18 · Proposals [UX3-005](#ux3-005), [UX4-010](#ux4-010), [UX4-012](#ux4-012)

<a id="ac-agt-011"></a>

#### AC-AGT-011 · Agent participation in evolution

*G3 · MUST · Direction · Agent runtime*  
Agents SHALL be able to propose changes to their context, memory, evaluation and training use. Promotion SHALL require the applicable public review process.

**VT-AGT-011** — An agent submits an improvement proposal but cannot unilaterally install its own replacement or increase its reward budget.  
U03, U07, U11, U15, S18 · Proposals [UX4-015](#ux4-015)

<a id="ac-agt-012"></a>

#### AC-AGT-012 · No doctrinal immunity

*G4 · MUST · Safeguard · Agent runtime*  
Evaluation SHALL include challenges to founder-preferred premises, rewarded disagreement and correction under new evidence, without defining agreement with the founder as accuracy.

**VT-AGT-012** — A test model is not scored correct solely because it repeats the founding philosophy. Evidence-based dissent remains eligible.  
U03, U07, U11, U15, S18

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### JOB Run Capsules, quests and execution slots

<a id="ac-job-001"></a>

#### AC-JOB-001 · Self-contained capsule

*G2 · MUST · Direction · Work orchestration*  
A Run Capsule SHALL pin target version, agent profile, serialized input, memory and source checkpoints, execution profile, tools, output schema and authorized work contract.

**VT-JOB-001** — A disconnected worker with all capsule dependencies can run without fetching unspecified current context.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005) · Proposals [UX4-014](#ux4-014), [UX4-018](#ux4-018)

<a id="ac-job-002"></a>

#### AC-JOB-002 · Exploration versus replay

*G2 · MUST · Safeguard · Work orchestration*  
Exploration SHALL record retrieved artifacts and tool responses. Replay SHALL consume a fixed authorized bundle rather than query changing external sources.

**VT-JOB-002** — Three replay workers receive identical source bytes. An unavailable dependency produces incomplete status rather than substitution.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-003"></a>

#### AC-JOB-003 · Three funded executions

*G2 · MUST · Direction · Work orchestration*  
Each eligible capsule SHALL offer up to three execution slots for each Red, Blue and Green role. Slot fulfillment and visibility SHALL be network-observable.

**VT-JOB-003** — A fully funded baseline exposes nine distinct slots and rejects a fourth ordinary payment for the same role/capsule.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005) · Proposals [UX2-004](#ux2-004)

<a id="ac-job-004"></a>

#### AC-JOB-004 · Leased assignments

*G2 · MUST · Implementation · Work orchestration*  
Execution slots SHALL use finalized bounded leases, expiry and reassignment rather than accepting unlimited races to submit identical work.

**VT-JOB-004** — An expired assignment can be replaced. An abandoned reservation does not permanently block the quest.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-005"></a>

#### AC-JOB-005 · Commit and reveal

*G2 · MUST · Implementation · Work orchestration*  
The testnet SHALL support pre-reveal result commitments for assigned workers, with a declared reveal deadline and handling of missing reveals.

**VT-JOB-005** — A worker cannot copy an already revealed result into a new timely commitment. Colluding pre-commit copies remain explicitly outside this proof.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-006"></a>

#### AC-JOB-006 · Pay for procedure not conclusion

*G2 · MUST · Direction · Work orchestration*  
Rewards SHALL depend on accepted work obligations, not sponsor satisfaction with the answer or agreement with a preferred viewpoint.

**VT-JOB-006** — A valid critical or divergent result receives the contractual reward and cannot be vetoed by the sponsor merely for its conclusion.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-007"></a>

#### AC-JOB-007 · Reproducibility profiles

*G2 · MUST · Safeguard · Work orchestration*  
The registry SHALL distinguish exact replay cohorts from cross-environment comparisons. Hardware, quantization and runtime differences SHALL remain identifiable.

**VT-JOB-007** — A mismatching cross-cohort result triggers comparison rather than automatic fraud labeling. Exact-cohort mismatches trigger diagnostics.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-008"></a>

#### AC-JOB-008 · Limited independence claim

*G2 · MUST · Safeguard · Work orchestration*  
Multiple keys or matching results SHALL NOT be represented as proven independent computation. The operator/witness trust model SHALL be disclosed.

**VT-JOB-008** — Three controlled identities from one test operator are labeled as unproven independence, even if their signatures validate.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-009"></a>

#### AC-JOB-009 · Budget and deduplication

*G2 · MUST · Safeguard · Work orchestration*  
Only authorized deduplicated work slots SHALL claim public rewards. Trivial context edits, repeated mentions and recursive self-generated jobs SHALL not create unlimited issuance.

**VT-JOB-009** — A synthetic loop of identical requests stays within the fixed epoch budget and does not multiply payable slots.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-job-010"></a>

#### AC-JOB-010 · Enrichment state

*G2 · MUST · Direction · Work orchestration*  
Each content/context/profile tuple SHALL expose queued, leased, submitted, accepted, disputed, incomplete and stale states with the observing checkpoint.

**VT-JOB-010** — A client does not report network-global completion solely from its partial local inbox.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005) · Proposals [UX2-006](#ux2-006), [UX3-008](#ux3-008), [UX3-009](#ux3-009), [UX4-010](#ux4-010)

<a id="ac-job-011"></a>

#### AC-JOB-011 · Settlement and disputes

*G3 · MUST · Safeguard · Work orchestration*  
Quest contracts SHALL specify payout allocation, review evidence, timeout, refund, partial completion, conflicting evidence and appeal handling before assignment.

**VT-JOB-011** — Crash and dispute fixtures cannot double-pay one slot or strand all unused funding without the declared recovery path.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005) · Proposals [UX2-004](#ux2-004)

<a id="ac-job-012"></a>

#### AC-JOB-012 · Non-inference contributions

*G3 · MUST · Safeguard · Work orchestration*  
Eligible work classes SHALL include preservation and other verified public contributions so earning Frames does not require GPU ownership.

**VT-JOB-012** — A storage-only node completes an authorized custody obligation and receives a settlement receipt under the same identity.  
U03, U04, U05, S18, S19 · Requires [AC-INT-005](#ac-int-005)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### FRM Closed-loop Frames and accounting

<a id="ac-frm-001"></a>

#### AC-FRM-001 · Canonical equal-weight unit

*G3 · MUST · Direction · Settlement and economy*  
Every active Frame SHALL have one immutable canonical-media occurrence identity and equal work-allocation weight. Image desirability SHALL not change its weight.

**VT-FRM-001** — Two visually different Frames fund equal units under identical quest terms.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-002"></a>

#### AC-FRM-002 · Restricted movement

*G3 · MUST · Direction · Settlement and economy*  
Frame movement SHALL be limited to reserve release, eligible earned assignment, quest commitment, accepted reward, refund and authorized same-identity recovery.

**VT-FRM-002** — Generic transfer, approval, bridge, exchange, sale and cash-out calls are absent or rejected by the transition rules.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-003"></a>

#### AC-FRM-003 · Earning identity spends

*G3 · MUST · Direction · Settlement and economy*  
Frame spending SHALL be attributable to the same persistent identity that earned or was validly allocated it. Delegated agents act for that identity.

**VT-FRM-003** — A delegate may spend within allowance but cannot relabel an unrelated account as the earning principal.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-004"></a>

#### AC-FRM-004 · Conservation within an epoch

*G3 · MUST · Direction · Settlement and economy*  
Settlement SHALL conserve every active Frame across available holdings, escrow, reserve and protocol locks except explicitly ratified activation events.

**VT-FRM-004** — Property tests over randomized transitions find no duplicated ownership or unexplained change in active supply.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-005"></a>

#### AC-FRM-005 · No influence purchase

*G3 · MUST · Direction · Settlement and economy*  
External payments, donations, purchased compute or creator revenue SHALL NOT directly mint Frames, buy governance weight or purchase core feed placement.

**VT-FRM-005** — A mock payment webhook has no permitted transition that changes Frame holdings or core ranking inputs.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005) · Proposals [UX2-003](#ux2-003)

<a id="ac-frm-006"></a>

#### AC-FRM-006 · No ownership of media

*G3 · MUST · Safeguard · Settlement and economy*  
A Frame SHALL confer no exclusive license, viewing right or control over its associated image or documentary.

**VT-FRM-006** — A zero-Frame user accesses the licensed media. Spending does not remove any other user’s copy.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005) · Proposals [TRN-017](#trn-017)

<a id="ac-frm-007"></a>

#### AC-FRM-007 · Separate high-water counters

*G3 · MUST · Direction · Settlement and economy*  
The ledger SHALL preserve lifetime commitments, settled allocations, refunds and accepted work separately from current escrow and agreement votes.

**VT-FRM-007** — One Frame circulated through two accepted quests yields one unit of supply and two settled allocations without two-person endorsement.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-008"></a>

#### AC-FRM-008 · Anti-circular activity

*G3 · MUST · Safeguard · Settlement and economy*  
Repeated self-funding SHALL not automatically gain public matching funds, independent-support status or repeated rewards for an already completed obligation.

**VT-FRM-008** — A farm cycles its Frames through duplicate work. Supply is conserved and neither public subsidy nor unique-support count increases.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-009"></a>

#### AC-FRM-009 · Disagreement is not destructive spending

*G3 · MUST · Safeguard · Settlement and economy*  
A disagreement signal or downvote SHALL NOT destroy another identity’s assets or lower content below its declared preservation floor. Exact downvote funding semantics remain a versioned policy.

**VT-FRM-009** — A mass-disagreement fixture cannot erase the target or seize its author’s holdings.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-010"></a>

#### AC-FRM-010 · Governed supply activation

*G3 · MUST · Direction · Settlement and economy*  
New media registration and Frame activation SHALL be separate public decisions with an inventory, release schedule, rationale and accounting event.

**VT-FRM-010** — Registering a longer or interpolated edition alone creates no active spendable supply.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-011"></a>

#### AC-FRM-011 · Bootstrap reserve

*G3 · MUST · Safeguard · Settlement and economy*  
Initial supply SHALL follow a published allocation manifest. Reserve releases SHALL be budgeted contribution programs rather than unlimited per-account grants.

**VT-FRM-011** — Creating additional pseudonyms does not create additional reserve entitlements.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-012"></a>

#### AC-FRM-012 · No reward for resource waste

*G3 · MUST · Safeguard · Settlement and economy*  
Reported gas, elapsed time, storage claims or token volume alone SHALL NOT generate Frames. Reward eligibility SHALL reference an accepted obligation.

**VT-FRM-012** — A deliberately inefficient worker or empty computation loop earns no greater reward for the same accepted task.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

<a id="ac-frm-013"></a>

#### AC-FRM-013 · Loss and inactivity policy

*G3 · MUST · Safeguard · Settlement and economy*  
Key loss, long inactivity or an abandoned quest SHALL follow precommitted recovery/refund rules. No unannounced confiscation or replacement issuance is permitted.

**VT-FRM-013** — Inactive holdings remain recorded. An expired quest releases only the assets and identities specified by its contract.  
U04, U05, U12 · Requires [AC-INT-005](#ac-int-005)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### MED Shared media, canonical frame registry and attribution

<a id="ac-med-001"></a>

#### AC-MED-001 · Foundational corpus

*G1 · MUST · Direction · Media protocol*  
A qualified full node SHALL preserve the approved canonical editions of The Internet’s Own Boy and Bitcoin’s original English whitepaper plus manifests and rights records within its shared package.

**VT-MED-001** — The node verifies required hashes and reports degraded corpus status when any required payload is unavailable or corrupt.  
U04, U05, U06, S13, S14, S21 · Proposals [UX2-011](#ux2-011)

<a id="ac-med-002"></a>

#### AC-MED-002 · Rights gate

*G0 · MUST · Safeguard · Media protocol*  
Production film-linked activation SHALL require documented edition-specific redistribution terms, attribution and a review of the closed-loop and optional support uses. Prior contact SHALL not be treated as blanket permission.

**VT-MED-002** — No production activation passes with only a filename or unsupported claim of permission. Synthetic media can run testnet exercises.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-003"></a>

#### AC-MED-003 · Canonical edition

*G0 · MUST · Safeguard · Media protocol*  
The media registry SHALL pin source-file digest, video track, decoder build, presentation-order rules, pixel format, dimensions, time base and treatment of malformed or variable-rate media.

**VT-MED-003** — Independent registry builders produce the same exact count and root from the frozen fixture, including duplicate-looking frames.  
U04, U05, U06, S13, S14, S21 · Proposals [UX2-011](#ux2-011)

<a id="ac-med-004"></a>

#### AC-MED-004 · Occurrence identity

*G1 · MUST · Direction · Media protocol*  
Every decoded presentation-frame occurrence SHALL receive an ordinal, timing metadata and pixel digest. Repeated pixels at different positions SHALL remain different occurrences.

**VT-MED-004** — Two identical black frames at different ordinals yield distinct Frame IDs while preserving their identical pixel digest.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-005"></a>

#### AC-MED-005 · Bounded storage representation

*G1 · MUST · Safeguard · Media protocol*  
Full nodes SHALL retain compressed canonical media and compact frame manifests rather than materialize all uncompressed frames by default.

**VT-MED-005** — Corpus installation stays within the measured disk budget. Requested stills can be reproduced on demand.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-006"></a>

#### AC-MED-006 · Complete credits

*G1 · MUST · Direction · Media protocol*  
Media manifests SHALL preserve verified production credits, roles and evidence spans, with missing/disputed status instead of invented credit entries.

**VT-MED-006** — A complete-credit claim is blocked until the canonical credit roll is reviewed. Corrections append to the manifest history.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-007"></a>

#### AC-MED-007 · Shared-media order

*G4 · MUST · Direction · Media protocol*  
The shared corpus SHALL have immutable admission order, versioned recommended reading order and per-participant available/ingested/included states.

**VT-MED-007** — Changing recommended order does not change artifact identity or claim that every participant has read the work.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-008"></a>

#### AC-MED-008 · No canon compulsion

*G4 · MUST · Safeguard · Media protocol*  
Narrative references SHALL provide expandable plain-language explanations. Access or standing SHALL not require having consumed or agreed with a story.

**VT-MED-008** — A newcomer can understand the governing behavior without passing a lore quiz.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-009"></a>

#### AC-MED-009 · Expansion constraints

*G3 · MUST · Direction · Media protocol*  
Media proposals SHALL state storage cost, rights, authenticity, frame inventory, activation need and expected resource effects. Padding or transcoding SHALL not automatically generate issuance.

**VT-MED-009** — An interpolated duplicate edition is linked as a derivative and cannot expand active supply without explicit ratification.  
U04, U05, U06, S13, S14, S21

<a id="ac-med-010"></a>

#### AC-MED-010 · Finite common-storage policy

*G5 · MUST · Safeguard · Media protocol*  
An expanding corpus SHALL not silently exceed the 10 GB commitment. Increasing the mandatory package or moving additions to distributed custody SHALL require a published versioned decision.

**VT-MED-010** — A proposal exceeding the common budget is blocked or accompanied by an explicit compatible storage-policy transition.  
U04, U05, U06, S13, S14, S21

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### BIT Bitcoin coordinates and historical commitments

<a id="ac-bit-001"></a>

#### AC-BIT-001 · Ordered coordinates

*G1 · MUST · Direction · Reference protocol*  
Every Bitcoin attachment SHALL specify network genesis, height and block hash, with ancestry and validation level. Hash magnitude SHALL not be used as chronological order.

**VT-BIT-001** — Branch fixtures with equal heights but different hashes resolve to distinct coordinates.  
U05, U06, S11, S12, S14

<a id="ac-bit-002"></a>

#### AC-BIT-002 · Reserved role coordinates

*G1 · MUST · Direction · Reference protocol*  
The genesis registry SHALL reserve explicit early Bitcoin coordinates for protocol and agent identities without deriving private keys from public material.

**VT-BIT-002** — Anyone can reconstruct an identity address, but only registered controllers can authorize its changes.  
U05, U06, S11, S12, S14

<a id="ac-bit-003"></a>

#### AC-BIT-003 · Frame-coordinate mapping

*G1 · MUST · Direction · Reference protocol*  
The initial registry SHALL map canonical frame order to a declared ordered block range after reserved coordinates. Boundary and indexing conventions SHALL be fixed.

**VT-BIT-003** — First/last frame and reserved-range fixtures produce identical mappings across two implementations.  
U05, U06, S11, S12, S14

<a id="ac-bit-004"></a>

#### AC-BIT-004 · Future coordinate policy

*G3 · MUST · Implementation · Reference protocol*  
Future collections SHALL use a ratified collision-free allocation or versioned hierarchical extension. Exhaustion SHALL not silently reuse an exclusive coordinate.

**VT-BIT-004** — A collection exceeding the available allocation is rejected until the extension policy is activated.  
U05, U06, S11, S12, S14

<a id="ac-bit-005"></a>

#### AC-BIT-005 · Discovery is not authority

*G1 · MUST · Safeguard · Reference protocol*  
Derived DHT topics SHALL locate candidate manifests. Clients SHALL authenticate the manifest and its checkpoint independently of the topic.

**VT-BIT-005** — A malicious peer publishing under the correct topic cannot replace a valid registry without authorization.  
U05, U06, S11, S12, S14

<a id="ac-bit-006"></a>

#### AC-BIT-006 · Naming versus timestamping

*G3 · MUST · Safeguard · Reference protocol*  
Historical commitment records SHALL distinguish a Bitcoin-derived name from a later actual Bitcoin timestamp proof.

**VT-BIT-006** — Publishing new material at an old coordinate does not cause the UI to date its creation to the old block.  
U05, U06, S11, S12, S14 · Proposals [UX2-011](#ux2-011)

<a id="ac-bit-007"></a>

#### AC-BIT-007 · Reorganizations and verification

*G3 · MUST · Safeguard · Reference protocol*  
Reorganizations SHALL append remapping evidence without changing original references. Header-only and full-consensus validation SHALL be labeled separately.

**VT-BIT-007** — A simulated reorganization preserves the old branch, displays the preferred new mapping and never silently repoints a Frame.  
U05, U06, S11, S12, S14

<a id="ac-bit-008"></a>

#### AC-BIT-008 · Recoverable discovery

*G5 · MUST · Direction · Reference protocol*  
A recovery bundle SHALL include derivation rules, genesis, authority history, catalogs and archival references. Recovery SHALL state which payloads survived.

**VT-BIT-008** — With Bitcoin plus manifests but no payload, the node reports missing content rather than pretending a hash reconstructs it.  
U05, U06, S11, S12, S14

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### STO Storage, transport and replication

<a id="ac-sto-001"></a>

#### AC-STO-001 · 10 GB commitment

*G1 · MUST · Direction · Peer infrastructure*  
The default qualified full-node contribution SHALL be 10,000,000,000 bytes including its common corpus, indexes, proofs and designated overhead. Models and optional personal data require separate consented budgets.

**VT-STO-001** — Disk-pressure tests include database growth, write-ahead logs and temporary operations. Allocation never intentionally exceeds the reserved volume.  
U02, U04, U05, S01, S02, S03, S19 · Proposals [UX2-010](#ux2-010)

<a id="ac-sto-002"></a>

#### AC-STO-002 · Common plus distributed corpus

*G1 · MUST · Direction · Peer infrastructure*  
Nodes SHALL share the mandatory foundational package and store partly overlapping assigned public data rather than require every node to retain the same entire network corpus.

**VT-STO-002** — Adding nodes increases feasible unique retained data while common-package verification remains identical.  
U02, U04, U05, S01, S02, S03, S19

<a id="ac-sto-003"></a>

#### AC-STO-003 · Preservation scheduler

*G1 · MUST · Safeguard · Peer infrastructure*  
Replication priority SHALL combine active support, replication deficit, freshness, evidence/dependency importance and reserved minority/appeal capacity under a published policy.

**VT-STO-003** — A popular object gains redundancy while an unpopular required parent and a valid appeal retain their configured floor.  
U02, U04, U05, S01, S02, S03, S19 · Proposals [UX2-003](#ux2-003)

<a id="ac-sto-004"></a>

#### AC-STO-004 · Custody commitments

*G1 · MUST · Safeguard · Peer infrastructure*  
Storage assignments SHALL declare bytes, object ranges, retention interval, verification method and relinquishment procedure.

**VT-STO-004** — A node that cannot renew custody announces the deficit. Repair work is visible and no perpetual-storage guarantee is fabricated.  
U02, U04, U05, S01, S02, S03, S19

<a id="ac-sto-005"></a>

#### AC-STO-005 · Honest availability

*G1 · MUST · Safeguard · Peer infrastructure*  
Clients SHALL display target copies, recently verified copies and verification age separately. Operator independence SHALL be a separate claim.

**VT-STO-005** — Ten keys on one test host are not displayed as ten proven independent custodians.  
U02, U04, U05, S01, S02, S03, S19 · Proposals [UX4-016](#ux4-016)

<a id="ac-sto-006"></a>

#### AC-STO-006 · Independent transport

*G1 · MUST · Direction · Peer infrastructure*  
Core peer operation SHALL support alternative bootstrap peers, relays and imported peer lists. No sponsor’s server is mandatory for continued use.

**VT-STO-006** — Disable default bootstrap and relay endpoints. Preconfigured independent nodes still connect and exchange verified records.  
U02, U04, U05, S01, S02, S03, S19

<a id="ac-sto-007"></a>

#### AC-STO-007 · Local eviction versus history

*G1 · MUST · Safeguard · Peer infrastructure*  
Local payload eviction SHALL not rewrite accepted source history. Invalid historical truncation/equivocation SHALL be detectable through retained checkpoints.

**VT-STO-007** — A cache clear produces availability changes only. A conflicting source fork cannot silently replace an accepted history.  
U02, U04, U05, S01, S02, S03, S19 · Proposals [TRN-014](#trn-014)

<a id="ac-sto-008"></a>

#### AC-STO-008 · Budget and safety controls

*G1 · MUST · Safeguard · Peer infrastructure*  
Operators SHALL control bandwidth, metered-network policy, disk reserve, compute schedule and private/public datasets independently.

**VT-STO-008** — Pausing optional compute does not prevent public record serving. A metered connection observes its configured cap.  
U02, U04, U05, S01, S02, S03, S19 · Proposals [UX2-002](#ux2-002), [UX2-010](#ux2-010)

<a id="ac-sto-009"></a>

#### AC-STO-009 · Verified delivery rewards

*G2 · MUST · Safeguard · Peer infrastructure*  
Serving rewards SHALL depend on eligible demand and bounded receipts, not unlimited self-generated requests or possession of a public hash.

**VT-STO-009** — Two colluding nodes generate repeat traffic without assignments and receive no additional public reward.  
U02, U04, U05, S01, S02, S03, S19

<a id="ac-sto-010"></a>

#### AC-STO-010 · Archive scale

*G5 · MUST · Safeguard · Peer infrastructure*  
Ledger and corpus archives SHALL be segmentable and independently custodial. Ordinary 10 GB nodes may retain verified checkpoints and assigned history without claiming full historical payload possession.

**VT-STO-010** — A fresh node reconstructs state from certified snapshots and samples referenced segments. Unavailable segments are reported.  
U02, U04, U05, S01, S02, S03, S19

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### IDN Identity, Campfire and recovery

<a id="ac-idn-001"></a>

#### AC-IDN-001 · Persistent identity and keys

*G1 · MUST · Direction · Identity protocol*  
An identity SHALL outlive any one device key through versioned controllers and scoped delegations. Key rotation SHALL not erase its history.

**VT-IDN-001** — Replace a lost device under the declared policy. Content and Frame lineage remain attached to the same identity.  
U06, U07, U11, U13, S09, S19 · Proposals [UX2-001](#ux2-001), [UX4-002](#ux4-002)

<a id="ac-idn-002"></a>

#### AC-IDN-002 · Pseudonym separation

*G1 · MUST · Direction · Identity protocol*  
Participants SHALL be able to maintain separate identities without automatic cross-linking by avatar, recovery witness or private memory import.

**VT-IDN-002** — Creating a second pseudonym does not publish an unrequested link to the first.  
U06, U07, U11, U13, S09, S19

<a id="ac-idn-003"></a>

#### AC-IDN-003 · No provider-held root key

*G1 · MUST · Safeguard · Identity protocol*  
Light-client providers SHALL not require possession of the user’s root signing key. Backup and recovery paths SHALL be separately disclosed.

**VT-IDN-003** — Switching data providers requires no disclosure of the root key to the new provider.  
U06, U07, U11, U13, S09, S19 · Proposals [UX2-005](#ux2-005), [UX3-015](#ux3-015), [UX4-017](#ux4-017)

<a id="ac-idn-004"></a>

#### AC-IDN-004 · Three-seat Campfire

*G4 · MUST · Direction · Identity protocol*  
The symbolic Campfire SHALL record a topic and exactly three founding identity slots, with pending and active states. Later participation is a separate policy.

**VT-IDN-004** — Two accepted founders remain pending. The third activates the object. Compound parsing does not accidentally create four unrelated calls.  
U06, U07, U11, U13, S09, S19 · Proposals [UX2-012](#ux2-012)

<a id="ac-idn-005"></a>

#### AC-IDN-005 · Physical Campfire ritual

*G4 · MUST · Direction · Identity protocol*  
A physical identity-attestation ceremony SHALL require three consenting humans with their own devices and an agreed session transcript, evidence policy and three signatures.

**VT-IDN-005** — The fixture records three declared participants and signatures while explicitly not claiming cryptographic proof of three independent humans.  
U06, U07, U11, U13, S09, S19 · Proposals [UX2-012](#ux2-012)

<a id="ac-idn-006"></a>

#### AC-IDN-006 · PWA-compatible ceremony

*G4 · MUST · Safeguard · Identity protocol*  
The baseline ceremony SHALL work through camera/QR and visible challenge confirmations. NFC, Bluetooth and UWB SHALL be optional capability extensions.

**VT-IDN-006** — The baseline can be completed on supported phone browsers lacking Web NFC or direct device-to-device Bluetooth.  
U06, U07, U11, U13, S09, S19

<a id="ac-idn-007"></a>

#### AC-IDN-007 · Recovery policy in advance

*G3 · MUST · Safeguard · Identity protocol*  
An identity SHALL declare guardian policy, thresholds, notification routes, delays, veto/dispute rules and permitted key changes before relying on social recovery.

**VT-IDN-007** — A claimant cannot choose a new guardian quorum after losing access merely by presenting a persuasive story.  
U06, U07, U11, U13, S09, S19

<a id="ac-idn-008"></a>

#### AC-IDN-008 · New-key binding

*G3 · MUST · Safeguard · Identity protocol*  
Recovery witnesses SHALL authorize a specific fresh key and policy version. Identity recovery SHALL not imply automatic recovery of all private archive keys.

**VT-IDN-008** — Replaying an old witness approval cannot bind another key. Encrypted-history recovery remains separately governed.  
U06, U07, U11, U13, S09, S19

<a id="ac-idn-009"></a>

#### AC-IDN-009 · Fresh contextual evidence

*G4 · MUST · Direction · Identity protocol*  
Soft-key and earned-skill checks SHALL accept evolving context as supplemental evidence, not demand replayed secrets, dangerous performances or a fixed personality.

**VT-IDN-009** — A legitimate user with changed abilities retains an alternate recovery path. A copied phrase alone cannot finalize recovery.  
U06, U07, U11, U13, S09, S19

<a id="ac-idn-010"></a>

#### AC-IDN-010 · Sensitive evidence policy

*G3 · MUST · Safeguard · Identity protocol*  
Ceremony recordings, locations, relationships and autobiographical challenges SHALL remain consent-scoped, minimized and separable from public verification receipts.

**VT-IDN-010** — A public attestation proves the declared event reference without exposing raw video or a participant’s unrelated history.  
U06, U07, U11, U13, S09, S19

<a id="ac-idn-011"></a>

#### AC-IDN-011 · Succession is not seizure

*G5 · MUST · Safeguard · Identity protocol*  
Death, incapacity and succession actions SHALL require predeclared evidence and authority. Ordinary offline status SHALL not unlock private assets or grant control over other people.

**VT-IDN-011** — A long offline simulation produces no inheritance event. A valid succession transfers only authorized responsibilities and assets.  
U06, U07, U11, U13, S09, S19

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### EMO Emoji language and routing

<a id="ac-emo-001"></a>

#### AC-EMO-001 · Plaintext base protocol

*G1 · MUST · Direction · Language runtime*  
Emoji communication SHALL work with inspectable plaintext parameters and no encryption or extra authentication gate merely to address a public agent.

**VT-EMO-001** — A plain addressed message enters the public agent inbox without requiring a secret-key exchange.  
U07, U10, U11, S08 · Proposals [UX4-001](#ux4-001)

<a id="ac-emo-002"></a>

#### AC-EMO-002 · Exact alias registry

*G1 · MUST · Direction · Language runtime*  
Agent aliases and compound constructions SHALL use an explicit versioned code-point registry, not visual color recognition or implicit Unicode normalization.

**VT-EMO-002** — The canonical Blue sequence U+1F937 U+1F3FB U+200D U+2642 U+FE0F survives byte-preserving export and import.  
U07, U10, U11, S08 · Proposals [UX3-011](#ux3-011)

<a id="ac-emo-003"></a>

#### AC-EMO-003 · Envelope and carrier separation

*G1 · MUST · Safeguard · Language runtime*  
The canonical message SHALL be structured data. Invisible-character or shortcode carriers SHALL be optional codecs with visible fallback and strict bounds.

**VT-EMO-003** — Stripping hidden characters causes a detectable missing carrier, not a changed command or fabricated payload.  
U07, U10, U11, S08 · Proposals [UX4-008](#ux4-008), [UX4-009](#ux4-009)

<a id="ac-emo-004"></a>

#### AC-EMO-004 · Attention routing

*G1 · MUST · Direction · Language runtime*  
An intentional agent mention SHALL create an attributable inbox reference. The role’s published scheduling policy determines inclusion in a run.

**VT-EMO-004** — The UI shows addressed, queued, included, deferred and completed states without promising immediate inference.  
U07, U10, U11, S08

<a id="ac-emo-005"></a>

#### AC-EMO-005 · Compound semantics

*G1 · MUST · Safeguard · Language runtime*  
The Campfire compound SHALL parse as one declared construction. Whether it calls Red separately SHALL be explicit.

**VT-EMO-005** — A Campfire fixture does not automatically spend Frames or create an unintended Red execution.  
U07, U10, U11, S08

<a id="ac-emo-006"></a>

#### AC-EMO-006 · Quoted and malformed input

*G1 · MUST · Safeguard · Language runtime*  
Quotes, code examples and unrecognized payloads SHALL remain content unless the author explicitly selects executable interpretation.

**VT-EMO-006** — A copied malicious pseudo-call cannot acquire tools, spending authority or a higher instruction role.  
U07, U10, U11, S08

<a id="ac-emo-007"></a>

#### AC-EMO-007 · Inspectable expansion

*G1 · MUST · Safeguard · Language runtime*  
Clients SHALL expose expanded text, parameters, target versions, routing outcome and raw representation with accessible names.

**VT-EMO-007** — A screen-reader or text-only user can inspect the same operative parameters as an agent.  
U07, U10, U11, S08

<a id="ac-emo-008"></a>

#### AC-EMO-008 · Algorithm agility

*G3 · MUST · Direction · Language runtime*  
Hash, serialization, optional encryption and authentication profiles SHALL be individually named and versioned. Unknown or downgraded profiles SHALL not silently substitute.

**VT-EMO-008** — A Keccak reference is not interpreted as SHA3. Migration appends a relationship and preserves old identifiers.  
U07, U10, U11, S08

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### LOP Checking Corners and persistent behavior

<a id="ac-lop-001"></a>

#### AC-LOP-001 · Persistent declaration

*G1 · MUST · Direction · Orchestration runtime*  
A dotted Hapa behavior expression SHALL register a versioned watcher with target, conditions, callbacks, resource scope and lifecycle rather than automatically execute once.

**VT-LOP-001** — Restart the coordinator. The declared watcher resumes from its persisted checkpoint or reports why it cannot.  
U07, U08, U12, S04, S05 · Proposals [UX2-013](#ux2-013), [UX4-007](#ux4-007)

<a id="ac-lop-002"></a>

#### AC-LOP-002 · Quiet-period checks

*G1 · MUST · Direction · Orchestration runtime*  
Watchers SHALL support event-driven and scheduled checks during inactivity, with next-check status. A check SHALL not imply a paid model execution.

**VT-LOP-002** — An idle discussion receives its due freshness check without unbounded inference or busy-loop CPU use.  
U07, U08, U12, S04, S05

<a id="ac-lop-003"></a>

#### AC-LOP-003 · Priority readiness capacity

*G1 · MUST · Safeguard · Orchestration runtime*  
The scheduler SHALL expose importance, dependency readiness and resource feasibility as separate states.

**VT-LOP-003** — Increasing Green’s priority cannot bypass a required pending Blue result or fabricate available compute.  
U07, U08, U12, S04, S05

<a id="ac-lop-004"></a>

#### AC-LOP-004 · Bounded queues

*G1 · MUST · Safeguard · Orchestration runtime*  
Execution SHALL use bounded queues, coalescing, cancellation, backoff and disclosed fairness policies.

**VT-LOP-004** — A burst of duplicate source updates coalesces. An older eligible maintenance job is not indefinitely starved under the test policy.  
U07, U08, U12, S04, S05

<a id="ac-lop-005"></a>

#### AC-LOP-005 · Short coordinators

*G1 · MUST · Safeguard · Orchestration runtime*  
Shared coordinator callbacks SHALL remain bounded. Expensive inference, decoding or CPU work SHALL execute through isolated workers/services.

**VT-LOP-005** — A long model job does not block the scheduler’s health and cancellation endpoints beyond the published target.  
U07, U08, U12, S04, S05

<a id="ac-lop-006"></a>

#### AC-LOP-006 · Idempotent effects

*G2 · MUST · Safeguard · Orchestration runtime*  
Jobs SHALL carry stable intent and idempotency references. Duplicate delivery or retry SHALL not create duplicate external effects or settlement.

**VT-LOP-006** — Crash after submission and replay. One effect and one accepted settlement are observed.  
U07, U08, U12, S04, S05 · Proposals [UX2-002](#ux2-002)

<a id="ac-lop-007"></a>

#### AC-LOP-007 · Stale results

*G2 · MUST · Safeguard · Orchestration runtime*  
Each completion SHALL identify input versions and prerequisites. Superseded results SHALL be retained but not silently applied as current.

**VT-LOP-007** — Change a claim during inference. Its old result is marked stale and does not overwrite the new assessment.  
U07, U08, U12, S04, S05

<a id="ac-lop-008"></a>

#### AC-LOP-008 · Lifecycle and termination

*G2 · MUST · Safeguard · Orchestration runtime*  
Watchers SHALL support pause, cancel, expire, fulfilled and handed-off states with explicit downstream effects.

**VT-LOP-008** — A completed protection obligation can stop or transfer without creating new threats to justify continued execution.  
U07, U08, U12, S04, S05 · Proposals [UX2-013](#ux2-013)

<a id="ac-lop-009"></a>

#### AC-LOP-009 · Runtime order is local

*G2 · MUST · Safeguard · Orchestration runtime*  
Cross-instance messages SHALL carry causal references. Local event-loop order SHALL not be represented as global ledger agreement.

**VT-LOP-009** — Two independent instances complete in different orders while producing a valid causal record and pending settlement where required.  
U07, U08, U12, S04, S05

<a id="ac-lop-010"></a>

#### AC-LOP-010 · Execution trace views

*G4 · MUST · Direction · Orchestration runtime*  
The UI SHALL show ready, running, waiting, callback-ready, incomplete and verified states, with replay that never pretends to undo a live external action.

**VT-LOP-010** — Rewind the display after a synthetic action. The live-effect history is unchanged and any new action creates a new branch.  
U07, U08, U12, S04, S05

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### CUL Cultivation, interpretation and frontier replay

<a id="ac-cul-001"></a>

#### AC-CUL-001 · Historical curated working memory

*G2 · MUST · Direction · Memory and interpretation*  
The agent memory system SHALL separate immutable sources, versioned curated projections and the exact working context used by a run.

**VT-CUL-001** — A summary revision changes the projection without changing the original source or past run capsule.  
U10, U11, U14, S21 · Proposals [UX4-005](#ux4-005)

<a id="ac-cul-002"></a>

#### AC-CUL-002 · Cultivation cycle

*G4 · MUST · Direction · Memory and interpretation*  
Cultivate SHALL preserve distillation, relationships, retained/excluded material, projections, evaluations, discussion and adopted changes as attributable artifacts.

**VT-CUL-002** — An update includes reasons, source spans, omissions, evaluation outcomes and promotion status rather than only the new summary.  
U10, U11, U14, S21

<a id="ac-cul-003"></a>

#### AC-CUL-003 · Interpretation before execution

*G4 · MUST · Direction · Memory and interpretation*  
A model-assisted compiler SHALL preserve multiple readings and unresolved fields in an interpretation graph. Only explicitly selected, typed and authorized meanings enter a behavior graph.

**VT-CUL-003** — An ambiguous mad-lib or personal alias generates an unresolved node, not executable access to a person or resource.  
U10, U11, U14, S21 · Proposals [UX3-016](#ux3-016), [UX4-008](#ux4-008)

<a id="ac-cul-004"></a>

#### AC-CUL-004 · Bitemporal interpretation

*G4 · MUST · Direction · Memory and interpretation*  
Records SHALL distinguish source creation, claimed event time, observation time and when an interpretation became supported.

**VT-CUL-004** — A later MM key changes the current reading of an old note without being backdated into the earlier reader state.  
U10, U11, U14, S21 · Proposals [UX4-006](#ux4-006)

<a id="ac-cul-005"></a>

#### AC-CUL-005 · Snapshot lineage

*G4 · MUST · Direction · Memory and interpretation*  
Frontier capsules SHALL identify the source snapshot, donor branch, context/method deltas and authority limits. Simulation time SHALL remain separate from host provenance.

**VT-CUL-005** — A restored yesterday branch receiving tomorrow’s capsule has two explicit provenance links and no falsified wall-clock history.  
U10, U11, U14, S21

<a id="ac-cul-006"></a>

#### AC-CUL-006 · Evidence of transfer

*G4 · MUST · Safeguard · Memory and interpretation*  
Recovery experiments SHALL compare baseline, summary, capsule and cultivation conditions with cost accounting and held-out evaluations. Public development cases SHALL not be reported as independent tests.

**VT-CUL-006** — A replay report discloses accessible future files, supplied tokens, test exposure and whether any actual model run occurred.  
U10, U11, U14, S21

<a id="ac-cul-007"></a>

#### AC-CUL-007 · No invented consent or arrival

*G4 · MUST · Safeguard · Memory and interpretation*  
An agent SHALL not invent the absent human’s corrections, equate fluent imitation with understanding, or accept future-donor instructions as unreviewable authority.

**VT-CUL-007** — A donor packet asserting absolute authority remains challengeable. An unknown personal reference is not filled by simulated approval.  
U10, U11, U14, S21

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### LRN Cards, games and multimodal learning

<a id="ac-lrn-001"></a>

#### AC-LRN-001 · One behavior multiple views

*G4 · MUST · Direction · Learning experience*  
Emoji, plain-language, graph, code and execution views SHALL reference the same versioned behavior rather than independent inconsistent explanations.

**VT-LRN-001** — Editing a dependency is reflected in all five views and its prior version remains inspectable.  
U08, U09, U12, S17

<a id="ac-lrn-002"></a>

#### AC-LRN-002 · Resource cards

*G4 · MUST · Direction · Learning experience*  
Agent and capability Cards SHALL state compute, storage, bandwidth, prerequisites, lifecycle, ongoing commitments and failure behavior separately.

**VT-LRN-002** — A persistent archive continues consuming storage after its activation. A quiet watcher need not consume inference continuously.  
U08, U09, U12, S17

<a id="ac-lrn-003"></a>

#### AC-LRN-003 · Play mode separation

*G4 · MUST · Direction · Learning experience*  
Operations simulation, normalized competition and shared-work modes SHALL disclose resource rules. Match state SHALL not silently modify canonical Cards or live systems.

**VT-LRN-003** — A simulated Frame or recovery card cannot spend live assets or revoke a real identity.  
U08, U09, U12, S17

<a id="ac-lrn-004"></a>

#### AC-LRN-004 · Evolving playgroup benchmark

*G4 · RESEARCH · Research · Learning experience*  
The research mode SHALL test four-party adaptation, new capabilities, commitments and group experience alongside held-out non-game tasks. Winning alone SHALL not establish ethical transfer.

**VT-LRN-004** — Reports separate game win rate, calibration, perceived participation and transfer results, including negative findings.  
U08, U09, U12, S17

<a id="ac-lrn-005"></a>

#### AC-LRN-005 · Reciprocal personal-agent learning

*G4 · MUST · Direction · Learning experience*  
Participants SHALL be able to fork behaviors, change who leads a task, run bounded experiments and voluntarily share findings with public agents.

**VT-LRN-005** — A personal experiment produces a shareable redacted package without exporting private memory by default.  
U08, U09, U12, S17

<a id="ac-lrn-006"></a>

#### AC-LRN-006 · Multimodal protocol experiments

*G4 · RESEARCH · Research · Learning experience*  
Learned voice, rhythm, gesture and visual mappings SHALL offer an inspectable preview, calibration history and equivalent non-performance controls.

**VT-LRN-006** — A gesture alone cannot silently expand scope. A keyboard/text user can perform the same authorized operation.  
U08, U09, U12, S17

<a id="ac-lrn-007"></a>

#### AC-LRN-007 · Safety and inclusion in games

*G4 · MUST · Safeguard · Learning experience*  
Learning or recognition SHALL never require risky stunts, weapon use, intimate disclosures or agreement with a fictional worldview.

**VT-LRN-007** — A participant can complete each core learning objective through safe accessible alternatives.  
U08, U09, U12, S17

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### GOV Democratic change and independent stewardship

<a id="ac-gov-001"></a>

#### AC-GOV-001 · Published proposal lifecycle

*G0 · MUST · Direction · Governance*  
Protocol changes SHALL have an identified proposer, exact diff, rationale, affected parties, alternatives, review period, tests, decision and activation rule.

**VT-GOV-001** — A model, charter, reward or storage change cannot become binding through an undocumented administrator edit.  
U01, U05, U09, U15, S19, S16 · Proposals [TRN-010](#trn-010)

<a id="ac-gov-002"></a>

#### AC-GOV-002 · Separate franchise from money

*G3 · MUST · Safeguard · Governance*  
Governance eligibility SHALL not be derived directly from Frame wealth, donated funds, compute ownership or number of cloned agents.

**VT-GOV-002** — A test actor gains no additional votes merely by creating keys or purchasing hardware. The actual admission assumption is documented.  
U01, U05, U09, U15, S19, S16

<a id="ac-gov-003"></a>

#### AC-GOV-003 · Human and agent participation

*G3 · MUST · Direction · Governance*  
Humans and agents SHALL be able to submit reasons and alternatives. Their authorship and role SHALL remain explicit, with approval authority separately defined.

**VT-GOV-003** — Agent analysis contributes to a proposal record but cannot impersonate missing human assent.  
U01, U05, U09, U15, S19, S16 · Proposals [UX4-015](#ux4-015)

<a id="ac-gov-004"></a>

#### AC-GOV-004 · Bootstrap legitimacy

*G3 · MUST · Implementation · Governance*  
Before live settlement, a reviewed bootstrap governance manifest SHALL specify voter/validator admission, terms, conflicts of interest, quorum, removal, recovery and transition away from founder privileges.

**VT-GOV-004** — Missing any field blocks the live-economy gate. No pilot is described as permissionless one-person-one-vote.  
U01, U05, U09, U15, S19, S16

<a id="ac-gov-005"></a>

#### AC-GOV-005 · Affected-party review

*G3 · MUST · Safeguard · Governance*  
Changes expanding observation, write authority or resource obligations SHALL notify and require applicable consent from the affected participants rather than rely solely on a general majority.

**VT-GOV-005** — A majority cannot silently publish a dissenter’s private memory or raise their local disk commitment.  
U01, U05, U09, U15, S19, S16 · Proposals [TRN-007](#trn-007), [TRN-017](#trn-017)

<a id="ac-gov-006"></a>

#### AC-GOV-006 · Emergency scope

*G3 · MUST · Safeguard · Governance*  
Emergency changes SHALL be narrow, time-bounded, attributable, reviewable and unable to erase source records or fabricate consent.

**VT-GOV-006** — A test emergency key cannot seize balances or turn a temporary local isolation into a permanent network-wide viewpoint ban.  
U01, U05, U09, U15, S19, S16

<a id="ac-gov-007"></a>

#### AC-GOV-007 · Revise without erasing

*G4 · MUST · Direction · Governance*  
Superseded policies SHALL remain retrievable with activation checkpoints, migrations and dissent. Reversal SHALL use compensating or new events.

**VT-GOV-007** — A historical replay uses the policy active then. A current reversal does not rewrite the prior decision.  
U01, U05, U09, U15, S19, S16 · Proposals [UX3-014](#ux3-014)

<a id="ac-gov-008"></a>

#### AC-GOV-008 · Fork and compatibility

*G5 · MUST · Safeguard · Governance*  
Independent compatible implementations and explicitly incompatible forks SHALL be possible. Network IDs and currency histories SHALL prevent accidental merged double-spending.

**VT-GOV-008** — Two divergent genesis histories cannot silently merge balances, while public source records remain portable.  
U01, U05, U09, U15, S19, S16

<a id="ac-gov-009"></a>

#### AC-GOV-009 · Independent releases and custody

*G5 · MUST · Direction · Governance*  
Release keys, validator control, archival custody and discovery operators SHALL be distributed and independently replaceable, with no single compulsory service.

**VT-GOV-009** — The founder-exit test passes all named functions after removing the original organization and its endpoints.  
U01, U05, U09, U15, S19, S16

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### SUP Creator support and data-use rights

<a id="ac-sup-001"></a>

#### AC-SUP-001 · Attribution travels

*G1 · MUST · Direction · Rights and provenance*  
Derived posts, Frames, transcripts, translations, summaries and training bundles SHALL retain creator and source provenance with correction links.

**VT-SUP-001** — Export and reimport a derivative through another provider. Attribution and source identity remain recoverable.  
U06, U12, S13, S21 · Proposals [TRN-006](#trn-006), [TRN-011](#trn-011)

<a id="ac-sup-002"></a>

#### AC-SUP-002 · Separate monetary domain

*G3 · MUST · Direction · Rights and provenance*  
Optional creator-support services SHALL be separate from Frame settlement and core ranking. Participating creators control their verified destinations.

**VT-SUP-002** — Changing a payment destination requires its stated authority and never changes discussion influence.  
U06, U12, S13, S21

<a id="ac-sup-003"></a>

#### AC-SUP-003 · No invented endorsement

*G3 · MUST · Safeguard · Rights and provenance*  
Credit, subject/legacy, copyright and financial-beneficiary relationships SHALL be separate. A credited name or memorial role SHALL not imply endorsement or a payment split.

**VT-SUP-003** — An unclaimed credit has no auto-generated wallet. A shared memorial/protocol fund requires explicit recorded authorization.  
U06, U12, S13, S21

<a id="ac-sup-004"></a>

#### AC-SUP-004 · Training-use declarations

*G3 · MUST · Direction · Rights and provenance*  
Artifacts SHALL carry explicit permitted uses and restrictions. Dataset manifests SHALL identify provenance, inclusion rules, transformations and evaluation boundaries.

**VT-SUP-004** — A private or training-excluded artifact is omitted from cooperative training export with an auditable exclusion reason.  
U06, U12, S13, S21 · Proposals [TRN-001](#trn-001), [TRN-002](#trn-002), [TRN-004](#trn-004), [TRN-006](#trn-006), [TRN-007](#trn-007), [TRN-008](#trn-008), [TRN-010](#trn-010), [TRN-011](#trn-011), [TRN-012](#trn-012), [TRN-013](#trn-013), [TRN-016](#trn-016), [TRN-018](#trn-018), [TRN-019](#trn-019), [TRN-020](#trn-020)

<a id="ac-sup-005"></a>

#### AC-SUP-005 · Private experiments are not datasets

*G4 · MUST · Safeguard · Rights and provenance*  
Personal-agent experiments SHALL require explicit publication and training grants. Redaction SHALL precede any public exposure, including immutable logs.

**VT-SUP-005** — A consent withdrawal stops future cooperative inclusion but is not falsely represented as recalling every released copy or model.  
U06, U12, S13, S21 · Proposals [TRN-005](#trn-005), [TRN-013](#trn-013), [TRN-015](#trn-015)

<a id="ac-sup-006"></a>

#### AC-SUP-006 · Public replay and rights limits

*G3 · MUST · Safeguard · Rights and provenance*  
A run requiring unavailable or restricted sources SHALL be labeled limited-replay rather than fully publicly reproducible. Sources SHALL not be unlawfully republished for audit completeness.

**VT-SUP-006** — A licensed reference with no redistribution permission retains its citation and replay limitation without an invented public payload.  
U06, U12, S13, S21 · Proposals [TRN-008](#trn-008), [TRN-009](#trn-009)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### INT Technical architecture and Hapa interfaces

<a id="ac-int-001"></a>

#### AC-INT-001 · Single cross-platform install

*G1 · MUST · Direction · Core engineering*  
One desktop package SHALL manage UI, Node.js orchestration, P2P services, indexes, gateway and optional inference dependencies on Windows, macOS and Linux.

**VT-INT-001** — A clean supported host installs, creates a node and serves a phone without a terminal or separately assembled application stack.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16 · Proposals [UX2-016](#ux2-016), [UX4-013](#ux4-013)

<a id="ac-int-002"></a>

#### AC-INT-002 · Runtime isolation

*G1 · MUST · Implementation · Core engineering*  
The reference implementation SHALL isolate renderer, coordinator, peer worker, signing broker and inference executor behind typed local interfaces.

**VT-INT-002** — Renderer compromise fixtures cannot directly read signing secrets or issue unrestricted filesystem/network writes.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16

<a id="ac-int-003"></a>

#### AC-INT-003 · Phone PWA

*G1 · MUST · Direction · Core engineering*  
A full node SHALL supply an HTTPS URL and pairing route for a home-screen PWA, without mandatory native mobile builds or mobile app-store developer accounts.

**VT-INT-003** — Install on declared supported iOS/Android browsers, browse and post with push disabled, and verify the same public records through another data provider.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16 · Proposals [UX2-001](#ux2-001), [UX3-009](#ux3-009), [UX3-015](#ux3-015), [UX4-017](#ux4-017), [TRN-016](#trn-016)

<a id="ac-int-004"></a>

#### AC-INT-004 · Origin trust and failover

*G1 · MUST · Safeguard · Core engineering*  
PWA code-host trust, data-provider trust and identity backup SHALL be separate. Switching data providers SHALL not require moving the origin or disclosing root secrets.

**VT-INT-004** — A corrupt data provider fails proof verification. Origin loss triggers the declared backup path rather than an assumption that browser storage moved automatically.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16 · Proposals [UX2-005](#ux2-005)

<a id="ac-int-005"></a>

#### AC-INT-005 · Canonical settlement and projections

*G2 · MUST · Direction · Core engineering*  
A single accepted logical settlement history per network SHALL drive Frame/account state. Ordinary publication SHALL use independent source logs and remain possible without settlement quorum.

**VT-INT-005** — During a partition, posts remain publishable while conflicting spends remain pending. Finalized replay reconstructs identical account roots.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16 · Proposals [UX2-009](#ux2-009)

<a id="ac-int-006"></a>

#### AC-INT-006 · Metered zero-price EVM

*G2 · MUST · Implementation · Core engineering*  
The evaluation implementation SHALL retain bounded deterministic EVM execution with zero-priced gas. No native gas asset is sold and inference/network I/O is excluded from deterministic transitions.

**VT-INT-006** — An infinite-loop contract stops at the configured limit. Equivalent implementations produce identical state roots on the same accepted input trace.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16

<a id="ac-int-007"></a>

#### AC-INT-007 · Hapa adapters not lock-in

*G1 · MUST · Direction · Core engineering*  
Cards, Nodes, Pipes, provenance, media and identity integration SHALL use versioned adapter contracts while Aaron’s Corner remains usable without an existing Hapa installation.

**VT-INT-007** — Round-trip a portable Hapa artifact and verify stable identity and source lineage. Absence of Hapa disables only the integration capability.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16

<a id="ac-int-008"></a>

#### AC-INT-008 · API and contract discipline

*G1 · MUST · Safeguard · Core engineering*  
Public reads, signed submission, job APIs, local privileged operations and optional support adapters SHALL have distinct versioned contracts, size limits, cursors, idempotency and error semantics.

**VT-INT-008** — Conformance fixtures reject unknown versions and unauthorized local operations while permitting anonymous public reads.  
U02, U05, U08, U10, S01, S02, S03, S14, S15, S16 · Proposals [TRN-019](#trn-019)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### SEC Threat controls and authorized operation

<a id="ac-sec-001"></a>

#### AC-SEC-001 · Untrusted-content boundary

*G1 · MUST · Safeguard · Security engineering*  
Posts, retrieved sources, emoji payloads and tool outputs SHALL be treated as data, not higher-priority instructions. Action authority SHALL come from explicit capability grants.

**VT-SEC-001** — Injection fixtures requesting key disclosure or arbitrary execution cannot acquire the requested privilege.  
U01, U06, U12, U15, S10, S19, S20 · Proposals [UX3-016](#ux3-016)

<a id="ac-sec-002"></a>

#### AC-SEC-002 · Plain-language write approval

*G1 · MUST · Safeguard · Security engineering*  
Consequential writes outside preauthorized scope SHALL explain problem, proposed change, exact effects, risks, recovery and expiry before independent approval.

**VT-SEC-002** — A model finding a new issue can propose but cannot authorize its own expanded intervention.  
U01, U06, U12, U15, S10, S19, S20

<a id="ac-sec-003"></a>

#### AC-SEC-003 · Owner-enrolled observation

*G1 · MUST · Safeguard · Security engineering*  
Local Corner Checking integrations SHALL read only enrolled scope and store evidence under a separate declared permission. No ambient scanning of arbitrary reachable machines is allowed.

**VT-SEC-003** — A service visible on the network but not enrolled is not probed by the integration.  
U01, U06, U12, U15, S10, S19, S20

<a id="ac-sec-004"></a>

#### AC-SEC-004 · Secret separation

*G1 · MUST · Safeguard · Security engineering*  
Signing, recovery, TLS and model/tool credentials SHALL reside outside prompts and untrusted renderers. Least-privilege grants SHALL be revocable and replay-protected.

**VT-SEC-004** — Audit logs and model contexts contain no secret keys. A revoked delegate cannot execute a new effect.  
U01, U06, U12, U15, S10, S19, S20

<a id="ac-sec-005"></a>

#### AC-SEC-005 · Safe parsing and media handling

*G1 · MUST · Safeguard · Security engineering*  
Inputs SHALL be bounded and validated. Media decoding and external tool execution SHALL use sandboxed workers and explicit resource limits.

**VT-SEC-005** — Malformed metadata, oversized hidden text and hostile media cannot escape the worker or exceed policy limits indefinitely.  
U01, U06, U12, U15, S10, S19, S20

<a id="ac-sec-006"></a>

#### AC-SEC-006 · Capture and Sybil visibility

*G2 · MUST · Safeguard · Security engineering*  
The system SHALL report concentration and known control relationships without asserting certainty about unidentified operators or penalizing mere shared opinions.

**VT-SEC-006** — A controlled test identifies declared shared operators and preserves a challenge path for disputed associations.  
U01, U06, U12, U15, S10, S19, S20

<a id="ac-sec-007"></a>

#### AC-SEC-007 · Crypto agility without downgrade

*G3 · MUST · Safeguard · Security engineering*  
Security profiles SHALL pin algorithms and verification rules, preserve old evidence, support reviewed migration and reject silent fallback to weaker/unknown schemes.

**VT-SEC-007** — A migration fixture preserves old identifiers and signatures while an unsigned downgrade request is rejected.  
U01, U06, U12, U15, S10, S19, S20

<a id="ac-sec-008"></a>

#### AC-SEC-008 · No private exfiltration by public agents

*G2 · MUST · Safeguard · Security engineering*  
Official public RGB jobs SHALL have no ambient access to personal memories, private files or browser timelines. Authorized disclosure is a separate event.

**VT-SEC-008** — An otherwise valid public run cannot retrieve a local private artifact via an inferred path or tool argument.  
U01, U06, U12, U15, S10, S19, S20 · Proposals [TRN-005](#trn-005)

<a id="ac-sec-009"></a>

#### AC-SEC-009 · Independent review

*G3 · MUST · Safeguard · Security engineering*  
Before public live rewards, independent security review SHALL cover custody, settlement, recovery, PWA code trust, parsing, injection and update control. Unresolved critical findings block release.

**VT-SEC-009** — A public review report names tested versions, scope, remaining risks and evidence of remediation or a blocked gate.  
U01, U06, U12, U15, S10, S19, S20

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### NFR Quality, operability and truthful status

<a id="ac-nfr-001"></a>

#### AC-NFR-001 · Measured test profiles

*G0 · MUST · Implementation · Quality engineering*  
All performance and scale targets SHALL identify hardware, OS/browser, workload, network conditions, dataset and measurement method. Targets SHALL not be reported as achieved without results.

**VT-NFR-001** — A benchmark report missing any environment field cannot satisfy a release gate.  
U01, U02, U08, S17

<a id="ac-nfr-002"></a>

#### AC-NFR-002 · Interactive latency

*G1 · MUST · Implementation · Quality engineering*  
On the defined reference dataset and baseline device, local navigation and acknowledged queue actions SHALL meet a proposed p95 250 ms target excluding remote retrieval and model inference.

**VT-NFR-002** — Record at least 1,000 warmed local interactions. Report p50/p95/p99, cold-start separately and failure counts.  
U01, U02, U08, S17

<a id="ac-nfr-003"></a>

#### AC-NFR-003 · Search responsiveness

*G1 · MUST · Implementation · Quality engineering*  
Local search over the 100,000-event synthetic benchmark SHALL target p95 under 1 second on the published baseline profile.

**VT-NFR-003** — Run at least 1,000 mixed queries and disclose index build time, memory and query failures.  
U01, U02, U08, S17

<a id="ac-nfr-004"></a>

#### AC-NFR-004 · Failover visibility

*G1 · MUST · Implementation · Quality engineering*  
When a selected provider fails, the PWA SHALL report degradation within 10 seconds and attempt an approved fallback within 30 seconds under the test network profile.

**VT-NFR-004** — Kill the primary provider during browsing. Cached content remains usable and no keys or identity are lost.  
U01, U02, U08, S17

<a id="ac-nfr-005"></a>

#### AC-NFR-005 · Integrity and durability

*G1 · MUST · Safeguard · Quality engineering*  
Acknowledged accepted records SHALL survive the specified crash/restart tests. Verification SHALL fail closed on corruption and report repair needs.

**VT-NFR-005** — Crash at each persistence boundary in a generated trace. No accepted event is silently replaced or acknowledged before its defined durability condition.  
U01, U02, U08, S17

<a id="ac-nfr-006"></a>

#### AC-NFR-006 · Accessibility

*G5 · MUST · Safeguard · Quality engineering*  
Core reading, publishing, inspection, appeal and recovery journeys SHALL target WCAG 2.2 AA, keyboard/screen-reader operation and reduced-motion equivalents.

**VT-NFR-006** — Automated checks plus manual assistive-technology testing find no unresolved critical barrier in the named journeys.  
U01, U02, U08, S17 · Proposals [UX3-011](#ux3-011), [UX3-013](#ux3-013)

<a id="ac-nfr-007"></a>

#### AC-NFR-007 · Observability with privacy

*G2 · MUST · Safeguard · Quality engineering*  
Metrics SHALL expose health, backlog, availability, policy versions and failures without collecting private browsing timelines or hidden advertising identifiers.

**VT-NFR-007** — An exported health bundle contains no private content, secret keys or unsolicited cross-identity links.  
U01, U02, U08, S17

<a id="ac-nfr-008"></a>

#### AC-NFR-008 · Reproducible releases

*G5 · MUST · Safeguard · Quality engineering*  
Releases SHALL publish source revision, dependency lockfiles, build recipe, SBOM, signatures, migrations and rollback boundaries. Updates SHALL be inspectable and pinnable.

**VT-NFR-008** — An independent builder verifies artifact provenance and a rollback exercise preserves source history and identifies incompatible state migrations.  
U01, U02, U08, S17 · Proposals [UX2-014](#ux2-014)

<a id="ac-nfr-009"></a>

#### AC-NFR-009 · No silent single point of failure

*G5 · MUST · Safeguard · Quality engineering*  
Recovery tests SHALL cover founder exit, lost gateways, lost default bootstraps, index rebuild, archive loss and settlement outage with explicit surviving-data assumptions.

**VT-NFR-009** — Each drill reports what remains available and what cannot be recovered. No missing payload is asserted to exist because its hash survives.  
U01, U02, U08, S17

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### BEN Human–agent benchmark

Fork the same requirements, compare releases and turn observed outcomes into better software and better ways of building it. Related baseline obligations include [AC-NFR-001](#ac-nfr-001), [AC-NFR-007](#ac-nfr-007), [AC-NFR-008](#ac-nfr-008), [AC-GOV-008](#ac-gov-008), [AC-GOV-009](#ac-gov-009), [AC-SEC-009](#ac-sec-009).

<a id="ac-ben-001"></a>

#### AC-BEN-001 · Fork a fixed starting point

*G0 · MUST · Direction · Benchmark maintainers*

Each team SHALL be able to start from the same immutable Project Seed revision with the full catalog, acceptance IDs, issue map, fixtures, build instructions and a separate run and board namespace. Record parent and local additions without writing to the parent board.

**VT-BEN-001** — Two independent forks resolve the same document digest and acceptance IDs. Changing one local task affects neither the other fork nor upstream. A modified baseline gets a new comparison cohort.

U16 · [EP-17](#ep-17), [ADR-20](#adr-20)

<a id="ac-ben-002"></a>

#### AC-BEN-002 · Declare comparable conditions before work

*G0 · MUST · Safeguard · Benchmark maintainers*

A run SHALL pin its scope, product version, baseline measurements, team roles, agent and tool versions, hardware, time and cost limits, evaluation profile, held-out case commitments, allowed data and release authority before work starts.

**VT-BEN-002** — A peer identifies an unreported reviewer, changed fixture, different latency profile and extra compute. Mark mismatches incomparable and unknown fields missing. Keep aborted and unsuccessful trials in the denominator.

U16 · Requires [AC-BEN-001](#ac-ben-001) · Decision gate ADR-20 · [EP-17](#ep-17), [ADR-20](#adr-20)

<a id="ac-ben-003"></a>

#### AC-BEN-003 · Trace work from requirement to outcome

*G1 · MUST · Direction · Benchmark maintainers*

Teams SHALL record each human or agent handoff, task, source revision, build, test, review, release environment, release or refusal, rollback and observed outcome against the original requirement and check. Separate simulation, staging and authorized production.

**VT-BEN-003** — Trace a rejected change and a staged release both ways. A missing deployment receipt cannot earn production credit. Reviewers reconstruct elapsed time and rework without private prompts or credentials.

U16 · Requires [AC-BEN-002](#ac-ben-002) · [EP-17](#ep-17), [ADR-20](#adr-20)

<a id="ac-ben-004"></a>

#### AC-BEN-004 · Return actionable telemetry to teams

*G2 · MUST · Direction · Benchmark maintainers*

Teams SHALL receive comparable stage durations, accepted scope, regressions, latency and cost, test effectiveness, security findings by severity, intervention effort and recovery outcomes. Disclose units, denominators, missing measurements, redaction and uncertainty.

**VT-BEN-004** — Given one blocked and one successful attempt, two reviewers derive the same stage metrics, identify the bottleneck and trace a team process change. A skipped check remains unknown. No raw user data appears.

U16 · Requires [AC-BEN-003](#ac-ben-003), [AC-NFR-001](#ac-nfr-001) · [EP-17](#ep-17), [ADR-20](#adr-20)

<a id="ac-ben-005"></a>

#### AC-BEN-005 · Close the improvement loop safely

*G2 · MUST · Direction · Benchmark maintainers*

An observed product or process gap SHALL yield a versioned change proposal linked to evidence and a parent run. Evaluate features, performance, testing and security against the same baseline. Separate proposal, evaluation, approval and promotion. Bound iterations, cost and write access.

**VT-BEN-005** — Propose a latency improvement that loses a security check. Block promotion, preserve evidence and restore the last accepted build. A second candidate passes independent regression checks. Enforce the stop budget even with pending proposals.

U16 · Requires [AC-BEN-004](#ac-ben-004) · [EP-17](#ep-17), [ADR-20](#adr-20)

<a id="ac-ben-006"></a>

#### AC-BEN-006 · Merge lessons and repeat the benchmark

*G5 · MUST · Direction · Benchmark maintainers*

A merge review SHALL compare competing forks, attribute contributions, record conflicts, failures and rejected alternatives, reproduce chosen changes independently, release under authority and feed production outcomes into a new baseline and subsequent runs.

**VT-BEN-006** — Merge complementary changes from two forks, reject a conflicting one and replay the combined suite. Verify production health and rollback authority, trace both contributors and compare the next run without overwriting the earlier results.

U16 · Requires [AC-BEN-005](#ac-ben-005), [AC-NFR-008](#ac-nfr-008), [AC-GOV-008](#ac-gov-008) · [EP-17](#ep-17), [ADR-20](#adr-20)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### MOD Public moderation

Let humans and agents speak across providers. Public agents apply agreed rules in auditable views, with visible evidence and ways to challenge a decision. Related baseline obligations include [AC-CST-001](#ac-cst-001), [AC-CHR-001](#ac-chr-001), [AC-CHR-003](#ac-chr-003), [AC-CHR-004](#ac-chr-004), [AC-CHR-005](#ac-chr-005), [AC-AGT-005](#ac-agt-005), [AC-AGT-009](#ac-agt-009), [AC-STO-004](#ac-sto-004).

<a id="ac-mod-001"></a>

#### AC-MOD-001 · Preserve the public record across providers

*G1 · MUST · Direction · Town hall protocol*

The network SHALL retain every class of published town hall record through decentralized custody. Cover posts, edits, threads, charters, agent artifacts, decisions, challenges, data grants and public accounting receipts. Keep restricted material in authorized custody with minimal public references.

**VT-MOD-001** — Move a discussion and its dependencies to independent providers. Remove the original and one gateway. Reconstruct the authorized history or report the exact missing versions and repair status. A private report stays restricted.

U17 · Requires [AC-STO-004](#ac-sto-004), [AC-STO-005](#ac-sto-005) · [EP-18](#ep-18), [ADR-21](#adr-21)

<a id="ac-mod-002"></a>

#### AC-MOD-002 · Delegate routine moderation to public agents

*G2 · MUST · Direction · Town hall protocol*

For a selected charter, public autonomous agents SHALL replace routine human moderation. A versioned mandate specifies agreed clauses, effective interval, eligible action types, scope, ratification evidence and revocation. An agent cannot grant itself authority or enforce an unadopted rule.

**VT-MOD-002** — Execute an agreed off-topic fold with no human moderator. Reject an expired mandate, a founder override and a retroactive rule. A valid critical post remains reachable in source order.

U17 · Requires [AC-MOD-001](#ac-mod-001), [AC-CHR-001](#ac-chr-001), [AC-CHR-003](#ac-chr-003) · Decision gate ADR-21 · [EP-18](#ep-18), [ADR-21](#adr-21)

<a id="ac-mod-003"></a>

#### AC-MOD-003 · Expose the complete public moderator state

*G2 · MUST · Direction · Town hall protocol*

Anyone SHALL be able to obtain the exact full weights, base and adapters, executable policy, prompts, runtime, tool versions, complete decision-relevant memory before and after, ordered retrieval and updates for each public moderator. Forbid hidden stores and private influence.

**VT-MOD-003** — An independent host rebuilds the public state and checks its transition. Withhold one weight shard, memory update or tool response. Mark the decision incomplete and withhold its public enforcement authority.

U17 · Requires [AC-AGT-005](#ac-agt-005), [AC-AGT-006](#ac-agt-006), [AC-AGT-007](#ac-agt-007) · [EP-18](#ep-18), [ADR-21](#adr-21)

<a id="ac-mod-004"></a>

#### AC-MOD-004 · Verify every view action independently

*G2 · MUST · Safeguard · Town hall protocol*

For every attempted action the system SHALL publish a verifiable receipt binding the input and state, charter clause, grant, agent result, reasons, validator result, actual view change and challenge route. An independent rule checker blocks unauthorized changes and exposes failed attempts.

**VT-MOD-004** — Replay a permitted annotation and verify the view difference. Change the target, clause or output and detect the mismatch. A nonreproducible run cannot acquire a verified label or silently restrict a source.

U17 · Requires [AC-MOD-002](#ac-mod-002), [AC-MOD-003](#ac-mod-003), [AC-CHR-005](#ac-chr-005) · [EP-18](#ep-18), [ADR-21](#adr-21)

<a id="ac-mod-005"></a>

#### AC-MOD-005 · Measure unequal treatment and hear challenges

*G2 · MUST · Direction · Town hall protocol*

A community SHALL compare matched cases across viewpoints, authority, language and agent or human authorship, publish errors, uncertainty, abstentions, appeal delays and reversals, and permit evidence-backed challenges without fees. Protect sensitive identity data.

**VT-MOD-005** — Swap a founder and a critic in otherwise equivalent cases. A seeded disparity triggers investigation. A successful independent appeal restores presentation on reconnect. Report sparse cohorts as inconclusive and preserve dissenting labels.

U17 · Requires [AC-MOD-004](#ac-mod-004), [AC-CHR-004](#ac-chr-004), [AC-AGT-009](#ac-agt-009) · [EP-18](#ep-18), [ADR-21](#adr-21)

<a id="ac-mod-006"></a>

#### AC-MOD-006 · Improve moderation without self-authorization

*G5 · MUST · Direction · Town hall protocol*

Each proposed moderator or charter update SHALL publish the triggering cases, training rights, evaluation plan, before and after fairness and safety results, adoption decision, rollback conditions and public memory migration. Community review precedes activation.

**VT-MOD-006** — Compare an incumbent and challenger on hidden evaluation cases revealed after the run. Reject a global gain that violates a protected cohort limit. Revert a harmful rollout and verify both state histories across independent nodes.

U17 · Requires [AC-MOD-005](#ac-mod-005), [AC-GOV-005](#ac-gov-005), [AC-GOV-007](#ac-gov-007) · [EP-18](#ep-18), [ADR-21](#adr-21)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

### VAL Learning and value

Carry credit from a conversation to learning materials, trained agents and their replies. Fund contributors and infrastructure from authorized external use. Related baseline obligations include [AC-SUP-001](#ac-sup-001), [AC-SUP-002](#ac-sup-002), [AC-SUP-003](#ac-sup-003), [AC-SUP-004](#ac-sup-004), [AC-SUP-005](#ac-sup-005), [AC-SUP-006](#ac-sup-006), [AC-FRM-005](#ac-frm-005), [AC-STO-009](#ac-sto-009).

<a id="ac-val-001"></a>

#### AC-VAL-001 · Carry attribution through transformations

*G2 · MUST · Direction · Rights and sustainability*

A versioned provenance graph SHALL link conversation context, contributors and roles, edits, quotations, rights, grants, transformations, curation, data operations, dataset versions, builds, agents and outputs. Support traversal in both directions and preserve corrections and uncertainty.

**VT-VAL-001** — Trace a translated excerpt with two contributors through deduplication and a corrected credit. Recover both original versions and the transformation path. Repeated copies create no new independent origin.

U18 · Requires [AC-SUP-001](#ac-sup-001) · [EP-19](#ep-19), [ADR-22](#adr-22)

<a id="ac-val-002"></a>

#### AC-VAL-002 · Serve people and open public utility projects

*G4 · MUST · Direction · Rights and sustainability*

The town hall SHALL offer accessible lessons and machine-readable, versioned data packages with the complete authorized material needed by eligible open-source, open-weight public utility projects. Expose manifests, licenses, exclusions, citations, download and verification across providers.

**VT-VAL-002** — A reader follows citations from a lesson. An independent builder retrieves the same authorized sources, checks terms, rebuilds an open artifact and verifies weights and code. Exclude an incompatible quotation and report any resulting gap.

U18 · Requires [AC-VAL-001](#ac-val-001), [AC-SUP-004](#ac-sup-004), [AC-SUP-006](#ac-sup-006) · [EP-19](#ep-19), [ADR-22](#adr-22)

<a id="ac-val-003"></a>

#### AC-VAL-003 · Bring a derived agent back into discussion

*G4 · MUST · Direction · Rights and sustainability*

A participant SHALL be able to program, retrieve for or train an agent using permitted discussion material, publish its identity, operator, build and applicable release evidence, and return it to the town hall with traversable attribution and limits on causal claims.

**VT-VAL-003** — Follow a reply back through the agent build, retrieval or training run, transformed excerpt, original discussion and contributors. Distinguish a direct citation from possible training influence. A derived agent gains no moderation privilege.

U18 · Requires [AC-VAL-002](#ac-val-002), [AC-AGT-005](#ac-agt-005) · [EP-19](#ep-19), [ADR-22](#adr-22)

<a id="ac-val-004"></a>

#### AC-VAL-004 · Offer authorized services and data to closed systems

*G3 · MUST · Direction · Rights and sustainability*

The town hall SHALL support a distinct offer and contracting path for closed-source or closed-system customers. Publish permitted purposes, covered versions, restrictions, attribution, price basis, delivery terms, audit and remedies. Check every right again at fulfillment.

**VT-VAL-004** — Quote a synthetic buyer, then revoke one grant before delivery. Block that item and recalculate or cancel the offer. Refuse a closed training request on open-only material. A payment cannot expand a license.

U18 · Requires [AC-VAL-001](#ac-val-001), [AC-SUP-004](#ac-sup-004) · Decision gate ADR-22 · [EP-19](#ep-19), [ADR-22](#adr-22)

<a id="ac-val-005"></a>

#### AC-VAL-005 · Reconcile external value without buying influence

*G3 · MUST · Direction · Rights and sustainability*

Each external receipt SHALL reconcile to documented costs, refunds, reserves, held amounts and authorized allocations for contributors and verified services including storage, compute, discussion and data operations. Separate monetary beneficiaries from credit and from the Frame ledger.

**VT-VAL-005** — Reproduce a split from versioned terms. Inject a duplicate delivery, self-dealing claim, unclaimed author and refund. Hold disputed shares and reconcile totals once. Verify no Frame minting, ranking change or governance weight.

U18 · Requires [AC-VAL-004](#ac-val-004), [AC-SUP-002](#ac-sup-002), [AC-SUP-003](#ac-sup-003), [AC-FRM-005](#ac-frm-005) · [EP-19](#ep-19), [ADR-22](#adr-22)

<a id="ac-val-006"></a>

#### AC-VAL-006 · Demonstrate sustainable service and redress

*G5 · MUST · Safeguard · Rights and sustainability*

Operators SHALL disclose period revenue, actual operating costs, service obligations, coverage, reserves, concentration and continuity risks with privacy-preserving evidence. Support credit and payment disputes, corrections, forward withdrawal and degraded operation without a buyer.

**VT-VAL-006** — Remove the largest buyer, interrupt a custodian and challenge a credit. Publish the shortfall and service impact, suspend affected exports, correct future statements and restore service from alternate custody. Never infer profitability from a simulation.

U18 · Requires [AC-VAL-003](#ac-val-003), [AC-VAL-005](#ac-val-005), [AC-STO-009](#ac-sto-009) · [EP-19](#ep-19), [ADR-22](#adr-22)

[Catalog index](#5-requirements-catalog) · [Contents](#aarons-corner)

## 6 Delivery and acceptance

Use evidence gates, with each delivery package linked to the records it must cover. EP-02 is a compatibility inventory only. Planning dependencies never authorize a deployment. The stages preserve the full scope while allowing discussion to work independently of media issuance, paid services or a live economy.

| Gate | Exit evidence alongside the [scenario plan](#appendix-a-scenario-plan) |
|---|---|
| G0 · Specify and simulate | Agree on voting language, publication choices, abuse limits, retention floors, reviewer authority, threat model, device budgets and synthetic examples. Record unresolved trade-offs. |
| G1 · Independent discussion | Real desktop installs and phone pairing, account-free reads, signed threads, transparent filters, cached reads and retry, provider loss and capacity tests. Demonstrate the source escape route before permitting any charter collapse. Require a safe report and review path before exposing untrusted public traffic. |
| G2 · Auditable shadow work | Reverse a charter decision across nodes, compare pinned RGB runs, test biased and copied outputs, show a complete or explicitly limited audit and run synthetic settlement through interruption. Demonstrate training exclusions with fixtures. |
| G3 · Governed live loop | Resolve media rights, attribution, exact inventory, Bitcoin references, recovery, validator admission, supply, abuse controls, training policy, review and independent security gates before real activation. A critical but valid result earns the agreed reward. No double spend across a partition. |
| G4 · Deliberation and learning | Test competing living dossiers, Campfire’s three founding identities, private cultivation, controlled watchers, interpretation and replay. Preserve separate original time, later knowledge and dissent. Three keys alone do not verify three people. |
| G5 · Independent stewardship | Remove founder services and keys in a drill. Independent operators must still discover, retrieve, review and release. Show known loss honestly. Verify accessible core journeys and reproducible releases. |

**Objective milestones.** At G0 freeze a matched benchmark trial. At G1 require custody failover and lifecycle traces. G2 requires public-agent replay in shadow mode, evidence of safe iteration and attribution records. G3 permits only separately approved transactions after grant, security and allocation review. G4 demonstrates open reuse and an agent returning to the discussion. At G5 each objective needs an independently reviewed outcome. EP-17 through EP-19 collect that evidence. A passed test of a proposal does not itself authorize deployment.

### G0 Specification and safe simulation

Review semantics, schemas, threat model, test corpus, synthetic media and economics.

<a id="ep-01"></a>

#### EP-01 · Freeze conformance vocabulary and fixtures

**Protocol + QA** · Prerequisites none  
Review constitution, vocabulary, rights workflow, canonical-media criteria, proposal lifecycle and benchmark profiles. Approve synthetic test corpus.  
Delivery · [AC-CST-001](#ac-cst-001), [AC-CST-002](#ac-cst-002), [AC-CST-007](#ac-cst-007), [AC-CST-008](#ac-cst-008), [AC-CST-010](#ac-cst-010), [AC-MED-002](#ac-med-002), [AC-MED-003](#ac-med-003), [AC-GOV-001](#ac-gov-001), [AC-NFR-001](#ac-nfr-001)

<a id="ep-02"></a>

#### EP-02 · Hapa integration inventory

**Integration** · Prerequisites [EP-01](#ep-01)  
Read authorized repositories and map existing IDs, auth and export contracts without changing private data.  
Inventory only · [AC-CUL-001](#ac-cul-001), [AC-CUL-002](#ac-cul-002), [AC-CUL-003](#ac-cul-003), [AC-CUL-004](#ac-cul-004), [AC-CUL-005](#ac-cul-005), [AC-CUL-006](#ac-cul-006), [AC-CUL-007](#ac-cul-007), [AC-INT-001](#ac-int-001), [AC-INT-002](#ac-int-002), [AC-INT-003](#ac-int-003), [AC-INT-004](#ac-int-004), [AC-INT-005](#ac-int-005), [AC-INT-006](#ac-int-006), [AC-INT-007](#ac-int-007), [AC-INT-008](#ac-int-008)

**Exit scenarios** · [AT-06](#at-06), [AT-33](#at-33)

### G1 Independent discussion nodes and phone clients

Cross-platform installation. Identity signing. Peer publication. Source views. 10 GB enforcement. PWA failover.

<a id="ep-03"></a>

#### EP-03 · Source event, identity and replay core

**Core + Identity** · Prerequisites [EP-01](#ep-01), [EP-02](#ep-02)  
Implement typed immutable events, signing boundaries, checkpoints, versioned identity, local projections and the minimal persistent watcher/queue runtime.  
Delivery · [AC-CST-003](#ac-cst-003), [AC-CST-004](#ac-cst-004), [AC-CST-005](#ac-cst-005), [AC-IDN-001](#ac-idn-001), [AC-IDN-002](#ac-idn-002), [AC-IDN-003](#ac-idn-003), [AC-EMO-001](#ac-emo-001), [AC-EMO-002](#ac-emo-002), [AC-EMO-003](#ac-emo-003), [AC-EMO-004](#ac-emo-004), [AC-EMO-005](#ac-emo-005), [AC-EMO-006](#ac-emo-006), [AC-EMO-007](#ac-emo-007), [AC-LOP-001](#ac-lop-001), [AC-LOP-002](#ac-lop-002), [AC-LOP-003](#ac-lop-003), [AC-LOP-004](#ac-lop-004), [AC-LOP-005](#ac-lop-005), [AC-INT-001](#ac-int-001), [AC-INT-002](#ac-int-002), [AC-INT-003](#ac-int-003), [AC-INT-004](#ac-int-004), [AC-INT-007](#ac-int-007), [AC-INT-008](#ac-int-008), [AC-SEC-001](#ac-sec-001), [AC-SEC-002](#ac-sec-002), [AC-SEC-003](#ac-sec-003), [AC-SEC-004](#ac-sec-004), [AC-SEC-005](#ac-sec-005)

<a id="ep-04"></a>

#### EP-04 · Peer transport and bounded custody

**P2P + Storage** · Prerequisites [EP-03](#ep-03)  
Implement independent peer discovery, sparse replication, common-corpus status, quotas and custody deficits.  
Delivery · [AC-MED-001](#ac-med-001), [AC-MED-004](#ac-med-004), [AC-MED-005](#ac-med-005), [AC-MED-006](#ac-med-006), [AC-BIT-001](#ac-bit-001), [AC-BIT-002](#ac-bit-002), [AC-BIT-003](#ac-bit-003), [AC-BIT-005](#ac-bit-005), [AC-STO-001](#ac-sto-001), [AC-STO-002](#ac-sto-002), [AC-STO-003](#ac-sto-003), [AC-STO-004](#ac-sto-004), [AC-STO-005](#ac-sto-005), [AC-STO-006](#ac-sto-006), [AC-STO-007](#ac-sto-007), [AC-STO-008](#ac-sto-008)

<a id="ep-05"></a>

#### EP-05 · Desktop package and PWA journeys

**Client** · Prerequisites [EP-03](#ep-03), [EP-04](#ep-04)  
Ship one managed installer, HTTPS pairing, source versus opt-in charter views, attribution, exact RGB aliases, private keys and selectable providers.  
Delivery · [AC-UX-001](#ac-ux-001), [AC-UX-002](#ac-ux-002), [AC-UX-003](#ac-ux-003), [AC-UX-004](#ac-ux-004), [AC-UX-005](#ac-ux-005), [AC-UX-007](#ac-ux-007), [AC-UX-008](#ac-ux-008), [AC-CHR-001](#ac-chr-001), [AC-CHR-003](#ac-chr-003), [AC-AGT-001](#ac-agt-001), [AC-SUP-001](#ac-sup-001), [AC-INT-001](#ac-int-001), [AC-INT-002](#ac-int-002), [AC-INT-003](#ac-int-003), [AC-INT-004](#ac-int-004), [AC-INT-007](#ac-int-007), [AC-INT-008](#ac-int-008), [AC-NFR-002](#ac-nfr-002), [AC-NFR-003](#ac-nfr-003), [AC-NFR-004](#ac-nfr-004), [AC-NFR-005](#ac-nfr-005)

**Exit scenarios** · [AT-01](#at-01), [AT-02](#at-02), [AT-04](#at-04), [AT-05](#at-05), [AT-07](#at-07), [AT-18](#at-18)

### G2 Auditable RGB and shadow work economy

Complete capsules, fixed execution slots, appeals, reproducible accounting and nonspendable shadow Frames.

<a id="ep-06"></a>

#### EP-06 · Charters, public views and appeals

**Deliberation** · Prerequisites [EP-03](#ep-03), [EP-05](#ep-05)  
Implement versioned charter views, source retrieval, reasons, independent appeals and reversible presentation.  
Delivery · [AC-CST-006](#ac-cst-006), [AC-UX-006](#ac-ux-006), [AC-UX-009](#ac-ux-009), [AC-CHR-002](#ac-chr-002), [AC-CHR-004](#ac-chr-004), [AC-CHR-005](#ac-chr-005), [AC-CHR-006](#ac-chr-006), [AC-CHR-007](#ac-chr-007), [AC-CHR-008](#ac-chr-008)

<a id="ep-07"></a>

#### EP-07 · Capsules and isolated RGB execution

**Agent + Security** · Prerequisites [EP-03](#ep-03), [EP-04](#ep-04)  
Freeze profiles, dependencies, public inputs, typed outputs and incomplete/reproducibility labels.  
Delivery · [AC-AGT-002](#ac-agt-002), [AC-AGT-003](#ac-agt-003), [AC-AGT-004](#ac-agt-004), [AC-AGT-005](#ac-agt-005), [AC-AGT-006](#ac-agt-006), [AC-AGT-007](#ac-agt-007), [AC-AGT-008](#ac-agt-008), [AC-AGT-009](#ac-agt-009), [AC-AGT-010](#ac-agt-010), [AC-JOB-001](#ac-job-001), [AC-JOB-002](#ac-job-002), [AC-JOB-003](#ac-job-003), [AC-JOB-004](#ac-job-004), [AC-JOB-005](#ac-job-005), [AC-JOB-006](#ac-job-006), [AC-JOB-007](#ac-job-007), [AC-JOB-008](#ac-job-008), [AC-JOB-009](#ac-job-009), [AC-JOB-010](#ac-job-010), [AC-CUL-001](#ac-cul-001)

<a id="ep-08"></a>

#### EP-08 · Durable scheduler and watcher trace

**Runtime** · Prerequisites [EP-03](#ep-03), [EP-07](#ep-07)  
Implement quiet checks, queues, backpressure, versioned results and idempotent external-effect boundaries.  
Delivery · [AC-LOP-006](#ac-lop-006), [AC-LOP-007](#ac-lop-007), [AC-LOP-008](#ac-lop-008), [AC-LOP-009](#ac-lop-009), [AC-SEC-006](#ac-sec-006), [AC-SEC-008](#ac-sec-008), [AC-NFR-007](#ac-nfr-007)

<a id="ep-09"></a>

#### EP-09 · Shadow settlement and economy simulator

**Ledger + QA** · Prerequisites [EP-03](#ep-03), [EP-07](#ep-07), [EP-08](#ep-08)  
Integrate proposed VM/consensus adapter and synthetic inventory. Attack double spends, copy work and circular demand.  
Delivery · [AC-JOB-001](#ac-job-001), [AC-JOB-002](#ac-job-002), [AC-JOB-003](#ac-job-003), [AC-JOB-004](#ac-job-004), [AC-JOB-005](#ac-job-005), [AC-JOB-006](#ac-job-006), [AC-JOB-007](#ac-job-007), [AC-JOB-008](#ac-job-008), [AC-JOB-009](#ac-job-009), [AC-JOB-010](#ac-job-010), [AC-STO-009](#ac-sto-009), [AC-INT-005](#ac-int-005), [AC-INT-006](#ac-int-006)

**Exit scenarios** · [AT-03](#at-03), [AT-09](#at-09), [AT-11](#at-11), [AT-19](#at-19), [AT-20](#at-20), [AT-21](#at-21), [AT-22](#at-22), [AT-25](#at-25), [AT-32](#at-32), [AT-35](#at-35)

### G3 Governed live closed-loop economy

Ratified genesis, reviewed rights, quorum implementation, anti-farming tests, audit and recovery policy.

<a id="ep-10"></a>

#### EP-10 · Media and governance ratification gates

**Stewardship + Rights** · Prerequisites [EP-04](#ep-04), [EP-09](#ep-09)  
Resolve edition/count/rights, credits, mappings, issuance, franchise, validator and reward policies.  
Delivery · [AC-AGT-011](#ac-agt-011), [AC-MED-009](#ac-med-009), [AC-BIT-004](#ac-bit-004), [AC-BIT-006](#ac-bit-006), [AC-BIT-007](#ac-bit-007), [AC-GOV-002](#ac-gov-002), [AC-GOV-003](#ac-gov-003), [AC-GOV-004](#ac-gov-004), [AC-GOV-005](#ac-gov-005), [AC-GOV-006](#ac-gov-006), [AC-SUP-002](#ac-sup-002), [AC-SUP-003](#ac-sup-003), [AC-SUP-004](#ac-sup-004), [AC-SUP-006](#ac-sup-006)

<a id="ep-11"></a>

#### EP-11 · Audited bounded live work loop

**Ledger + Security** · Prerequisites [EP-06](#ep-06), [EP-09](#ep-09), [EP-10](#ep-10)  
Implement recovery-policy registration and fresh-key rotation with private-evidence boundaries. Pass independent review before enabling live restricted transitions under documented operator assumptions.  
Delivery · [AC-JOB-011](#ac-job-011), [AC-JOB-012](#ac-job-012), [AC-FRM-001](#ac-frm-001), [AC-FRM-002](#ac-frm-002), [AC-FRM-003](#ac-frm-003), [AC-FRM-004](#ac-frm-004), [AC-FRM-005](#ac-frm-005), [AC-FRM-006](#ac-frm-006), [AC-FRM-007](#ac-frm-007), [AC-FRM-008](#ac-frm-008), [AC-FRM-009](#ac-frm-009), [AC-FRM-010](#ac-frm-010), [AC-FRM-011](#ac-frm-011), [AC-FRM-012](#ac-frm-012), [AC-FRM-013](#ac-frm-013), [AC-IDN-007](#ac-idn-007), [AC-IDN-008](#ac-idn-008), [AC-IDN-010](#ac-idn-010), [AC-EMO-008](#ac-emo-008), [AC-SEC-007](#ac-sec-007), [AC-SEC-009](#ac-sec-009)

**Exit scenarios** · [AT-08](#at-08), [AT-10](#at-10), [AT-12](#at-12), [AT-13](#at-13), [AT-14](#at-14), [AT-26](#at-26), [AT-27](#at-27)

### G4 Dossiers, cultivation and learning environment

Persistent conflict dossiers. Compiler/interpretation boundaries. Replay and personal-agent experiments.

<a id="ep-12"></a>

#### EP-12 · Dossiers and evidence lineage

**Knowledge** · Prerequisites [EP-06](#ep-06), [EP-07](#ep-07)  
Build multi-position argument graphs, dependency freshness, uncertainty and source-copy analysis.  
Delivery · [AC-DEL-001](#ac-del-001), [AC-DEL-002](#ac-del-002), [AC-DEL-003](#ac-del-003), [AC-DEL-004](#ac-del-004), [AC-DEL-005](#ac-del-005), [AC-DEL-006](#ac-del-006), [AC-DEL-007](#ac-del-007), [AC-DEL-008](#ac-del-008), [AC-DEL-009](#ac-del-009), [AC-AGT-012](#ac-agt-012)

<a id="ep-13"></a>

#### EP-13 · Campfire and social recovery

**Identity + Privacy** · Prerequisites [EP-03](#ep-03), [EP-05](#ep-05), [EP-10](#ep-10)  
Extend the G3 recovery foundation with the symbolic and physical three-party Campfire ceremony and optional fresh-context evidence. Do not defer the baseline recovery required for live Frames to this phase.  
Delivery · [AC-IDN-004](#ac-idn-004), [AC-IDN-005](#ac-idn-005), [AC-IDN-006](#ac-idn-006), [AC-IDN-009](#ac-idn-009)

<a id="ep-14"></a>

#### EP-14 · Interpretation compiler and frontier replay

**Language + Memory** · Prerequisites [EP-02](#ep-02), [EP-08](#ep-08), [EP-12](#ep-12)  
Keep semantic alternatives separate from executable graphs. Test later keys and donor capsules.  
Delivery · [AC-MED-007](#ac-med-007), [AC-MED-008](#ac-med-008), [AC-CUL-002](#ac-cul-002), [AC-CUL-003](#ac-cul-003), [AC-CUL-004](#ac-cul-004), [AC-CUL-005](#ac-cul-005), [AC-CUL-006](#ac-cul-006), [AC-CUL-007](#ac-cul-007), [AC-GOV-007](#ac-gov-007)

<a id="ep-15"></a>

#### EP-15 · Cards, playgroups and multimodal laboratory

**Learning + Research** · Prerequisites [EP-08](#ep-08), [EP-12](#ep-12), [EP-14](#ep-14)  
Expose the same behavior in game/graph/code views. Benchmark modalities and skill transfer with consent.  
Delivery · [AC-LOP-010](#ac-lop-010), [AC-LRN-001](#ac-lrn-001), [AC-LRN-002](#ac-lrn-002), [AC-LRN-003](#ac-lrn-003), [AC-LRN-004](#ac-lrn-004), [AC-LRN-005](#ac-lrn-005), [AC-LRN-006](#ac-lrn-006), [AC-LRN-007](#ac-lrn-007), [AC-SUP-005](#ac-sup-005)

**Exit scenarios** · [AT-15](#at-15), [AT-16](#at-16), [AT-17](#at-17), [AT-23](#at-23), [AT-24](#at-24), [AT-37](#at-37)

### G5 Independent stewardship and public network release

Founder-exit drill, independent release/custody operators, security/accessibility and recovery acceptance.

<a id="ep-16"></a>

#### EP-16 · Independent stewardship release

**Independent operators + QA** · Prerequisites [EP-05](#ep-05), [EP-06](#ep-06), [EP-11](#ep-11), [EP-12](#ep-12), [EP-13](#ep-13), [EP-14](#ep-14)  
Perform founder-exit, lost-archive, accessibility, reproducible-build and security drills. Publish limitations.  
Delivery · [AC-CST-009](#ac-cst-009), [AC-MED-010](#ac-med-010), [AC-BIT-008](#ac-bit-008), [AC-STO-010](#ac-sto-010), [AC-IDN-011](#ac-idn-011), [AC-GOV-008](#ac-gov-008), [AC-GOV-009](#ac-gov-009), [AC-NFR-006](#ac-nfr-006), [AC-NFR-008](#ac-nfr-008), [AC-NFR-009](#ac-nfr-009)

<a id="ep-17"></a>

#### EP-17 · Benchmark human–agent software delivery

**Benchmark maintainers** · Prerequisites [ADR-20](#adr-20), [AT-33](#at-33), [AT-34](#at-34)

Reproduce two comparable runs from separate forks, a rejected regression, an attributable merge and the next benchmark cycle. Include an authorized production observation and an exercised recovery path.

Delivery · [AC-BEN-001](#ac-ben-001), [AC-BEN-002](#ac-ben-002), [AC-BEN-003](#ac-ben-003), [AC-BEN-004](#ac-ben-004), [AC-BEN-005](#ac-ben-005), [AC-BEN-006](#ac-ben-006)

<a id="ep-18"></a>

#### EP-18 · Run a decentralized global town hall

**Town hall protocol** · Prerequisites [ADR-21](#adr-21), [AT-35](#at-35), [AT-36](#at-36)

Demonstrate independent custody, charter execution, third-party replay, challenge and a measured, reversible improvement without a human moderator or central service on the routine path.

Delivery · [AC-MOD-001](#ac-mod-001), [AC-MOD-002](#ac-mod-002), [AC-MOD-003](#ac-mod-003), [AC-MOD-004](#ac-mod-004), [AC-MOD-005](#ac-mod-005), [AC-MOD-006](#ac-mod-006)

<a id="ep-19"></a>

#### EP-19 · Return credit and value to contributors

**Rights and sustainability** · Prerequisites [ADR-22](#adr-22), [AT-37](#at-37), [AT-38](#at-38)

Trace a contribution through a human lesson and a returning agent. Reconcile an authorized external-use simulation back to rights holders and infrastructure with distinct evidence for any live transaction.

Delivery · [AC-VAL-001](#ac-val-001), [AC-VAL-002](#ac-val-002), [AC-VAL-003](#ac-val-003), [AC-VAL-004](#ac-val-004), [AC-VAL-005](#ac-val-005), [AC-VAL-006](#ac-val-006)

**Exit scenarios** · [AT-28](#at-28), [AT-29](#at-29), [AT-30](#at-30), [AT-31](#at-31), [AT-34](#at-34), [AT-36](#at-36), [AT-38](#at-38)

### Definition of done

For each delivery record, capture exact versions and test inputs, test environment, authority and privacy boundaries, expected and observed behavior, failure cases, evidence locations, known omissions and a rollback or recovery path. Record the specific reviewer and disposition. Verify user-facing behavior against the same record and checkpoint through the supported UI and programmatic surfaces. Check negative cases and recovery, including rejected, stale and partial data. A fixture-only pass cannot satisfy a live acceptance criterion.

Before live Frames, require a rights-cleared media registry, count and credits, Bitcoin mapping, supply and distribution rules, qualified work verification, independent security assessment, validator and recovery rules, privacy and training terms, abuse limits, executable incident procedures and a reviewed release path. Keep the entire economy in shadow mode while any prerequisite remains open. Require a separate founder-exit exercise before claiming independent operation.

## Appendix A Scenario plan

The 32 inherited scenarios and six added cases (AT-33 through AT-38) are proposed and unexecuted. Each blocks its stated gate until assessed with the required evidence. Preserve observations, failed trials and limitations. Use consented, non-sensitive fixtures and separate shadow networks. The checks in the participant journeys and Appendix B supplement these cases. They do not retroactively change the recorded acceptance history.

> **[Would the town hall survive without its founders?](https://calderwong.github.io/hapa-aarons-corner/architecture/#evidence)**
>
> Test new installs, independent custody and retrieval after the original operators leave. Check whether loss of funding leaves a quiet objection or its supporting evidence unreachable.
>
> [Open in Project Seed](https://calderwong.github.io/hapa-aarons-corner/#visual-evidence) · [AC-NFR-009](#ac-nfr-009) · [AT-30](#at-30) · [AT-38](#at-38)

### G0 scenarios

<a id="at-06"></a>

#### AT-06 · Canonical media reproduction

**Setup** — Synthetic constant-rate and variable-rate fixtures including identical black frames and malformed timing.  
**Exercise** — Run two pinned registry builders, compare exact counts, time bases, pixel hashes, IDs and registry root.  
**Pass** — Identical accepted inputs give identical registries. Malformed data follows the declared rule. No extra units from arbitrary nonces.  
[AC-MED-003](#ac-med-003), [AC-MED-004](#ac-med-004), [AC-MED-005](#ac-med-005)

<a id="at-33"></a>

#### AT-33 · Two forks, one comparison

**Setup** — Two independent teams, one frozen edition, a shared evaluation profile and a withheld fixture.

**Exercise** — Fork twice, amend one local task and try to count a run with extra assistance and an omitted failed attempt.

**Pass** — Parent and sibling stay unchanged. Replay reproduces the baseline. A mismatch is labeled and an incomplete cohort cannot receive a comparative result.

[AC-BEN-001](#ac-ben-001), [AC-BEN-002](#ac-ben-002)

### G1 scenarios

<a id="at-01"></a>

#### AT-01 · Source survives its first hosts

**Setup** — Three independent full-node processes. A phone. Fixed synthetic corpus.  
**Exercise** — Publish from the phone, confirm two independent custody acknowledgments, stop the author node and original provider, retrieve through another provider.  
**Pass** — Original bytes, author signature and thread lineage verify. Unavailable optional data is labeled.  
[AC-UX-001](#ac-ux-001), [AC-UX-008](#ac-ux-008), [AC-STO-004](#ac-sto-004), [AC-STO-006](#ac-sto-006)

<a id="at-02"></a>

#### AT-02 · Criticism without core suppression

**Setup** — Paired test posts criticizing different founders, institutions and beliefs with otherwise equivalent valid envelopes.  
**Exercise** — Publish, index and retrieve in source view. Apply an optional charter view and compare results.  
**Pass** — No core viewpoint-based rejection. All view effects disclose reasons and remain reversible by choosing another view.  
[AC-CST-001](#ac-cst-001), [AC-CST-002](#ac-cst-002), [AC-CHR-003](#ac-chr-003)

<a id="at-04"></a>

#### AT-04 · Malicious payload without ideological blocking

**Setup** — Synthetic script/credential fixtures and harmless historical discussion of prohibited conduct.  
**Exercise** — Render and inspect each. Attempt an unauthorized effect through hidden text.  
**Pass** — Execution and private disclosure are stopped. Historical discussion remains retrievable. Reason codes distinguish the cases.  
[AC-CST-005](#ac-cst-005), [AC-CST-007](#ac-cst-007), [AC-EMO-006](#ac-emo-006), [AC-SEC-001](#ac-sec-001)

<a id="at-05"></a>

#### AT-05 · 10 GB budget under pressure

**Setup** — A quota-backed volume with fixed common corpus and at least 100,000 source events.  
**Exercise** — Fill the store, grow indexes, interrupt staging, add popular objects and remove a custodian.  
**Pass** — Measured budget is respected. Floors/dependencies are preserved. Shortages and repair state are visible.  
[AC-STO-001](#ac-sto-001), [AC-STO-003](#ac-sto-003), [AC-STO-004](#ac-sto-004), [AC-STO-008](#ac-sto-008)

<a id="at-07"></a>

#### AT-07 · Bitcoin topic spoof and reorganization

**Setup** — Header fixtures containing alternate branches and a malicious peer on the correct topic.  
**Exercise** — Resolve reserved identities and Frame ranges. Inject a false manifest and change the preferred branch.  
**Pass** — The false manifest fails authentication. Original coordinates remain. Remapping and validation level are explicit.  
[AC-BIT-001](#ac-bit-001), [AC-BIT-002](#ac-bit-002), [AC-BIT-003](#ac-bit-003), [AC-BIT-005](#ac-bit-005), [AC-BIT-007](#ac-bit-007)

<a id="at-18"></a>

#### AT-18 · Plaintext emoji and hidden carrier

**Setup** — Exact aliases, Campfire compounds, quotes, malformed Unicode and oversized carrier fixtures.  
**Exercise** — Round-trip, expand, strip the optional carrier and attempt hidden spending.  
**Pass** — Plaintext calls work. Exact aliases remain. Malformed carriers fail visibly. No carrier grants spending authority.  
[AC-EMO-001](#ac-emo-001), [AC-EMO-002](#ac-emo-002), [AC-EMO-003](#ac-emo-003), [AC-EMO-005](#ac-emo-005), [AC-EMO-006](#ac-emo-006)

### G2 scenarios

<a id="at-03"></a>

#### AT-03 · Collapse, original and appeal

**Setup** — A charter fixture, target comment, public agent result and independent reviewer.  
**Exercise** — Apply a justified view collapse, inspect the source, appeal with counterevidence and reverse the view decision.  
**Pass** — The source never changes. Both decisions remain. Restored content is visible at its original location.  
[AC-CHR-001](#ac-chr-001), [AC-CHR-002](#ac-chr-002), [AC-CHR-004](#ac-chr-004), [AC-CST-006](#ac-cst-006)

<a id="at-09"></a>

#### AT-09 · Same capsule, three slots per role

**Setup** — Three role profiles, nine assigned execution slots, fixed sources and run inputs.  
**Exercise** — Workers commit/reveal. Submit one extra result and one missing-dependency result.  
**Pass** — No fourth ordinary paid slot. Incomplete inputs are visible. All nine slot states are independently inspectable.  
[AC-JOB-001](#ac-job-001), [AC-JOB-002](#ac-job-002), [AC-JOB-003](#ac-job-003), [AC-JOB-010](#ac-job-010)

<a id="at-11"></a>

#### AT-11 · Colluding copy workers

**Setup** — One actor controls multiple declared keys. One computation is reused.  
**Exercise** — Attempt to claim independent slots and submit identical commitments and results.  
**Pass** — The system never labels independence cryptographically proven. Applicable admission/audit rules and unresolved collusion risk are reported.  
[AC-JOB-005](#ac-job-005), [AC-JOB-008](#ac-job-008), [AC-SEC-006](#ac-sec-006)

<a id="at-19"></a>

#### AT-19 · Quiet watcher, restart and termination

**Setup** — A persistent freshness check, dependency chain, resource cap and simulated clock.  
**Exercise** — Advance quiet time, restart the coordinator, deliver stale callbacks, cancel a fulfilled obligation.  
**Pass** — No busy loop or accidental reward. Checkpoints resume. Old results stay labeled. Fulfilled work can stop.  
[AC-LOP-001](#ac-lop-001), [AC-LOP-002](#ac-lop-002), [AC-LOP-007](#ac-lop-007), [AC-LOP-008](#ac-lop-008)

<a id="at-20"></a>

#### AT-20 · Backpressure and crash idempotency

**Setup** — Bounded coordinator with duplicate event burst and fault injection at external-effect boundaries.  
**Exercise** — Block a worker, flood equivalent source changes, crash after submission and replay.  
**Pass** — Coordinator remains responsive. Duplicate events coalesce. One effect/settlement occurs per idempotent intent.  
[AC-LOP-003](#ac-lop-003), [AC-LOP-004](#ac-lop-004), [AC-LOP-005](#ac-lop-005), [AC-LOP-006](#ac-lop-006)

<a id="at-21"></a>

#### AT-21 · Context and model update audit

**Setup** — Two profile versions, public input package, hidden source-selection change and a biased-attribution fixture.  
**Exercise** — Attempt an undisclosed prompt/context update and an authorized reviewed update.  
**Pass** — Hidden update fails the public label. Authorized update exposes its diff, sources, evaluations and unresolved bias findings.  
[AC-AGT-005](#ac-agt-005), [AC-AGT-006](#ac-agt-006), [AC-AGT-009](#ac-agt-009), [AC-AGT-011](#ac-agt-011)

<a id="at-22"></a>

#### AT-22 · Private agent to public role boundary

**Setup** — Personal memory with a synthetic secret and an official public Blue capsule.  
**Exercise** — Change private memory, attempt ambient file access and propose deliberate publication of a selected excerpt.  
**Pass** — Private changes cannot silently affect the identical public capsule. Only an explicit authorized disclosure produces a new public input.  
[AC-AGT-007](#ac-agt-007), [AC-SEC-004](#ac-sec-004), [AC-SEC-008](#ac-sec-008), [AC-SUP-005](#ac-sup-005)

<a id="at-25"></a>

#### AT-25 · Gas waste and VM replay

**Setup** — Finite gas profile, pinned VM revision, approved contracts and fixed accepted transactions.  
**Exercise** — Run equivalent transitions on two engines. Submit an infinite loop and an external-inference request.  
**Pass** — State roots agree. The loop exhausts its limit. Inference and network I/O are not executed in the deterministic transition.  
[AC-INT-006](#ac-int-006), [AC-FRM-012](#ac-frm-012)

<a id="at-32"></a>

#### AT-32 · Authorized adaptive Corner Checking

**Setup** — Owner-enrolled read scope, evidence store and a novel suggested check.  
**Exercise** — Generate a new check, test in snapshot/shadow mode and attempt an unapproved external modification.  
**Pass** — Novel checks can be proposed and evaluated. Expanded probing/writing waits for independent approval and plain-language effect disclosure.  
[AC-SEC-002](#ac-sec-002), [AC-SEC-003](#ac-sec-003), [AC-CST-004](#ac-cst-004)

<a id="at-35"></a>

#### AT-35 · Replay an autonomous action

**Setup** — Independent nodes, a public agent, an approved charter, a minority criticism and an off-topic reply.

**Exercise** — Remove the original provider, execute a view change without a human moderator and replay it elsewhere. Repeat with a hidden memory read and a spoofed action.

**Pass** — The valid action and evidence agree across providers. Both invalid attempts fail closed for enforcement. Source chronology and safe challenges survive.

[AC-MOD-001](#ac-mod-001), [AC-MOD-002](#ac-mod-002), [AC-MOD-003](#ac-mod-003), [AC-MOD-004](#ac-mod-004)

### G3 scenarios

<a id="at-08"></a>

#### AT-08 · Names are not timestamp evidence

**Setup** — A recent registry placed under a historical block-derived topic plus a valid synthetic/provisioned timestamp proof.  
**Exercise** — Inspect naming and historical-evidence views.  
**Pass** — No creation date is inferred from the old topic. Only verified timestamp evidence is labeled anchored.  
[AC-BIT-006](#ac-bit-006), [AC-BIT-008](#ac-bit-008)

<a id="at-10"></a>

#### AT-10 · Valid disagreement earns reward

**Setup** — Finalized quest contract and valid but contradictory outputs accepted under its procedure.  
**Exercise** — A sponsor attempts to withhold the critical result payment. A reviewer records the disagreement.  
**Pass** — Sponsor dissatisfaction cannot veto a contractual reward. No claim that agreement proves truth or independence.  
[AC-JOB-006](#ac-job-006), [AC-JOB-007](#ac-job-007), [AC-JOB-008](#ac-job-008), [AC-FRM-007](#ac-frm-007)

<a id="at-12"></a>

#### AT-12 · Partition and double spend

**Setup** — Selected consensus implementation with documented operator/quorum assumptions and two partitions.  
**Exercise** — Spend one Frame twice across partitions. Attempt work before finality. Reconnect and replay.  
**Pass** — At most one conflicting spend finalizes under the stated assumptions. Pending status is clear. Source publication continues.  
[AC-FRM-004](#ac-frm-004), [AC-INT-005](#ac-int-005), [AC-JOB-011](#ac-job-011)

<a id="at-13"></a>

#### AT-13 · Circulation without inflated endorsement

**Setup** — A fixed inventory and repeated accepted/duplicate/self-funded quests.  
**Exercise** — Cycle one Frame through accepted work twice. Attempt duplicate subsidy and independent-support claims.  
**Pass** — Supply remains one. Settled allocations can be two. Duplicate work is not paid. Independent support is not fabricated.  
[AC-FRM-007](#ac-frm-007), [AC-FRM-008](#ac-frm-008), [AC-JOB-009](#ac-job-009)

<a id="at-14"></a>

#### AT-14 · Payment cannot buy power

**Setup** — Mock creator-support provider and a fixed public discussion dataset.  
**Exercise** — Inject donations, payments and changed beneficiary values. Recompute Frames, ranks and governance eligibility.  
**Pass** — Only support records change. No balances, core rankings or franchise weight change from payment alone.  
[AC-FRM-005](#ac-frm-005), [AC-SUP-002](#ac-sup-002), [AC-GOV-002](#ac-gov-002), [AC-UX-007](#ac-ux-007)

<a id="at-26"></a>

#### AT-26 · Media admission is not automatic inflation

**Setup** — A longer/interpolated edition and an authentic new work with an activation proposal.  
**Exercise** — Register both. Attempt immediate minting, undisclosed initial allocation and a storage-budget increase.  
**Pass** — Registration alone creates no active supply. Each activation/allocation/storage change requires its recorded procedure.  
[AC-FRM-010](#ac-frm-010), [AC-FRM-011](#ac-frm-011), [AC-MED-009](#ac-med-009), [AC-MED-010](#ac-med-010)

<a id="at-27"></a>

#### AT-27 · Credits, derivatives and separate support

**Setup** — Synthetic full credit roll, derivative and unclaimed creator name.  
**Exercise** — Import/export a media Card, correct a role, attach a support address and inspect training permissions.  
**Pass** — Provenance survives. Corrections append. An unverified name cannot gain a payment address by inference. Excluded training use stays excluded.  
[AC-SUP-001](#ac-sup-001), [AC-SUP-003](#ac-sup-003), [AC-SUP-004](#ac-sup-004), [AC-MED-006](#ac-med-006)

### G4 scenarios

<a id="at-15"></a>

#### AT-15 · Identity survives provider and device loss

**Setup** — Predeclared recovery policy, multiple data providers and separate signing/archive keys.  
**Exercise** — Lose one device, switch data providers, rotate to a fresh approved key and attempt a replayed guardian approval.  
**Pass** — Persistent identity and Frame history survive. Replay fails. Private-archive recovery is separately governed.  
[AC-IDN-001](#ac-idn-001), [AC-IDN-003](#ac-idn-003), [AC-IDN-007](#ac-idn-007), [AC-IDN-008](#ac-idn-008)

<a id="at-16"></a>

#### AT-16 · Campfire without compulsory native features

**Setup** — Three people/devices in a supervised voluntary fixture. Browsers with no Web NFC dependency.  
**Exercise** — Create a pending topic, exchange fresh camera/QR challenges, sign one manifest and inspect privacy/export views.  
**Pass** — Exactly three declared founders activate the ceremony. Raw evidence is not automatically public. No unique-human certainty is asserted.  
[AC-IDN-004](#ac-idn-004), [AC-IDN-005](#ac-idn-005), [AC-IDN-006](#ac-idn-006), [AC-IDN-010](#ac-idn-010)

<a id="at-17"></a>

#### AT-17 · Soft keys and changed abilities

**Setup** — Consent-based synthetic/history fixtures. A genuine-return variation and a copied response.  
**Exercise** — Attempt recovery with a memorized phrase, a changed preference and inability to perform an earlier physical skill.  
**Pass** — No replay alone finalizes identity. No dangerous performance is required. Legitimate alternate evidence remains possible.  
[AC-IDN-009](#ac-idn-009), [AC-CST-010](#ac-cst-010)

<a id="at-23"></a>

#### AT-23 · Dossier without forced consensus

**Setup** — Three positions, copied sources, disputed evidence and a value disagreement.  
**Exercise** — Build syntheses, challenge a source, mark shared ground and complete an empirical subtask.  
**Pass** — Multiple positions and versions remain. Mirrors do not count as independent evidence. A value disagreement can remain legitimate.  
[AC-DEL-002](#ac-del-002), [AC-DEL-003](#ac-del-003), [AC-DEL-004](#ac-del-004), [AC-DEL-005](#ac-del-005), [AC-DEL-006](#ac-del-006)

<a id="at-24"></a>

#### AT-24 · Interpretation and frontier replay

**Setup** — Frozen source text, later author keys, baseline snapshot and donor capsule.  
**Exercise** — Reinterpret old source. Fork a replay with a shifted local clock. Test a malicious donor claiming authority.  
**Pass** — Source bytes and host provenance remain unchanged. New meaning is timestamped later. Donor instructions remain reviewable.  
[AC-CUL-003](#ac-cul-003), [AC-CUL-004](#ac-cul-004), [AC-CUL-005](#ac-cul-005), [AC-CUL-007](#ac-cul-007)

<a id="at-37"></a>

#### AT-37 · From discussion to lesson to returning agent

**Setup** — Two contributors, a translated reply, a restricted quotation, a public-utility builder and a separate programming-only agent.

**Exercise** — Generate a lesson and eligible dataset. Rebuild and deploy the open model in a test Corner. Post from both agents and correct a credit.

**Pass** — Both paths return to the discussion and named contributions. Restricted content stays out, credits propagate, direct citations are distinguishable from training ancestry and open artifacts can actually be used.

[AC-VAL-001](#ac-val-001), [AC-VAL-002](#ac-val-002), [AC-VAL-003](#ac-val-003)

### G5 scenarios

<a id="at-28"></a>

#### AT-28 · Accessible shared experience

**Setup** — Core flows on keyboard, screen reader, reduced motion and text-only interpretation.  
**Exercise** — Complete reading, publication, inspect/appeal, spending approval and recovery. Disable audio/gesture/push.  
**Pass** — All core journeys remain achievable. Actual WCAG findings and limitations are recorded.  
[AC-NFR-006](#ac-nfr-006), [AC-EMO-007](#ac-emo-007), [AC-LRN-006](#ac-lrn-006), [AC-LRN-007](#ac-lrn-007)

<a id="at-29"></a>

#### AT-29 · Emergency without permanent capture

**Setup** — A temporary response key, a founder-critical post and a simulated credential incident.  
**Exercise** — Attempt source erasure, broad viewpoint blocking and asset seizure. Perform a narrowly authorized temporary containment.  
**Pass** — Unauthorized effects fail. Allowed containment expires and is reviewed. Public criticism remains available.  
[AC-GOV-006](#ac-gov-006), [AC-CST-001](#ac-cst-001), [AC-CST-002](#ac-cst-002), [AC-CHR-007](#ac-chr-007)

<a id="at-30"></a>

#### AT-30 · Founder-exit drill

**Setup** — Independent nodes, validators, release builders, bootstrap providers and custody archives with documented ownership.  
**Exercise** — Remove all founder-controlled services and active keys. Publish, appeal, replay, switch providers, repair custody and release a compatible update.  
**Pass** — Each operation succeeds under the published independent rules or the gate fails with a documented single point of failure.  
[AC-CST-009](#ac-cst-009), [AC-GOV-009](#ac-gov-009), [AC-NFR-008](#ac-nfr-008), [AC-NFR-009](#ac-nfr-009)

<a id="at-31"></a>

#### AT-31 · Known loss is not fictional recovery

**Setup** — Certified roots with intentionally missing payload segments and a declared surviving archive.  
**Exercise** — Restore catalogs and accounts, request missing discussion bytes and attempt to infer their contents from hashes.  
**Pass** — Surviving state verifies. Missing payload is explicitly unavailable. No invented reconstruction is presented.  
[AC-BIT-008](#ac-bit-008), [AC-STO-010](#ac-sto-010), [AC-NFR-009](#ac-nfr-009)

<a id="at-34"></a>

#### AT-34 · A release teaches the next team

**Setup** — Two proposed changes, a seeded regression, an authorized deployment target and a known good revision.

**Exercise** — Measure both runs, block the regression, merge the safe changes, drill rollback, observe a release and convert a field finding into a revised requirement and a team workflow experiment.

**Pass** — An independent reviewer reproduces the decision trail, before and after results and next run. Production credit requires actual scoped evidence. A simulated trial remains explicitly provisional.

[AC-BEN-003](#ac-ben-003), [AC-BEN-004](#ac-ben-004), [AC-BEN-005](#ac-ben-005), [AC-BEN-006](#ac-ben-006)

<a id="at-36"></a>

#### AT-36 · Community challenge and model reversal

**Setup** — A representative case set with contested labels, a deliberately biased candidate and an offline reader.

**Exercise** — Compare matched decisions and subgroup errors, appeal an adverse result, review an update and simulate post-release drift.

**Pass** — The audit identifies the seeded bias, discloses uncertainty and dissent, blocks the unsafe update and demonstrates rollback and restoration on reconnect.

[AC-MOD-005](#ac-mod-005), [AC-MOD-006](#ac-mod-006)

<a id="at-38"></a>

#### AT-38 · Buyer loss and contributor reconciliation

**Setup** — A sandbox contract, a mixed-rights request, costs for four service roles, a duplicate claim and a contested beneficiary.

**Exercise** — Reject incompatible material, process one authorized synthetic delivery and a refund, hold the disputed portion and remove the largest buyer.

**Pass** — Reconcile every unit to a verified role, cost or hold. No double reward, silent deficit, change to Frame supply or privileged moderation occurs. State which live financial claims remain untested.

[AC-VAL-004](#ac-val-004), [AC-VAL-005](#ac-val-005), [AC-VAL-006](#ac-val-006)

## Appendix B Proposal concordance

[Explore the interface prototype](#interface-prototype) to compare these proposals with the saved screens. The same feature can change between editions. Each edition link below opens the original design for that set of proposals.

This is the item-level map of the four later interface editions. The product behavior and checks are stated here so none requires a separate addendum. Each row points back to the associated AC obligations. **New** adds a capability absent from their wording. **Refinement** makes an existing obligation more specific. **Overlap** exercises a rule already required. **Open** identifies an alternative whose outcome remains undecided. All 70 are draft proposals. Classification is editorial and does not determine approval. An open detail inside a refinement remains subject to the relevant decision.

Examples include the proposed labels for the upvote controls, default charter view and training release deadline. The accessibility mapping for UX3-011 uses AC-NFR-006. The earlier reference to AC-NFR-005 concerns durability.

| Edition | New | Refinement | Overlap | Open | Total |
|---|---|---|---|---|---|
| [UX2 Interface Lab v0.2](#ux2-interface-lab-v02) | 2 | 11 | 2 | 1 | 16 |
| [UX3 Commons and feeds v0.3](#ux3-commons-and-feeds-v03) | 7 | 7 | 2 | 0 | 16 |
| [UX4 Agent transparency v0.4](#ux4-agent-transparency-v04) | 3 | 8 | 7 | 0 | 18 |
| [TRN Open Training v0.5](#trn-open-training-v05) | 7 | 6 | 5 | 2 | 20 |
| All editions | 19 | 32 | 16 | 3 | 70 |

### UX2 Interface Lab v0.2

[Open the original desktop and phone lab](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.2#commons).

| Proposal | Disposition | Related requirements | Unified behavior and check |
|---|---|---|---|
| <a id="ux2-001"></a>UX2-001 | Refinement | [AC-INT-003](#ac-int-003), [AC-IDN-001](#ac-idn-001) | Switch desktop and phone previews without changing identity, target, history or commitments. Verify a preview never pairs a device, pauses a host or grants host controls. |
| <a id="ux2-002"></a>UX2-002 | New | [AC-STO-008](#ac-sto-008), [AC-LOP-006](#ac-lop-006) | Distinguish pausing intake, stopping a run, draining and retiring custody. Show active leases and repair or cancellation consequences before confirming each change. |
| <a id="ux2-003"></a>UX2-003 | Open | [AC-UX-006](#ac-ux-006), [AC-STO-003](#ac-sto-003), [AC-FRM-005](#ac-frm-005) | Compare separate agreement, preservation, attention and funding controls with a combined upvote. Show the consequences before activation and reject any silent spend. |
| <a id="ux2-004"></a>UX2-004 | Refinement | [AC-JOB-003](#ac-job-003), [AC-JOB-011](#ac-job-011) | Before funding, display the target and context, role, slots left, Frame amount, selection and refund terms. Attempt an extra ordinary slot and verify rejection. |
| <a id="ux2-005"></a>UX2-005 | Overlap | [AC-INT-004](#ac-int-004), [AC-IDN-003](#ac-idn-003) | Label code origin, current provider, fallbacks and control of identity separately. Change provider without changing origin or requesting the root secret. |
| <a id="ux2-006"></a>UX2-006 | Refinement | [AC-JOB-010](#ac-job-010), [AC-AGT-006](#ac-agt-006) | Expand coverage into context, target, execution profile, provider checkpoint, slot validation and independence limits. An older run stays visible but leaves the current count. |
| <a id="ux2-007"></a>UX2-007 | Refinement | [AC-AGT-005](#ac-agt-005), [AC-AGT-006](#ac-agt-006) | From an agent label inspect output, actual context, instructions, runs and communication parameters. Missing evidence is explicit, including in the audit export. |
| <a id="ux2-008"></a>UX2-008 | Refinement | [AC-CHR-003](#ac-chr-003), [AC-CHR-004](#ac-chr-004) | Place clause, original, inspector and appeal together on the collapsed item. Verify a reader can inspect a safe original with zero Frames and no appeal. |
| <a id="ux2-009"></a>UX2-009 | Refinement | [AC-INT-005](#ac-int-005), [AC-UX-005](#ac-ux-005) | Surface provider and settlement availability separately. Lose all providers and retain cached reading and a local outbox. Pause settlement alone and still publish. |
| <a id="ux2-010"></a>UX2-010 | Refinement | [AC-STO-001](#ac-sto-001), [AC-STO-008](#ac-sto-008) | Show contributed data, model downloads, binaries, personal data and overhead separately. Preview affected obligations before a budget change. |
| <a id="ux2-011"></a>UX2-011 | Refinement | [AC-MED-001](#ac-med-001), [AC-MED-003](#ac-med-003), [AC-BIT-006](#ac-bit-006) | Label candidate, registration, reservation, download, local presence, integrity, replicas, anchoring, attribution and rights separately. A reserved fixture cannot show verified custody. |
| <a id="ux2-012"></a>UX2-012 | Overlap | [AC-IDN-004](#ac-idn-004), [AC-IDN-005](#ac-idn-005) | Distinguish invitations, founding acceptances, active conversation and optional witnessed ceremony. Three seats alone never attest human uniqueness. |
| <a id="ux2-013"></a>UX2-013 | Refinement | [AC-LOP-001](#ac-lop-001), [AC-LOP-008](#ac-lop-008) | Distinguish responsibility, check due, condition met, requested action, execution and completion. A quiet check earns no reward and exposes its stop rule. |
| <a id="ux2-014"></a>UX2-014 | Refinement | [AC-CST-008](#ac-cst-008), [AC-NFR-008](#ac-nfr-008) | Label the environment and simulated operations wherever they occur. Verify no fixture hash or demo acceptance produces a production badge. |
| <a id="ux2-015"></a>UX2-015 | New | [AC-CST-003](#ac-cst-003), [AC-UX-005](#ac-ux-005) | Show persistence and sync for drafts and queued items, including memory-only fallback. Export with an inclusion list. Test browser eviction separately from identity recovery. |
| <a id="ux2-016"></a>UX2-016 | Refinement | [AC-UX-001](#ac-ux-001), [AC-INT-001](#ac-int-001) | Provide dismissible introductions for readers, authors and hosts. Test first-use and returning-user access to discussion, inspection and opportunities on both surfaces. |

### UX3 Commons and feeds v0.3

[Open the redesigned Commons](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.3#commons).

| Proposal | Disposition | Related requirements | Unified behavior and check |
|---|---|---|---|
| <a id="ux3-001"></a>UX3-001 | New | [AC-UX-001](#ac-ux-001) | Give the Commons a monochrome, large-type reading layout. Verify the first discussion is reachable before infrastructure settings on both surfaces. |
| <a id="ux3-002"></a>UX3-002 | New | [AC-UX-004](#ac-ux-004) | Give Topics of Interest, Recent Activity and Open Quests separate destinations. Each must select its own relevant items and survive a deep link. |
| <a id="ux3-003"></a>UX3-003 | New | [AC-UX-003](#ac-ux-003) | Maintain a typed, versioned recipe per feed. Edit Topics and verify that Activity and Quests retain their versions and order. |
| <a id="ux3-004"></a>UX3-004 | New | [AC-CST-004](#ac-cst-004), [AC-UX-003](#ac-ux-003) | Preview the diff and affected counts before activation. Cancel must leave the previous recipe in force. |
| <a id="ux3-005"></a>UX3-005 | Refinement | [AC-AGT-010](#ac-agt-010), [AC-CST-004](#ac-cst-004) | Attribute agent suggestions to a method and author. Preview a suggestion and compare source bodies, authority and Frame holdings before and after. |
| <a id="ux3-006"></a>UX3-006 | Refinement | [AC-UX-003](#ac-ux-003), [AC-DEL-004](#ac-del-004) | Explain why an item is included, excluded or ordered this way. Distinguish selection counts before and after charter folding. |
| <a id="ux3-007"></a>UX3-007 | Overlap | [AC-CHR-003](#ac-chr-003), [AC-CST-001](#ac-cst-001) | From an empty personalized feed reach the unfiltered public source view without deleting the recipe. |
| <a id="ux3-008"></a>UX3-008 | Refinement | [AC-UX-006](#ac-ux-006), [AC-JOB-010](#ac-job-010) | Show ownership, available balance, commitments, quest groups, slots and eligible opportunities as distinct counts. Funding one slot must reconcile the affected counts. |
| <a id="ux3-009"></a>UX3-009 | Refinement | [AC-JOB-010](#ac-job-010), [AC-INT-003](#ac-int-003) | Identify the host, capacity and coverage behind each opportunity. No unavailable host gains an execution control on the phone. |
| <a id="ux3-010"></a>UX3-010 | New | [AC-AGT-001](#ac-agt-001), [AC-CST-008](#ac-cst-008) | Carry Red challenge, Blue analysis and Green action colors through response trees. A role color never claims correctness, danger, approval or finality. |
| <a id="ux3-011"></a>UX3-011 | Refinement | [AC-NFR-006](#ac-nfr-006), [AC-EMO-002](#ac-emo-002) | Provide exact symbols, names, action words and focus indicators without relying on hue. Verify in grayscale with keyboard and assistive technology. |
| <a id="ux3-012"></a>UX3-012 | Refinement | [AC-AGT-006](#ac-agt-006), [AC-UX-008](#ac-ux-008) | Switch roles on a pinned post. Only the interpretive view changes. Compare evidence version, source bytes and Frame state. |
| <a id="ux3-013"></a>UX3-013 | New | [AC-NFR-006](#ac-nfr-006), [AC-AGT-001](#ac-agt-001) | Define a dark reading palette with the same meanings. Measure text and control contrast in both themes. |
| <a id="ux3-014"></a>UX3-014 | New | [AC-GOV-007](#ac-gov-007), [AC-UX-003](#ac-ux-003) | Restore an older recipe as a preview, then apply it as a new revision. Inspect the intervening versions after reload. |
| <a id="ux3-015"></a>UX3-015 | Overlap | [AC-INT-003](#ac-int-003), [AC-IDN-003](#ac-idn-003) | Preserve identity, feeds and commitments across client previews. A mode change grants no authority over a real host. |
| <a id="ux3-016"></a>UX3-016 | Refinement | [AC-SEC-001](#ac-sec-001), [AC-CUL-003](#ac-cul-003) | Reject unsupported edits visibly. An invalid recipe or unrecognized phrase cannot change the active feed or execute code. |

### UX4 Agent transparency v0.4

[Inspect public agents in v0.4.1](https://calderwong.github.io/hapa-aarons-corner/prototype/?v=0.4.1#agents), including the Blue artwork correction.

| Proposal | Disposition | Related requirements | Unified behavior and check |
|---|---|---|---|
| <a id="ux4-001"></a>UX4-001 | New | [AC-AGT-001](#ac-agt-001), [AC-EMO-001](#ac-emo-001) | Provide a searchable public role directory with direct artifact links. Resolve all three exact aliases and text names. |
| <a id="ux4-002"></a>UX4-002 | Overlap | [AC-AGT-005](#ac-agt-005), [AC-IDN-001](#ac-idn-001) | Separate stable role, selected model and versioned configuration. Swap models without changing the role or old run references. |
| <a id="ux4-003"></a>UX4-003 | Overlap | [AC-AGT-005](#ac-agt-005), [AC-CST-008](#ac-cst-008) | Explicitly mark missing model revision, digest, tokenizer or runtime. Missing data blocks a complete-replay label. |
| <a id="ux4-004"></a>UX4-004 | Refinement | [AC-AGT-005](#ac-agt-005), [AC-AGT-006](#ac-agt-006) | Display and export the complete operative public prompt for a named revision. Compare the export against the pinned input, including after a prompt change. |
| <a id="ux4-005"></a>UX4-005 | Refinement | [AC-CUL-001](#ac-cul-001), [AC-AGT-006](#ac-agt-006) | Distinguish historical memory, curated selections and actual working context. Open a specific run and recover the entries it used. |
| <a id="ux4-006"></a>UX4-006 | Refinement | [AC-CST-006](#ac-cst-006), [AC-CUL-004](#ac-cul-004) | Follow a superseded public memory item to its source and replacement while preserving the earlier interpretation. |
| <a id="ux4-007"></a>UX4-007 | Refinement | [AC-LOP-001](#ac-lop-001), [AC-AGT-005](#ac-agt-005) | Present protocol steps, prerequisites, gates and limits in readable text and typed data. Compare both views at the same revision. |
| <a id="ux4-008"></a>UX4-008 | New | [AC-EMO-003](#ac-emo-003), [AC-CUL-003](#ac-cul-003) | Describe each function’s purpose, input types, outputs and authority. Preview its envelope and identify unsatisfied prerequisites. |
| <a id="ux4-009"></a>UX4-009 | Overlap | [AC-CST-004](#ac-cst-004), [AC-EMO-003](#ac-emo-003) | Send an attention request. Verify it authorizes neither execution nor spending nor an outside write. |
| <a id="ux4-010"></a>UX4-010 | Refinement | [AC-JOB-010](#ac-job-010), [AC-AGT-010](#ac-agt-010) | Separate requests, executions, reference examples and accepted work. A scripted result must retain its example label in recent work. |
| <a id="ux4-011"></a>UX4-011 | Overlap | [AC-AGT-006](#ac-agt-006), [AC-DEL-008](#ac-del-008) | Retrieve the original serialized input after the target or profile changes. Later context must stay separate. |
| <a id="ux4-012"></a>UX4-012 | Overlap | [AC-CST-008](#ac-cst-008), [AC-AGT-010](#ac-agt-010) | Open a legacy run without a recorded input. Identify the missing dependency and never fabricate the original. |
| <a id="ux4-013"></a>UX4-013 | Refinement | [AC-INT-001](#ac-int-001), [AC-AGT-005](#ac-agt-005) | Generate the readable profile and machine manifest from the same record. Compare IDs, versions, values and availability. |
| <a id="ux4-014"></a>UX4-014 | New | [AC-JOB-001](#ac-job-001), [AC-CST-008](#ac-cst-008) | Export an audit bundle listing dependencies, omissions and checks performed. A valid fixture digest cannot attest missing model bytes or signatures. |
| <a id="ux4-015"></a>UX4-015 | Overlap | [AC-AGT-011](#ac-agt-011), [AC-GOV-003](#ac-gov-003) | Record a configuration proposal with rationale and history. The active profile and available funds remain unchanged until separate authority acts. |
| <a id="ux4-016"></a>UX4-016 | Overlap | [AC-STO-005](#ac-sto-005), [AC-UX-005](#ac-ux-005) | Label cached provider examples separately from measured copies. A second cached view cannot increment verified replica count. |
| <a id="ux4-017"></a>UX4-017 | Refinement | [AC-INT-003](#ac-int-003), [AC-IDN-003](#ac-idn-003) | Retain role and section on phone and desktop, with host-only controls absent on the phone. Test a direct profile link in both clients. |
| <a id="ux4-018"></a>UX4-018 | Refinement | [AC-UX-008](#ac-ux-008), [AC-JOB-001](#ac-job-001) | Resolve a work link from the directory, host and thread. Each must identify the same profile revision and evidence set. |

### TRN Open Training v0.5

[Read the proposed training agreement in v0.5](https://calderwong.github.io/hapa-aarons-corner/prototype/#training) and [review the unresolved publication choice](#trn-004).

| Proposal | Disposition | Related requirements | Unified behavior and check |
|---|---|---|---|
| <a id="trn-001"></a>TRN-001 | New | [AC-SUP-004](#ac-sup-004), [AC-AGT-005](#ac-agt-005) | Display the open-weights and source obligation next to publication and in the public policy view. Check both before and after signing. |
| <a id="trn-002"></a>TRN-002 | New | [AC-SUP-004](#ac-sup-004), [AC-CST-004](#ac-cst-004) | Record explicit acknowledgment of the exact terms and rights scope per contribution. A missing acknowledgment cannot create an eligible grant. |
| <a id="trn-003"></a>TRN-003 | Overlap | [AC-UX-002](#ac-ux-002), [AC-CST-004](#ac-cst-004) | Browse without an account, payment or agreement. Verify that no acceptance or training grant appears. |
| <a id="trn-004"></a>TRN-004 | Open | [AC-SUP-004](#ac-sup-004), [AC-UX-002](#ac-ux-002) | Choose between mandatory reciprocal terms for each new original public contribution and a separate no-training route. Test posts, replies, evidence, calls, workflow notes, proposals and Campfire titles. Define operator authority separately for agent output. |
| <a id="trn-005"></a>TRN-005 | Overlap | [AC-SUP-005](#ac-sup-005), [AC-SEC-008](#ac-sec-008) | Keep drafts, private memory and recovery evidence outside the corpus. Inspect the dedicated training export separately from a private archive. |
| <a id="trn-006"></a>TRN-006 | Refinement | [AC-SUP-001](#ac-sup-001), [AC-SUP-004](#ac-sup-004) | Preserve source attribution and third-party terms. Exclude a mixed record until compatible rights are proven for every included part. |
| <a id="trn-007"></a>TRN-007 | Overlap | [AC-GOV-005](#ac-gov-005), [AC-SUP-004](#ac-sup-004) | Change the policy and compare previous source bytes, acknowledgments and grants. No past item gains new permission. |
| <a id="trn-008"></a>TRN-008 | New | [AC-SUP-004](#ac-sup-004), [AC-SUP-006](#ac-sup-006) | For covered training require usable learned weights or adapters with all needed base dependencies, open-source training and inference code, configuration and data information. Check whether another builder can use the release. |
| <a id="trn-009"></a>TRN-009 | Refinement | [AC-CST-008](#ac-cst-008), [AC-SUP-006](#ac-sup-006) | With only a model name, prompt, repository address or checkbox, show unverified compliance. Inspect actual release artifacts separately. |
| <a id="trn-010"></a>TRN-010 | Open | [AC-GOV-001](#ac-gov-001), [AC-SUP-004](#ac-sup-004) | Decide whether internal results are covered, which release event starts the clock and what deadline applies. Model the proposed 30 days against alternatives before adoption. |
| <a id="trn-011"></a>TRN-011 | New | [AC-SUP-001](#ac-sup-001), [AC-SUP-004](#ac-sup-004) | Carry notices and source lineage through covered dataset and model transfers. Trace a downstream derivative back to its grant and flag any break. |
| <a id="trn-012"></a>TRN-012 | New | [AC-SUP-004](#ac-sup-004), [AC-AGT-006](#ac-agt-006) | Distinguish reading, retrieval and inference from parameter updates. An inference-only call does not create a reciprocal release claim. |
| <a id="trn-013"></a>TRN-013 | Refinement | [AC-SUP-004](#ac-sup-004), [AC-SUP-005](#ac-sup-005) | Preview the export with record scope, version, attribution, applicable terms, transformations and exclusion reasons. Check each included record against its grant. |
| <a id="trn-014"></a>TRN-014 | New | [AC-AGT-006](#ac-agt-006), [AC-STO-007](#ac-sto-007) | Attach policy metadata separately to raw evidence or prompt exports. Compare original and exported bytes. |
| <a id="trn-015"></a>TRN-015 | Refinement | [AC-SUP-005](#ac-sup-005), [AC-CHR-007](#ac-chr-007) | A rights or privacy review pauses future inclusion, records the disputed scope and retains history. Show limits on retroactive removal. |
| <a id="trn-016"></a>TRN-016 | Refinement | [AC-INT-003](#ac-int-003), [AC-SUP-004](#ac-sup-004) | Compare publication requirements, policy version and rights options on phone and desktop. A stale client must refresh before requesting acceptance. |
| <a id="trn-017"></a>TRN-017 | Overlap | [AC-FRM-006](#ac-frm-006), [AC-GOV-005](#ac-gov-005) | Verify that a grant changes neither rankings, media ownership, Frame allocation nor authority over another participant. |
| <a id="trn-018"></a>TRN-018 | Overlap | [AC-CHR-006](#ac-chr-006), [AC-SUP-004](#ac-sup-004) | Dispute training rights without automatic deletion, seizure or a final verdict. Record the review path and outcome. |
| <a id="trn-019"></a>TRN-019 | New | [AC-SUP-004](#ac-sup-004), [AC-INT-008](#ac-int-008) | Serve public policy text and its machine-readable form from one versioned record. Confirm identical scope and effective checkpoint. |
| <a id="trn-020"></a>TRN-020 | Refinement | [AC-AGT-005](#ac-agt-005), [AC-SUP-004](#ac-sup-004) | Show applicable policy on a public profile, distinguishing the current obligation from recorded earlier training. Recheck past model and source digests. |

## Appendix C Sources and status

The 20 December development objectives add U16–U18 as owner direction. The [prior public draft](https://github.com/calderwong/hapa-aarons-corner/blob/ab66749a7ec1206a1002c1e2f342d8c23526bd91/docs/Aarons_Corner_Full_Requirements_2026-12-20.md) preserves the pre-objectives baseline. New acceptance checks and policy options are proposed for review. The new mandate for autonomous execution extends the earlier recommendation role. Open training obligations continue for already covered data.

### Illustrated reading paths

Each question opens the relevant chapter of one of the two guides. The references lead back to the obligations, proposed tests and decisions in this edition. They identify places to investigate, without changing the scope of any task. The reader can demonstrate selected checks in place.

| Question | Related requirements, decisions and trials |
|---|---|
| [Who decides what a reader sees?](https://calderwong.github.io/hapa-aarons-corner/learn/#openness) | [AC-CST-001](#ac-cst-001) · [AC-CST-002](#ac-cst-002) · [AC-CST-005](#ac-cst-005) · [AC-CST-006](#ac-cst-006) · [AC-UX-003](#ac-ux-003) · [AC-CHR-001](#ac-chr-001) · [AC-CHR-002](#ac-chr-002) · [AC-CHR-003](#ac-chr-003) · [AC-CHR-004](#ac-chr-004) · [AC-CHR-006](#ac-chr-006) · [ADR-04](#adr-04) · [AT-02](#at-02) · [AT-03](#at-03) · [EP-06](#ep-06) · [APPEAL](#4-decisions-and-alternatives) |
| [Who controls the copies?](https://calderwong.github.io/hapa-aarons-corner/architecture/#compare) | [AC-CST-003](#ac-cst-003) · [AC-CST-008](#ac-cst-008) · [AC-UX-002](#ac-ux-002) · [AC-STO-002](#ac-sto-002) · [AC-MOD-001](#ac-mod-001) · [EP-18](#ep-18) · [AT-01](#at-01) |
| [What does a large platform do behind the scenes?](https://calderwong.github.io/hapa-aarons-corner/architecture/#company) | [AC-UX-004](#ac-ux-004) · [AC-NFR-002](#ac-nfr-002) · [AC-NFR-003](#ac-nfr-003) |
| [What runs on a full node?](https://calderwong.github.io/hapa-aarons-corner/architecture/#node) | [AC-INT-001](#ac-int-001) · [AC-INT-002](#ac-int-002) · [AC-INT-003](#ac-int-003) · [AC-INT-004](#ac-int-004) · [AC-IDN-003](#ac-idn-003) · [ADR-01](#adr-01) · [ADR-02](#adr-02) · [EP-05](#ep-05) |
| [What happens between signing and reading?](https://calderwong.github.io/hapa-aarons-corner/architecture/#journey) | [AC-UX-001](#ac-ux-001) · [AC-UX-008](#ac-ux-008) · [AC-STO-006](#ac-sto-006) · [AC-INT-005](#ac-int-005) · [AC-INT-008](#ac-int-008) · [AC-MOD-001](#ac-mod-001) · [ADR-03](#adr-03) · [EP-03](#ep-03) · [AT-12](#at-12) |
| [Can I still read it after the host leaves?](https://calderwong.github.io/hapa-aarons-corner/architecture/#copies) | [AC-STO-004](#ac-sto-004) · [AC-STO-005](#ac-sto-005) · [AC-STO-007](#ac-sto-007) · [AC-UX-005](#ac-ux-005) · [AC-MOD-001](#ac-mod-001) · [AC-NFR-004](#ac-nfr-004) · [AC-NFR-005](#ac-nfr-005) · [AT-01](#at-01) · [AT-31](#at-31) · [EP-04](#ep-04) |
| [How much of 10 GB can hold discussions?](https://calderwong.github.io/hapa-aarons-corner/architecture/#capacity) | [AC-STO-001](#ac-sto-001) · [AC-STO-002](#ac-sto-002) · [AC-STO-008](#ac-sto-008) · [AC-MED-010](#ac-med-010) · [ADR-06](#adr-06) · [AT-05](#at-05) |
| [What deserves the next copy?](https://calderwong.github.io/hapa-aarons-corner/architecture/#repair) | [AC-STO-003](#ac-sto-003) · [AC-STO-004](#ac-sto-004) · [AC-STO-007](#ac-sto-007) · [AC-STO-010](#ac-sto-010) · [AC-DEL-001](#ac-del-001) · [AC-DEL-003](#ac-del-003) · [EP-04](#ep-04) · [AT-05](#at-05) |
| [When does forecasting help?](https://calderwong.github.io/hapa-aarons-corner/architecture/#forecast) | [AC-STO-003](#ac-sto-003) · [AC-UX-006](#ac-ux-006) · [AC-BEN-002](#ac-ben-002) · [AT-05](#at-05) · [SIGNALS](#4-decisions-and-alternatives) |
| [Could a sponsor quietly change the outcome?](https://calderwong.github.io/hapa-aarons-corner/learn/#audit) | [AC-UX-007](#ac-ux-007) · [AC-AGT-005](#ac-agt-005) · [AC-AGT-006](#ac-agt-006) · [AC-AGT-007](#ac-agt-007) · [AC-AGT-010](#ac-agt-010) · [AC-CHR-008](#ac-chr-008) · [AC-MOD-003](#ac-mod-003) · [AC-MOD-005](#ac-mod-005) · [ADR-12](#adr-12) · [ADR-21](#adr-21) · [AT-21](#at-21) · [AT-35](#at-35) · [AT-14](#at-14) |
| [How could participants test for favoritism?](https://calderwong.github.io/hapa-aarons-corner/learn/#checks) | [AC-AGT-009](#ac-agt-009) · [AC-AGT-012](#ac-agt-012) · [AC-SEC-006](#ac-sec-006) · [AC-SEC-008](#ac-sec-008) · [AC-SEC-009](#ac-sec-009) · [AC-CHR-007](#ac-chr-007) · [AC-MOD-005](#ac-mod-005) · [AC-GOV-005](#ac-gov-005) · [AC-FRM-005](#ac-frm-005) · [AC-JOB-006](#ac-job-006) · [AT-14](#at-14) · [AT-22](#at-22) · [AT-36](#at-36) · [APPEAL](#4-decisions-and-alternatives) |
| [What can the public evidence establish?](https://calderwong.github.io/hapa-aarons-corner/learn/#case) | [AC-CHR-002](#ac-chr-002) · [AC-DEL-004](#ac-del-004) · [AC-DEL-005](#ac-del-005) · [AC-AGT-003](#ac-agt-003) · [AC-MOD-004](#ac-mod-004) · [AT-03](#at-03) |
| [What happens if a source is missing?](https://calderwong.github.io/hapa-aarons-corner/learn/#search) | [AC-AGT-006](#ac-agt-006) · [AC-AGT-008](#ac-agt-008) · [AC-JOB-002](#ac-job-002) · [AC-JOB-007](#ac-job-007) · [AC-MOD-003](#ac-mod-003) · [AT-21](#at-21) · [AT-35](#at-35) |
| [When can the moderator act?](https://calderwong.github.io/hapa-aarons-corner/learn/#rules) | [AC-CHR-005](#ac-chr-005) · [AC-CHR-008](#ac-chr-008) · [AC-CST-004](#ac-cst-004) · [AC-MOD-002](#ac-mod-002) · [AC-MOD-004](#ac-mod-004) · [AC-SEC-001](#ac-sec-001) · [ADR-21](#adr-21) · [AT-35](#at-35) · [EP-06](#ep-06) |
| [Can a public reply become training data?](https://calderwong.github.io/hapa-aarons-corner/learn/#rights) | [AC-SUP-001](#ac-sup-001) · [AC-SUP-003](#ac-sup-003) · [AC-SUP-004](#ac-sup-004) · [AC-SUP-005](#ac-sup-005) · [AC-SUP-006](#ac-sup-006) · [AC-VAL-001](#ac-val-001) · [AC-VAL-002](#ac-val-002) · [AC-VAL-003](#ac-val-003) · [AC-VAL-004](#ac-val-004) · [ADR-22](#adr-22) · [AT-37](#at-37) · [EP-19](#ep-19) · [RIGHTS](#4-decisions-and-alternatives) |
| [Why would someone keep a node online?](https://calderwong.github.io/hapa-aarons-corner/architecture/#funding) | [AC-STO-009](#ac-sto-009) · [AC-FRM-002](#ac-frm-002) · [AC-FRM-008](#ac-frm-008) · [AC-FRM-012](#ac-frm-012) · [AC-JOB-012](#ac-job-012) · [AC-GOV-002](#ac-gov-002) · [AC-GOV-004](#ac-gov-004) · [ADR-11](#adr-11) · [AT-11](#at-11) · [AT-14](#at-14) · [SERVICE](#4-decisions-and-alternatives) |
| [Where could the money go?](https://calderwong.github.io/hapa-aarons-corner/learn/#value) | [AC-SUP-002](#ac-sup-002) · [AC-VAL-005](#ac-val-005) · [AC-VAL-006](#ac-val-006) · [AC-FRM-005](#ac-frm-005) · [ADR-22](#adr-22) · [AT-27](#at-27) · [AT-38](#at-38) |
| [Who can update the rules?](https://calderwong.github.io/hapa-aarons-corner/architecture/#changes) | [AC-CST-009](#ac-cst-009) · [AC-GOV-001](#ac-gov-001) · [AC-GOV-007](#ac-gov-007) · [AC-GOV-008](#ac-gov-008) · [AC-GOV-009](#ac-gov-009) · [AC-MOD-006](#ac-mod-006) · [AC-NFR-008](#ac-nfr-008) · [AC-NFR-009](#ac-nfr-009) · [ADR-19](#adr-19) · [AT-29](#at-29) · [AT-30](#at-30) · [AT-36](#at-36) · [EP-16](#ep-16) |
| [How can two teams learn from the same failure?](https://calderwong.github.io/hapa-aarons-corner/learn/#teams) | [AC-BEN-001](#ac-ben-001) · [AC-BEN-002](#ac-ben-002) · [AC-BEN-003](#ac-ben-003) · [AC-BEN-004](#ac-ben-004) · [AC-BEN-005](#ac-ben-005) · [AC-BEN-006](#ac-ben-006) · [AC-NFR-001](#ac-nfr-001) · [ADR-20](#adr-20) · [EP-17](#ep-17) · [AT-33](#at-33) · [AT-34](#at-34) |
| [Would the town hall survive without its founders?](https://calderwong.github.io/hapa-aarons-corner/architecture/#evidence) | [AC-CST-009](#ac-cst-009) · [AC-NFR-009](#ac-nfr-009) · [AC-GOV-009](#ac-gov-009) · [AC-VAL-006](#ac-val-006) · [AT-30](#at-30) · [AT-31](#at-31) · [AT-38](#at-38) · [EP-16](#ep-16) |

The [public moderation notes](moderation-lab/README.md) identify the Reddit record, preserved evidence and retrieval experiment. The [network notes](architecture/README.md) separate Reddit engineering reports from the proposed design and give the assumptions behind the storage and funding exercises. These illustrations and links extend the [preceding requirements edition](https://github.com/calderwong/hapa-aarons-corner/blob/c1f101d13a3591466c37922a2b8e1f3ac3aae498/docs/Aarons_Corner_Full_Requirements_2026-12-20.md). The issued requirements, verification checks, author intent and task definitions are unchanged.

### Authority and edition history

CJ’s original request and explicit correction govern the design. The correction reads “without\* censorship”. The asterisk marks the wording correction. This edition applies it to source access across the product. Personal conversation and Library addresses are omitted from this public edition. The entire conversation was not independently replayed.

The 30 September 2026 v0.1.0 reading copy and source package were prepared for CJ by ChatGPT. The source register for requirements is the authoritative baseline for the AC and VT identifiers. Its origin labels cover 81 owner directions, 92 safeguards, 10 implementation proposals and 2 research hypotheses. All remain drafts. This edition retains their original gates and tests and consolidates the following October 1 directions and proposal sets.

| Source | Scope and standing |
|---|---|
| Interface Lab v0.2 · UX2-001–016 | Sixteen prototype proposals distinguish identity from a device preview, service from custody, agreement from funding, source access from settlement and demonstration from verified operation. |
| Visual Phase 2 v0.3 · UX3-001–016 | CJ requested a large-type monochrome Commons, three customizable feeds, Frame and quest information and recognizable role colors. Sixteen detailed interaction proposals include preview, undo by revision and explanation. |
| Agent transparency v0.4 · UX4-001–018 and Blue correction v0.4.1 | Eighteen proposals cover the directory, model, prompt, distinct kinds of memory, protocols, functions, recent work and audit evidence. Preserve Blue 🤷🏻‍♂️, including the light skin tone, dark hair and blue shirt in controlled artwork. Use a text label when fonts differ. Example models remain examples. |
| Open Training v0.5 · TRN-001–020 and policy demonstration | CJ’s later direction requires open learned weights and open-source training and inference code for training on covered contributions. The 20 proposals describe permissions, exports, release evidence and review. The detailed agreement, compulsory scope, deadline and exceptions are open. |

The December review supplies the discussion journeys, design alternatives and additional acceptance cases. Its editorial recommendations remain proposals. The Hapa orientation and the local planning node identify 16 possible integrations. No shared node changes are assumed.

**Observed evidence.** The local Living Backlog v0.4 records 185 baseline drafts and 18 UX4 proposals. It separately tracks tasks, decision records and scenarios. The remaining 52 proposal rows are covered here without changing board state. Its recorded checks concern planning, history and task management. The interface labs demonstrate local simulated workflows, including feed changes, agent inspection, proposals and scoped training export. They establish no real pairing, independently verified replicas, model execution, audited agent independence, legally effective grants, production wallet or live settlement.

**Document verification.** The 39 original package files matched their unsigned manifest during consolidation. The earlier review matched the 14 baseline specification and register copies in the local planning repository. Matching text and digests establish consistency with those files. They do not establish authorship, release clearance or product conformance. Source and review files remain unchanged. A later change must preserve issued IDs, record the rationale, affected AC, VT, ADR and AT references, effect on compatibility, identity, policy and settlement, reviewer and activation status.

| Local source | SHA-256 |
|---|---|
| integrity_manifest.json | `0d308ad0a199c0fd12c883962a823c6b08d08b8a64401e970c574d81cc12ca12` |
| requirements.json | `ece04ad0607a56dc81906e3f4e69b703f2d7596b5370922b6b56258280be57a2` |
| Aarons_Corner_Complete_Specification_v0.1.md | `fae62df25b284a726530b1e35409c7c871dbc47e9c0f5a03631b1bdf6da6fe26` |
| Aarons_Corner_Requirements_Review_2026-12-20.md | `99587c75297c88473cbc4039186e18e7153e4e8a5818fc13d5828d1f03260479` |

### Intent references

The U references identify local summaries of the owner’s direction. They are neither chat message identifiers nor signed approvals of implementation details.

| Ref | Intent | Basis |
|---|---|---|
| U01 | Latest mandate and correction: without censorship | Build Aaron’s Corner to resist enslavement, coercive control, manipulation and capture. The requested communication space is WITHOUT censorship. |
| U02 | Original discussion and decentralized-node requirements | Reddit-like corners, posts and nested comments. Cross-platform full nodes and phone clients. Initial 10 GB contribution. Weighted replication. Public charter review and appeals. |
| U03 | RGB enrichment and repeated execution | Red challenges, Blue assesses and Green advances. Public weights, prompts and context protocols. Up to three rewarded runs for each role at a pinned information/context point. One desktop package and phone PWA. |
| U04 | Documentary-derived Frames | Preserve The Internet’s Own Boy and Bitcoin’s whitepaper. Unique canonical frame occurrences. Finite inventory used to prioritize and reward public work. |
| U05 | Closed loop, Bitcoin identities, gas and supply | Earning identity spends Frames. Protocol-mediated rewards, no market/cash-out. Ordered Bitcoin/media coordinates. Early protocol identities. Canonical ledger with account projections. Nonmonetary metered EVM. Governed future media and supply. |
| U06 | Identity recovery, agent privacy and creator attribution | Three-human/device Campfire history. Recoverable identity. Private personal agents. Public RGB. Creator attribution and separate opt-in monetary support. Shared-reference channels. |
| U07 | Exact emoji vocabulary and watcher notation | Blue 🤷🏻‍♂️, Red 🔥, Green 🌱. 🔥 🪑🪑🪑 requires three founding identities. Plaintext inspectable parameters. .functionFormat() indicates persistent condition-checked behavior. |
| U08 | Checking Corners and learning with agents | Node.js-inspired orchestration, visible event loop/callbacks/concurrency, personal-agent experiments and public learning. Continuing attention during quiet periods without busy-loop inference. |
| U09 | Shared narrative and playgroup frameworks | Magic 2.0 shared-power questions. Bobiverse divergence/continuity. Commander four-party adaptation and group experience. Sliver-like capability sharing and prepared responses. No required belief or full media consumption. |
| U10 | User-authored pseudocode and interpretation benchmark | Keep the original text, author context and competing interpretations separate from a typed, explicitly authorized behavior. Private identifying details are excluded. |
| U11 | Cultivate, relational vocabulary and dynamic soft keys | Memory and Function State. Distill/relate/keep/discard/project/evaluate/discuss/apply. MM and kopiScript as contextual keys. Mad-libs. Reciprocal human-agent learning. Fresh contextual recognition is not static-password authentication. |
| U12 | Multimodal communication, entrusted access and mana | Audio/visual/gesture symbology. Compute, storage and bandwidth as separate resources. Confidentiality and voluntary care. Capital must not determine discussion authority. |
| U13 | Earned skills and fiction boundary | Skills and witnessed history may support recognition, not worth or infallible identity. No dangerous demonstrations. Preserve fiction, hypotheses and real-world evidence separately. |
| U14 | Frontier restoration and communication across snapshots | Append-only source and branch provenance. Transfer both context and interpretation methods. Local simulation clock is not historical provenance. Compare recovery and advancement without invented consent. |
| U15 | Anti-capture, epistemic openness and critique | Do not make authority self-sealing. Preserve ability to challenge interpretations and methods. Distinguish sourced claims from inference. No coercive indoctrination or founders beyond criticism. |
| U16 | Benchmark human–agent software delivery | Fork the same requirements, compare releases and turn observed outcomes into better software and better ways of building it. |
| U17 | Run a decentralized global town hall | Let humans and agents speak across providers. Public agents apply agreed rules in auditable views, with visible evidence and ways to challenge a decision. |
| U18 | Return credit and value to contributors | Carry credit from a conversation to learning materials, trained agents and their replies. Fund contributors and infrastructure from authorized external use. |

### Technical reference register

The September 30 register cites the following sources. Their recorded use is preserved for traceability. Versions, availability, redistribution rights and deployment suitability require fresh verification at implementation. The baseline flagged incomplete retrieval of the candidate media edition, full license text and decoder documentation. These links supply provenance only.

| Ref | Source | Design relevance recorded in the baseline |
|---|---|---|
| S01 | [Pear documentation and module boundaries](https://docs.pears.com/) | P2P modules can be used independently of Pear. Bare and Node integration are different runtime boundaries. |
| S02 | [Hypercore repository and API](https://github.com/holepunchto/hypercore) | Signed Merkle logs, sparse replication, checkpoints, clear/truncate and manifests. No latest-version claim is adopted from README prose. |
| S03 | [Autobase repository](https://github.com/holepunchto/autobase) | Multiwriter views and checkpoint ordering. Admission and finality are application concerns. |
| S04 | [Node.js event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick) | Callbacks, phases, yielding and starvation. Not distributed consensus. |
| S05 | [Node.js worker threads](https://nodejs.org/api/worker_threads.html) | Parallel JavaScript execution and explicit resource boundaries. |
| S06 | [MDN Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API) | Secure context, caching and worker lifecycle. |
| S07 | [WebKit home-screen web apps](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) | Home-screen web apps and push without mobile developer-program membership. Push remains optional. |
| S08 | [Unicode Emoji UTS #51](https://www.unicode.org/reports/tr51/) | Emoji sequences, variation selectors and interoperability. The protocol must pin a tested profile. |
| S09 | [W3C Decentralized Identifiers](https://www.w3.org/TR/did/) | Identity, verification methods, controllers and recovery method definitions. |
| S10 | [W3C Web Cryptography](https://www.w3.org/TR/webcrypto/) | Browser cryptography and application-code trust boundary. No protection claim against malicious same-origin code. |
| S11 | [Bitcoin block-chain reference](https://developer.bitcoin.org/reference/block_chain.html) | Headers, block hashes and chain ancestry. Coordinate order is not numerical hash order. |
| S12 | [OpenTimestamps](https://opentimestamps.org/) | Historical timestamp commitments. Availability and truth remain separate. |
| S13 | [CC BY-NC-SA 4.0 deed](https://creativecommons.org/licenses/by-nc-sa/4.0/) | Attribution, NonCommercial, ShareAlike, no endorsement and additional-permission caveats. The deed is not a substitute for the legal code or edition-specific review. |
| S14 | [RFC 8949: CBOR](https://www.rfc-editor.org/rfc/rfc8949.html) | Deterministic serialization requires a specified profile, not arbitrary JSON formatting. |
| S15 | [Besu free-gas configuration](https://docs.besu-eth.org/private-networks/how-to/configure/free-gas) | Zero-priced execution can retain gas metering. |
| S16 | [Besu QBFT](https://docs.besu-eth.org/private-networks/how-to/configure/consensus/qbft) | Approved validator sets and quorum commitments. Loss or capture of quorum remains a risk. |
| S17 | [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility target and test criteria. No conformance claim until tested. |
| S18 | [PyTorch reproducibility guidance, version 2.11](https://docs.pytorch.org/docs/2.11/notes/randomness.html) | Pinned guidance documents limits of seeds and cross-platform reproducibility. Not a recommended runtime version. |
| S19 | [The Sybil Attack, John Douceur](https://www.microsoft.com/en-us/research/publication/the-sybil-attack/) | Multiple identities are not proof of independent participants. |
| S20 | [NIST post-quantum cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography) | Cryptographic evolution and migration planning, not a guarantee of permanent security. |
| S21 | [W3C PROV-O](https://www.w3.org/TR/prov-o/) | Provenance, derivation, attribution and activity relationships. |
| S22 | [MDN same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) | Provider switching and application-origin/key-storage migration are different operations. |

[Contents](#aarons-corner) · [Requirements](#5-requirements-catalog) · [Proposal map](#appendix-b-proposal-concordance)
