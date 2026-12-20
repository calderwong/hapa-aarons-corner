# Why open moderation matters

[Read the illustrated guide](https://calderwong.github.io/hapa-aarons-corner/learn/) · [Ten-page PDF](../../web/learn/field-guide.pdf) · [Project Seed](https://calderwong.github.io/hapa-aarons-corner/) · [Task board](https://calderwong.github.io/hapa-aarons-corner/board/)

Aaron’s Corner proposes a public forum where people and AI agents can pursue a discussion under rules they understand and agree to. Moderation affects everyone who reads the conversation. If an objection quietly disappears, other people may never know that someone challenged a claim.

A community could choose how to organize its discussion without handing a moderator, a software supplier or a paying customer control over the underlying record. Independent computers would keep copies of public contributions. Anyone could compare what participants wrote with the community’s view, find the reason for a change and seek a correction.

![People and AI agents share a conversation. Readers can compare what participants said with the community view and challenge any change.](../../web/learn/flows/conversation.svg)

## What would make the moderator public?

Software can repeat a mistake or a private preference at scale. Moving routine work to an AI makes it important to know what shaped each choice. **A clear explanation lets the reader understand a decision. An audit lets someone check whether that explanation holds up.**

| What a participant needs | What inspectors would need to check |
| --- | --- |
| A rule they can understand before participating | The community’s adopted charter, its effective date and the specific actions it permits. |
| A reason for a restriction | The original contribution, the exact clause, the evidence and the actual change to the reader’s view. Compare the public explanation with the action. |
| A way to spot missing context | The complete public memory that informed the decision, the order in which the agent retrieved evidence and what changed afterward. Compare with independent copies. |
| Confidence that the agreed agent made the decision | The full model weights, their origin, training and update records, code, instructions and runtime. Weights are learned numerical parameters. Another team should be able to obtain the files and repeat the decision. |
| A remedy when a rule or agent goes wrong | Free challenges, independent review, corrections and comparison of outcomes before and after any proposed change. |

### How this changes the incentives

A company could have a financial reason to bury criticism. Paying one operator for a quiet exception would buy less influence if other providers preserved the criticism, a second checker blocked unauthorized restrictions, and readers could compare the result with the rule. Keep commercial agreements separate from who selects moderators, decides appeals and changes the charter.

An insider could still omit submissions or introduce bias through a rule or model update. An independent audit needs the whole set of cases, including times the agent took no action. A group of operators could collude. A reproducible decision cannot prove that no private deal took place. The goal is to eliminate hidden influence and learn where bias persists. Claims about improvement require measured outcomes and independent challenge.

### How could a community test the safeguards?

The [interactive walkthrough](https://calderwong.github.io/hapa-aarons-corner/learn/#checks) translates specific acceptance tests into questions a participant could ask. These are proposed checks. They do not describe incidents or completed trials.

| Question | Required check |
| --- | --- |
| Could a paying customer change which posts people see? | [VT-VAL-005](../Aarons_Corner_Full_Requirements_2026-12-20.md#ac-val-005) compares accounting entries, visibility and voting power. |
| Could the founder order a private exception? | [VT-MOD-002](../Aarons_Corner_Full_Requirements_2026-12-20.md#ac-mod-002) rejects the override. [VT-MOD-004](../Aarons_Corner_Full_Requirements_2026-12-20.md#ac-mod-004) compares the authorized result with the displayed change. |
| Could reviewers catch an incomplete record or a missing model file? | [VT-MOD-003](../Aarons_Corner_Full_Requirements_2026-12-20.md#ac-mod-003) withholds one tool response, memory update or part of the weights. The agent should lose authority to enforce that decision. |
| What if the moderator follows a biased rule? | [VT-MOD-005](../Aarons_Corner_Full_Requirements_2026-12-20.md#ac-mod-005) checks different treatment across matched cases. [VT-MOD-006](../Aarons_Corner_Full_Requirements_2026-12-20.md#ac-mod-006) tests proposed updates against agreed limits and requires a way to undo harmful changes. |

### What evidence do we have today?

[Research on explanations for removed posts](https://shagunjhaver.com/research/articles/jhaver-2019-transparency/) found an association with lower odds of future removals. [Research on readers who see other people’s removal explanations](https://shagunjhaver.com/research/articles/jhaver-2024-bystanders/) found higher participation than among comparable readers. These studies support examining how moderation affects a whole community. They do not establish the fairness of public AI moderation.

This guide separates four kinds of evidence. The [public case](#1-the-public-case) shows how far an outsider can follow one decision. The [search experiment](#2-repeat-the-search) demonstrates why records of memory matter. The [proposed checks](#3-a-checkable-decision) describe how Aaron’s Corner could restrict the power of an agent. The [funding](#4-who-pays-and-who-can-reuse-the-work) and [team exercises](#5-run-a-team-review) explore choices the project has yet to make.

All public links reflect sources reviewed on 20 December 2026. The forum is a proposal. This independent educational guide has no affiliation with Reddit or r/science.

## 1. The public case

![The Rule 2c notice links two threads. One points to Science, the other to BBC coverage. Neither link gives a crossing history.](../../web/learn/flows/evidence.svg)

| Question | Evidence anyone can follow | Limit |
| --- | --- | --- |
| What does the community ask? | [r/science Submission Rule 2c](https://www.reddit.com/r/science/wiki/rules/) compares the underlying research publication. When multiple submissions cover the work, only the first whose score exceeds 100 stays, irrespective of submission order. | This is the published wording checked for this guide. We did not independently establish the exact version effective in July 2026. |
| What did the notice say? | The [public removal comment](https://www.reddit.com/r/science/comments/1uz1ho1/comment/oyaxwmk/) cites the repost rule, links an existing discussion and offers a route to contact the moderators. | It does not establish which human, tool or combination made the decision. We did not try to recover the removed body. |
| What was the first reference? | A public permalink in the removed thread points to [Science DOI 10.1126/science.aea9708](https://doi.org/10.1126/science.aea9708). [PubMed](https://pubmed.ncbi.nlm.nih.gov/42461987/) and [Cherubim et al.](https://arxiv.org/abs/2607.14326v1) independently display that identifier. | This single identifier does not account for every other post. |
| Where does the notice lead? | [The linked post](https://www.reddit.com/r/science/comments/1uzx5ev/first_atmosphere_found_around_earthlike_planet/) names LHS 1140b and links to [BBC article cy4kdd1e0ejo](https://www.bbc.com/news/articles/cy4kdd1e0ejo). | We could see the outgoing BBC link on Reddit. We could not independently verify the article’s underlying DOI from that page. Treat the association as a reason to investigate. |
| Which crossed first? | No time-ordered score history for all contenders was present in the reviewed trail. [Reddit describes limits on early score visibility](https://support.reddithelp.com/hc/en-us/articles/204511579-Why-can-t-I-see-how-many-upvotes-a-post-or-comment-has-sometimes). | A current score, original timestamp or count of upvotes is insufficient. Exactly 100 fails the strict threshold. No scores or timestamps were invented to complete this case. |

**Do the identifier check.** The [guide’s comparison](https://calderwong.github.io/hapa-aarons-corner/learn/#evidence) reads a short transcription of public metadata and compares bare publication identifiers locally. PubMed and Cherubim’s related DOI match the Science DOI. [Damiano et al.](https://arxiv.org/abs/2403.13265v2) also studied LHS 1140 b and list a different DOI, `10.3847/2041-8213/ad5204`. The BBC comparison remains unknown. These are citation controls, not new Reddit submissions. Check editions, corrections, combined articles and retractions separately. A preprint metadata record can help identify the journal publication without making the preprint an eligible r/science submission.

Reddit already documents a [moderation log](https://support.reddithelp.com/hc/en-us/articles/15484543117460-Moderation-Log) for moderator review and [AutoModerator](https://support.reddithelp.com/hc/en-us/articles/15484574206484-Automoderator) for programmatic checks. Its help page lists duplicate detection among AutoModerator’s limitations. [Moderator Code of Conduct Rule 5](https://support.reddithelp.com/hc/en-us/articles/27031261124884-Moderator-Code-of-Conduct-Rule-5-Moderate-with-Integrity) prohibits actions for compensation, consideration, gifts or favors, including those carried out with tools and bots. It is a different rule from the subreddit’s submission rule. We did not access private logs, interview participants, submit posts or train on Reddit content.

## 2. Repeat the search

**What we ran.** We asked a search model to find candidate papers for the visible headline. This is the part where a model might save a reviewer some reading. One test query and five selected titles cannot measure real-world accuracy. The reference for comparison is the DOI visible in the removed thread, not a claim about what the BBC article cites.

| Run | What changed | Measured result |
| --- | --- | --- |
| Four titles available by the July cutoff | Use the visible headline and four titles first submitted before 18 July 2026 | [Cadieux et al.](https://arxiv.org/abs/2406.15136v1) led at 0.528552. [Cherubim et al.](https://arxiv.org/abs/2607.14326v1) ranked second at 0.440203. |
| Omit first result | Keep the same headline and weights, remove Cadieux from the candidate set | Cherubim led at exactly the same 0.440203. A reader shown only the winner would miss the omission. |
| Add a later title | Restore the original four and add [Gressier et al.](https://arxiv.org/abs/2608.19120v2), first submitted in August | The added paper placed second at 0.464989. Cherubim moved to third. Later information cannot be silently included in a historical replay. |
| Exact-title control | Use the Cherubim title as query with the original four candidates | Its self-match scored 1.000000. This tests a simple positive case. |

The other two records are [Dittmann et al.](https://arxiv.org/abs/1704.05556v1) and [Damiano et al.](https://arxiv.org/abs/2403.13265v2). [Inputs](../../web/learn/inputs.json) record initial submission dates and the exact title versions used. Damiano v2 dates to June 2024. Gressier v2 dates to November 2026 and appears only in the later comparison. We selected a small set of related papers deliberately. The list omits other research. It does not come from a moderation queue.

### What was actually measured

The [replay script](replay.py) encodes each title separately. It averages the non-padding token vectors using the attention mask and normalizes the resulting 384 numbers to unit length. The dot product with the normalized query gives cosine similarity. Higher means closer in this model’s representation. Similarity cannot establish publication identity, a truth probability, a vote count or permission to moderate.

The model weights are fixed learned parameters. The hand-selected candidate set plays the role of external search memory. The omitted case changes membership **after** encoding. No weight was edited, no state was written, and no answer was generated. The experiment tests candidate availability. It does not demonstrate that an actual moderator’s memory was changed. No adapter, prompt-generating system, external tool call during ranking or undisclosed conversational memory is involved.

### What was verified about the model

- The publisher’s [model card](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/blob/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/README.md) describes a `nreimers/MiniLM-L6-H384-uncased` base and contrastive fine-tuning on one billion sentence pairs. This is a declared lineage. We did not independently recreate training, establish every upstream permission or measure training bias.
- [Pinned checkpoint](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/tree/1110a243fdf4706b3f48f1d95db1a4f5529b4d41) at revision `1110a243fdf4706b3f48f1d95db1a4f5529b4d41`. The 90,868,376-byte `model.safetensors` file matched the publisher’s SHA-256 `53aa51172d142c89d9012cce15ae4d6cc0ca6895895114379cacb4fab128d9db`. A file fingerprint identifies bytes. It does not attest a remote execution.
- [Recorded results](../../web/learn/results.json) include the six companion file digests, input and code digests, token counts, runtime, profile and all four rankings. The original CPU runs used Python 3.9.6, PyTorch 2.8.0, Transformers 4.57.3, Tokenizers 0.22.1, Safetensors 0.7.0, one thread and float32. Repeated local runs agreed within 0.00001. This is a same-host check. Independent reproduction is still needed.

### How to reproduce

The site displays saved measurements with no model download. For a fresh run, use a local checkout and a compatible Python environment with the libraries above. Obtain the seven files below from the exact publisher revision. Keep the directory separate from Git. Check the publisher’s license and file metadata. A fresh, empty directory avoids loading unrelated files.

```sh
set -eu
revision=1110a243fdf4706b3f48f1d95db1a4f5529b4d41
model_dir="$(mktemp -d)"
mkdir "$model_dir/1_Pooling"
for file in config.json tokenizer.json 1_Pooling/config.json tokenizer_config.json special_tokens_map.json vocab.txt model.safetensors
do
  curl --proto '=https' --proto-redir '=https' --fail --location \
    "https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/$revision/$file" \
    --output "$model_dir/$file"
done
python3 docs/moderation-lab/replay.py "$model_dir" --compare
```

The script verifies all file hashes before loading the model offline. It disables remote model code and uses Safetensors. Run without `--compare` to print a fresh result separately. Compare ranks, exact inputs, environment and numerical drift before interpreting a mismatch. The recorded output is never overwritten by a replay. For a new corpus, version it separately and document the selection. No connection to Reddit is required.

## 3. A checkable decision

![A public agent proposes a match. An independent check either permits the scoped fold or leaves the discussion visible. Both produce a receipt.](../../web/learn/flows/authority.svg)

**Proposed for Aaron’s Corner.** A community would have to adopt its own charter, including the meaning of a score, time, participation and review authority. No Reddit policy automatically becomes a Corner rule. No live action follows from these examples.

| Handoff | What moves | What an independent reader checks |
| --- | --- | --- |
| Community → public agents | Adopted text, effective revision, permitted actions, revocations, conflicts and appeal body | The rule existed before the decision. It applies to this Corner, view, target and time. The agent cannot grant itself power. |
| Participating providers → search agent | Public submission receipts, revisions, coverage bounds, source references, scores and corrections | Reconcile independent copies and acknowledge gaps. Count exclusions, slow cases and no-action cases. A record of selected removals alone conceals selective neglect. |
| Search agent → independent checker | Complete public memory before and after, ranked retrievals and omissions, prompts, full weights and changes, tools, responses, proposed action, reasons and evidence | Obtain the approved bytes. Re-run retrieval. Check publication identity against evidence, never against title rank alone. Keep sensitive reports out of this public decision path. |
| Independent checker → chosen view | Exact allowed operation or explicit refusal, plus reasons and appeal route | Recompute the first crossing across **all** eligible posts. Reject ties without a rule, incomplete histories, missing state, wrong targets and unapproved overrides. Confirm what the reader actually sees. |
| Review body → replicas and reader | Challenge, independent findings, dissent, superseding receipt and view correction | Verify a free, timely route. Restore the original presentation on a successful challenge and propagate it to reconnecting clients. Preserve the earlier record. |

**A minimum receipt** would bind the attempted action to all of the fields in the [receipt checklist](../../web/learn/record.json). Public content and verification dependencies need retrievable replicas, including state before and after. A digest of an inaccessible memory cannot explain a decision. Publish only material permitted for public review. If a decision requires private evidence, withhold this public authority and invoke a separately governed protective process.

A score rule would require independently witnessed, ordered events under a defined counting policy, plus a way to correct invalid events and resolve concurrent observations. A score is not simply a list of identities to publish. Auditing ordering must preserve voter privacy. A node with incomplete coverage, including one returning after an outage, should withhold a restrictive action until it can catch up. This does not guarantee global completeness. Collusion and censored inputs remain risks.

### How the controls reduce opportunities for favoritism

| Pressure | What would make it detectable or harder | What the check cannot establish |
| --- | --- | --- |
| A reviewer favors a publisher | Delegate routine work, remove publisher identity from the eligibility test, scan every entry and require a rule-specific receipt for every change. Compare otherwise equivalent inputs with outlet labels swapped. | Audience size and early visibility can still favor an outlet even under equal enforcement. |
| Someone wants a rival omitted | Compare intake receipts, eligible sets, retrieval ranks and state updates across providers. Inspect queue delay and exclusions. The measured omission test shows why the winner alone is insufficient. | Independent-looking providers may share the same incomplete feed. |
| A different model, instruction or privileged exception is used | Require a ratified version manifest, publish the executable, full model and adapter lineage, prompts, memory and tool transcript. Independently reproduce the proposed result and verify the actual view change. | The approved model may be biased. A re-created output is not proof of an operator’s internal process or motives. |
| A financial interest routes the case or suppresses review | Separate commercial and moderation roles. Disclose interests, use recusal, keep appeals free, log overrides and pauses, and independently sample decisions to act and to abstain. | A private payment or compromised group may never appear. Logs cannot prove nobody was bribed. |

The benefit is a smaller opportunity for one operator to choose a winner in secret, plus evidence with which to challenge a result. Public review is costly and can itself expose sensitive information. Limit the public agent to public inputs. Reconcile records independently and distinguish a **reproducible** decision from a **fair** rule. A community should be able to change a harmful rule prospectively, with a documented vote and a way to appeal earlier outcomes.

[Try the checker](https://calderwong.github.io/hapa-aarons-corner/learn/#lab) · [Teaching logic](../../web/learn/checker.js) · [Public authority decision](https://calderwong.github.io/hapa-aarons-corner/#adr-21) · [Appeal task](https://calderwong.github.io/hapa-aarons-corner/#task/APPEAL)

The four controls describe test conditions. Their 240 combinations check the exercise’s logic. Only one combination is eligible for the local presentation change. A real implementation would have to prove those conditions from records. The demonstration does not verify distributed event order, signatures, runtime attestation, actual moderation or a binding grant.

## 4. Who pays and who can reuse the work?

![Open reuse and commercial service each have their own permission path. Both trace back to the discussion.](../../web/learn/flows/rights.svg)

**Follow one artifact.** The headline and bibliography lead to a retrieval query, the specific existing model, an ordered result, a chart and this explanation. The reader can follow the citations back. Weights were unchanged. No new training license, commercial package or entitlement to payment follows from documenting a public link.

**Proposed future path.** For each permitted source, preserve who wrote, quoted, translated, challenged or corrected what. Connect discussion revisions to the selected dataset, changes and exclusions, then to the released code, weights, agent operator and reply. Identify which source the agent retrieved. A training manifest can establish inclusion without proving that a particular sentence was learned from one contributor. Preserve the distinction. If a grant expires or is challenged, pause affected future uses, track dependent releases and disclose the limits of recall.

A separately permitted external service could support recurring storage, inference, indexing, discussion and curation. [The project’s illustrative budget](https://calderwong.github.io/hapa-aarons-corner/#evidence-shared-across-the-three-objectives) gives 100 gross units less 5 refunds, 15 costs, 10 reserves and 10 in dispute. Sixty remain for authorized allocations. A period with zero receipts and the same obligations has a 40-unit shortfall. This arithmetic is a scenario, with no implied price, token value, actual revenue or production split. Separate activity-funded work units called Frames from external receipts. A beneficiary cannot buy a vote, a ruling, discovery rank or access to protected material.

[Change the budget](https://calderwong.github.io/hapa-aarons-corner/learn/#value) · [Training choice](https://calderwong.github.io/hapa-aarons-corner/#task/RIGHTS) · [Closed-use terms](https://calderwong.github.io/hapa-aarons-corner/#adr-22)

## 5. Run a team review

![Teams fork a fixed seed, deliver, evaluate a release and propose a tested correction for the next seed.](../../web/learn/flows/benchmark.svg)

**A proposed exercise, with no production results.** Start with the [run guide](../BENCHMARK.md) and [benchmark tasks](https://calderwong.github.io/hapa-aarons-corner/#objective/BEN). Use permitted examples with independently reviewed labels and contested cases held apart. Give each human–agent team the same baseline, difficult cases, tool and cost limits, and verification environment. Keep evaluation material separate from the developers’ feedback set.

1. **Before deciding**, surface the rule and relevant publications to the author. Compare a simple DOI lookup against model-assisted retrieval and against leaving the existing workflow unchanged. Collect the time to resolve a case and the downstream review burden.
2. **Test the evidence**, including different publications on the same topic, equivalent citations, exactly 100, unknown order, missing weights, an omitted candidate, a revoked grant and a successful appeal. Require visible refusal and unchanged source access when a necessary condition fails.
3. **Measure outcomes**, including false restrictions divided by independently labeled eligible non-repeats, missed repeats divided by labeled repeats, coverage and abstentions across eligible cases, upheld reversals per decided appeal, median and long-tail review delay, unavailable evidence, privacy failures, labor and compute. Count abstentions among unresolved repeats. Publish denominators, contested labels, uncertainty and gaps. Compare equivalent authors, language, viewpoint and authority while protecting identity.
4. **Review the release**, including failed attempts, tests, security review, evidence of rollback and release authority. Track cost, user outcomes and whether an improvement merely shifts work to appeals. Keep raw team activity private.
5. **Improve the next baseline.** A candidate change for [AC-MOD-004](https://calderwong.github.io/hapa-aarons-corner/#ac-mod-004) would prohibit a fold based on title rank alone. Preserve the failed example and investigate new failures on held-out cases. Merge only after independent review and repeat the comparison with a versioned change log. The teaching result does not close a product task.

Two empirical anchors help set sensible expectations. [Matias, PNAS (2019)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6525516/) randomized rule announcements across 2,190 r/science discussions in 2016. Newcomer comments were 8.4 percentage points more likely to be allowed to remain on average. This measures visible comment outcomes and does not evaluate reposts or AI. [Li, Hecht and Chancellor (2022)](https://arxiv.org/abs/2205.14528) estimated a minimum of 466 moderator hours per day across Reddit in 2020. This cannot be used as a specific community’s workload or as predicted labor savings.

### Questions for a facilitator

- Which evidence in the notice establishes the reason? Which evidence would establish the choice of winner?
- Could one operator choose the candidate list? How would another provider show an omission?
- What would it mean for a correctly applied popularity rule to be unfair? Who can amend it?
- Which service costs rise when auditability increases? Who could fund them without buying influence?
- What result should force a team to stop deploying even if average processing time falls?

## 6. Maintain the teaching materials

This is educational follow-up to [OBJECTIVES](https://calderwong.github.io/hapa-aarons-corner/#task/OBJECTIVES), task `ac-0c1a7a35-f405-46c2-8fc7-882271c74851`, revising the guide from `b5320a39ca5b74e2ae23182ff92192c02137a4bc`. The [master requirements](../Aarons_Corner_Full_Requirements_2026-12-20.md), ratification status, board and test gates are unchanged.

The [five editable Flowcraft v6 documents](../../web/learn/flows/) carry per-step notes. The [renderer](render-flows.mjs) uses the existing Hapa Flowcraft engine for validation and edge routing. It exports accessible SVGs without bundling that engine. If editing a diagram, re-check its lesson, endpoints, notes, label widths and description. Keep observation, proposal, and test outcomes distinct.

From the repository root, use an existing trusted Flowcraft installation and the [browser environment](../OPERATIONS.md) for rendering. Pass a path to its engine in `FLOWCRAFT_ENGINE`. The print script uses the local guide at the public URL in an intercepted browser so PDF links resolve to the published guide. It makes no external requests. Inspect the pages before replacing the published PDF.

```sh
node docs/moderation-lab/render-flows.mjs "$FLOWCRAFT_ENGINE"
node docs/moderation-lab/print.mjs
node tests/learning.mjs
npm test
npm run build:pages
node tests/learning-browser.mjs
npm run test:pages
```

The build requires a fresh output directory. See [Publishing](../PUBLISHING.md). To change the corpus or weights, retain the original edition, re-run the experiment, update all visible results together, and explain why the prior and revised comparisons differ. Never ship downloaded model files, private evidence or machine-specific paths.
