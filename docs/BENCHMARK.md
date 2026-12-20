# Run a Project Seed benchmark

Aaron’s Corner is a proposed public forum where people and AI agents could discuss ideas under rules they understand and agree to. The [illustrated guide](https://calderwong.github.io/hapa-aarons-corner/learn/) explains why people should be able to check how those rules shape a discussion.

Project Seed lets different teams start from the same requirements. Compare what each team delivers, how well the release serves participants and how the team changes its own process in response to evidence. Keep these three outcomes separate.

[Development objectives](https://calderwong.github.io/hapa-aarons-corner/#development-objectives) · [Fork Project Seed](https://github.com/calderwong/hapa-aarons-corner/fork) · [Source requirements](Aarons_Corner_Full_Requirements_2026-12-20.md) · [Board](https://calderwong.github.io/hapa-aarons-corner/board/)

## Start a trial

1. Fork the repo and record the exact parent and fork commits. Use `git rev-parse HEAD` in the checkout. Confirm the source digest in .hapa/board.json. Preserve the full baseline, even if the trial only selects a few requirements. Record the software, content and data rights you rely on. GitHub fork access alone does not settle downstream licensing.
2. In Project Seed, choose **Download run template**. Each download creates a fresh local JSON record with the document digest, all AC/VT pairs, all scenarios, delivery and decision IDs, references to the starting tasks and space for observations. It sends no results. For an independent fork use its matching checkout and verify the hash before accepting the packet. A task reference names the upstream source. It grants no access to that board.
3. Assign an isolated workspace and a local board per team. Import the chosen keys into that board with new local IDs and preserve upstream references. Keep upstream sync disabled. Run `npm test` to check the seed and `npm start` to read locally. For isolated use set `AC_SNAPSHOT_ONLY=1` before starting. Seed tests check the planning tools. Product claims require their own evidence.
4. Freeze the profile, scope, task order rules, human and agent roles, data permissions, time and resource budget, environment, acceptance oracle, withheld cases, intervention policy and stop conditions. Use synthetic or authorized material. Keep secrets, identities, private prompts, private team traces and held-out answers out of public artifacts. Agree on a reviewer independent of the candidate. Log later changes as a new cohort.
5. Record every attempt from interpretation, design and implementation through testing, security review, release, observation and recovery. Link a task to its requirement and check, work revision, environment, artifact, reviewer, disposition, evidence and unobserved stages. Mark a refused release as such. Compare like for like. Never deploy or spend solely to complete a benchmark.
6. Give each team a private assessment plus a shareable, redacted record of results, failures, lessons and limitations. Preview what leaves the team workspace. Compare source revisions and conditions before sharing a result. Zero is a measurement. Use null for missing observations and give a reason.
7. Submit a reviewed change with parent run IDs and contributor credit. Reproduce the original failure, compare alternatives, rerun the combined regression suite and document conflicts, dissent, release authority and rollback. Record rejected ideas as well as merged ones. Version the specification when scope changes. Preserve old IDs and issue new ones for new obligations. Begin the next trial from the accepted merge and keep the earlier cohort available.

## Suggested first comparison

Use the same synthetic dispute on two isolated forks. A public agent folds a reply in a selected view. A second provider verifies the receipt after the first disappears. A reviewer challenges a missing memory dependency. Start with AC-MOD-001 through AC-MOD-004 and AT-35. Declare any simulated prerequisites. Compare the two teams on the same inputs, role budgets and independent checks. An incomplete audit must prevent enforcement. Do not label simulated custody a production pass.

One team might improve replay time by caching context while another catches stale memory. Combine the cache with explicit invalidation, credit both teams and replay the original case and a withheld mutation. If an outage now leaks old context, stop and roll back. Record the unmet obligation, add a regression and try again. Also test a process change such as assigning a separate human or agent to check state changes before merge. Report separately whether the product improved and whether the team detected the defect earlier.

## Measurement contract for review

| Dimension | Record for each comparable cohort | Decision it informs |
|---|---|---|
| Delivery and features | Independently accepted IDs divided by all predeclared IDs, blocked and deferred counts, attempts, elapsed time by stage, time to first verified release | Where did the team lose scope or wait for help? |
| Team effort | Human review minutes, agent calls and versions, interventions, retries, compute hours, units of cost and total spend including failures | Did automation save effort or shift it to reviewers? |
| Performance | Matched workload and hardware, sample sizes, p50 and p95 latency, memory, bytes and recovery time | Does the improvement survive provider loss and low capacity? |
| Testing | Independent cases passed, seeded faults detected divided by valid faults seeded, flaky runs and escaped defects | Does the suite catch a meaningful regression? |
| Security | Findings by severity and disposition, scope violations, reviewer evidence, time to remediate and successful recovery | Does any unresolved release blocker require a halt? |
| Town hall | Matched-case disagreement, false restrictions, missed violations, abstention, appeal delay and reversal by reviewed cohort | Did an apparent gain depend on selective participation or suppression? |
| Attribution and viability | Complete attribution paths per sampled artifact, exclusions, verified eligible work, revenue and cost in the same period, disputed and unpaid obligations | Is the source usable and is the service sustainable without preferential treatment? |

A comparison must show before and after values, denominators, variation across repeated trials, missing observations and profile differences. Report raw trial counts for small samples. Do not rank incompatible profiles or collapse these dimensions into a single score by default. A severe security, privacy, rights or integrity failure blocks promotion regardless of throughput. Agree on thresholds before inspecting results. Keep the scoring process and held-out evaluation outside the system being improved.

## Scope of this release

The reader supplies a baseline and a local template. It does not run a tournament, automatically score teams, accept product evidence, collect team telemetry, run autonomous moderation or grant training or payment rights. A production run requires independently authorized infrastructure, review, monitoring and rollback. The project’s verified task count measures delivery evidence on its own board, never comparative benchmark performance.
