# Undamakna 070 — Erasure-aware sequential inference and valid substitution

30 December 2026 · Apesoft Canada · computational research, successor to verified 069.

## Ledger
4,308 prior active definitions; 64 genuinely new technical base words; zero retirements; 4,372 active (4,244 base, 128 lexicalized compounds). All 4,308 inherited normalized glosses and spellings distinct, no new exact normalized spelling or gloss collision with the active inventory or 49 unregistered draft labels. Manual definitions distinguish different operational objects or tests, not a proof of universally distinct concepts. Arithmetic primitives (zero, fractions, division, remainder, undefined cases, signed arithmetic and comparisons) unchanged; new mathematics extends bounded inference.

## Model and teaching contrasts
Inherit 069's six competing policies, eight source identities, calibrated setting 3, exact bounded support-edit frontiers and maximum K=2 adjacent policy transitions. Let A[j,p] be the source set compatible with observation j and policy p. For any n-slot bit mask M with popcount at most E, each erased slot remains in the ordered path but all policy states are allowed there; adjacent transition costs stay intact. At every retained slot require A[j,p] nonempty. The pair (path,M) is feasible exactly when these conditions and K hold. For a fixed path, M must contain all incompatible slots. These equivalent conditions support independent mask-first DP and path-first enumeration. Counts refer to path-mask pairs (not unique paths, probabilities, or meanings). No source is constrained at an erased slot.

For each M, compute minimum forward and backward changes and admissible policies at each position under K, and exact counts using D[j,p,k]=sum_q D[j-1,q,k-[q!=p]] with feasible states. Union masks and intersect masks across nonempty families; union source projections only across explanations that retain that position. A singleton retained-source projection is not sufficient to assert an identity if any admitted explanation erases the slot. Empty families produce refusal, not vacuous truth. Define strict E=0; min1/min2 select minimum-weight compatible masks within E=1/2; cap1/cap2 retain all compatible masks within E=1/2. Each message alone (local) is a separate baseline.

Contrast A: clean batch 0 admits zero erasures, but also every one-slot erasure. All six slots become individually optional. Contrast B: one-width batch 0 has no strict path; mask 8 (slot 3, zero based) restores 186 paths. Source 6 at slot 2 and source 1 at slot 5 are necessary-retention singletons. Contrast C: two-width batch 1 has no cap1 explanation; minimum mask 33 (slots 0 and 5) restores 104 paths. Contrast D: valid replacement batch 1 emits identity 4 instead of original 1 at slot 5. Minimum weight zero; projection is bit 16, i.e. singleton identity 4, a wrong answer about original intent. An ordinary valid observation of identity 4 would be physically indistinguishable at that slot. These are teaching demonstrations with counterexamples, not independent interpretation.

## Fresh signal tests
Seed 70031. 100 batches of six ordered messages, 20 each clean, one width-altered observation, two width-altered observations, one valid substitution, and three policy changes. Two or three captures per message, 600 messages, 1,500/1,500 simulated support captures recovered. Bounded random positive amplitude, additive noise, independently calibrated clocks, pulse widths 2–4 (altered to 1 or 5 in contaminated slots, sometimes masked by merged support), exact deletion/insertion frontier scoring per candidate. The first four regimes have at most two generating policy changes; the fifth deliberately violates K=2. Substitution changes the emitting identity while preserving the nominal channel. No physical hardware. The generator labels contamination only for evaluation.

Tiny exhaustive test: 512 three-policy/three-slot support inputs, 1,536 K cases, 10,752 mask cases, 20,160 policy path visits, 54,720 path-mask assignments, zero oracle disagreements. Fresh full batches: 2,200 mask cases, 84,816 path visits, 507,539 path-mask assignments, 28,800 incidence checks, 1,200 monotonicity checks, zero errors. The two algorithms agree on counts and projected policy/source marginals. Evaluation is seeded, known-catalogue and finite; it says nothing about arbitrary alien priors.

## Results and failures
Clean: strict and min1 recovered 77/120 unique true identities; others ambiguous. cap1 retained all 120 true identities in conditional projections but asserted none because every position could be erased. This is inherent for any clean compatible path and E>=1: add a singleton mask at any position and the path remains feasible. A wider uncertainty set cannot justify unconditional retention.

One width-altered per batch: strict retained 25/100 clean identities, 8 unique correct, with 15/20 empty batches. min1 restored all 100 clean identities, 65 unique correct (the local baseline also 65), forced 15/20 contaminated slots, no forced clean erasures. cap1 restored 100, 57 unique correct, 43 abstentions, forced 15/20 contaminated and allowed erasure of all 20 contaminated plus 25 clean slots. No false unique clean or contamination claims for cap1; actual generating path-mask pairs retained in 20/20 rather than 15/20 for min1.

Two width-altered per batch: cap1 had 10/20 empty batches, retained 40/80 clean identities. min2 restored all 80, 48 unique correct versus 47 local, but one false unique original-identity assertion at a contaminated slot. cap2 retained all 80, 36 unique correct, 44 clean abstentions, no wrong unconditional assertions, 24/40 forced contaminated erasures, all 40 contaminated possibly erased; actual path-mask pair retained in 20/20 vs 10/20 for min2. Source projections may still contain false singleton conditional outputs.

Substitution: strict/min1 made 13 false unique original-identity claims across 20 replaced observations despite every batch being compatible; all 100 clean identities retained, 62 correct unique. cap1 made zero assertions in all 120 slots, so avoiding these false claims costs all useful unique outputs. No forced erasure detects valid substitution. Physical decoding recovers the emitted observation rather than its intended predecessor.

Three-change stress: strict retained all 120 clean identities, 74 unique correct versus 73 local, but 0/20 actual generating paths retained. No inference about true path follows from marginal source retention. No milestone regression or additional credit from these tests; these are limits of model-based robustness, not blind results.

## Grammar and productive branching
The first eight new words are typed predicates of a batch's erasure inference. Inherited prefix forms varkor A B (and), varkal A B (or), krevneg A (not) use three-valued truth: 0 false, 1 true, 2 unknown. Unknown is never converted into false simply for lack of a feasible world. Example: **varkor svalmin svalsol** means a path exists with at most one erasure, and the minimum feasible erasure count equals one. True on the one-width rescue; false on a clean zero-erasure witness; unknown with no observation context. **krevneg svaltor** remains unknown on absent context. No new primitive connective.

At depth d use T0=8 atoms; Td=2*8*T(d-1) prefix forms with previous-depth left operand and atom right operand. Counts 8, 128, 2,048, 32,768, plus 8 unary forms: 34,960 distinct syntax trees, all parsed and roundtripped. These are generated statements, not added words, and not all have distinct meanings. 101 observed/absent contexts reduce to five distinct atom truth vectors. 174,800 evaluations agree with the independently enumerated local truth operator semantics; 19 distinct truth profiles on these five vectors only; 8/8 malformed strings rejected. Repeated unknown occurrences use compositional three-valued semantics, not classical joint-variable completion.

## Known-code wave tests
Retain all inherited word codes, append reserved branch [76,64,64,80,74,i] (i=0..63), each index mapped to two base-nine digits in 9..17. Prefix check across 4,372 words passes with no duplicate code. Seed 70032, 64-sample frequency-bin acoustic simulation and nine-channel optical intensity simulation, amplitude 0.3–0.9, bounded additive noise +/-0.05, random acoustic phase. Known segmentation and codebook. 39,128 digits per medium, zero digit errors; 4,372/4,372 individual words and 64/64 composed statements (296 additional word tokens) decoded exactly per medium. This is symbol recovery, not waveform teaching of lexical meaning. No physical recordings or blind test.

## New lexicon (64 defined base headwords)
- **svaldren** — Zero-erasure feasibility predicate: under the two-transition cap at least one path fits every original message position without discarding an observation.
- **svalmin** — Single-erasure feasibility predicate: under the two-transition cap at least one path fits the ordered batch after discarding at most one observation.
- **svaltor** — Single-erasure forced-discard predicate: among nonempty feasible explanations with at most one erasure, at least one position is erased in every explanation; unknown for an empty set.
- **svalsek** — Single-erasure optional-discard predicate: at least one position is erased in some but retained in other feasible explanations under the single-erasure and two-transition caps; unknown for an empty set.
- **svalpem** — All-position discard possibility predicate: every message position separately can be erased under some feasible single-erasure explanation; unknown when none is feasible.
- **svalsol** — One-erasure minimum predicate: the least feasible erasure count among explanations respecting the two-transition and one-erasure caps equals one; unknown when no such explanation exists.
- **svalmur** — Second-erasure rescue predicate: the batch has a two-erasure-cap explanation but no single-erasure-cap explanation under the same two-transition restriction.
- **svalrel** — Unconditional singleton predicate: in a nonempty single-erasure-cap explanation set, some position is necessarily retained and its supported source set contains exactly one identity; unknown for no feasible explanation.
- **arvsvalnen** — Observation erasure mask: bitset over ordered message positions marking observations whose source constraints are not applied in a hypothetical explanation.
- **bervsvalnen** — Erasure budget: integer upper bound on the number of observation positions discarded by an explanation.
- **cirvsvalnen** — Joint change-erasure feasible explanation: ordered policy path paired with an erasure mask such that retained source sets are nonempty and both independent budget limits are satisfied.
- **dorvsvalnen** — Erased-slot temporal continuity: an erased observation leaves its policy-path position and the adjacent-transition charges on both sides intact.
- **ervsvalnen** — Mask-conditioned path count: number of distinct complete allowance-policy paths admissible when the erased positions are fixed to a specified mask.
- **forvsvalnen** — Path-mask explanation multiplicity: cardinality of admissible ordered policy-path and erasure-mask pairs, counting repeated paths under different masks separately.
- **gervsvalnen** — Equally sized mask class: collection of all erasure masks having a designated Hamming weight over message positions.
- **horvsvalnen** — Minimum erasure weight: least number of erased observations among feasible explanations at a fixed transition cap.
- **irvsvalnen** — Minimum-weight mask family: erasure masks of least feasible Hamming weight that admit at least one compatible complete path.
- **jorvsvalnen** — Erasure-cap mask family: each distinct mask within the designated discard budget that has a nonzero compatible path count.
- **kervsvalnen** — Retention-possible set: complement of the forced-erasure intersection for a nonempty explanation family.
- **lorvsvalnen** — Possible erasure union: bitwise union of masks of all admitted explanations, indicating each individually discardable position.
- **mervsvalnen** — Forced erasure intersection: bitwise intersection of all admitted masks in a nonempty explanation family, identifying positions discarded in every one.
- **norvsvalnen** — Necessary retention set: positions outside the possible-erasure union of a nonempty explanation family.
- **orvsvalnen** — Optional erasure difference: positions in the possible-erasure union but not the forced-erasure intersection.
- **porvsvalnen** — Mask family ambiguity: number of distinct admitted discard masks exceeds one, even when a unique source is supported conditional on retention.
- **qervsvalnen** — Path-specific incompatible-slot mask: positions where a particular complete policy path supports no candidate source for the observed message.
- **rorvsvalnen** — Superset erasure condition: for a given policy path, a discard mask is valid exactly when it contains every incompatible slot and respects the erasure cap.
- **servsvalnen** — Mask inclusion closure: if a fixed policy path is feasible under one erasure mask, any superset mask within budget still fits that path.
- **torvsvalnen** — Erasure expansion capacity: the combinatorial number of masks within a declared cap containing a specified required-discard mask.
- **urvsvalnen** — Mask-specific policy marginal: at one ordered slot the set of policy indices occurring in complete compatible paths constrained by one erasure mask.
- **vorvsvalnen** — Retained-source projection: union of source candidates supported at one slot by feasible explanations that do not erase that slot.
- **wervsvalnen** — Erasure-conditioned singleton: retained-source projection contains exactly one identity, without asserting that any explanation must retain the slot.
- **xorvsvalnen** — Erasure-safe single assertion: complete explanation family nonempty, slot retained in every explanation, and retained-source projection singleton.
- **yervsvalnen** — Conditional assertion hazard: a retained-source singleton cannot justify an unconditional assertion when an admissible explanation erases that position.
- **zorvsvalnen** — Erasure-induced global recovery: a strict zero-erasure decoder has no compatible path but a positive erasure cap restores nonempty complete explanations.
- **avsvalnen** — Erasure-bound exhaustion: all feasible explanations require exactly the maximum permitted discards.
- **bevsvalnen** — Over-erasure-budget conflict: no explanation exists at the current erasure cap but a larger cap admits at least one under the same transition limit.
- **cavsvalnen** — Mask-first inference: enumerate budget-eligible erasure masks and compute compatible policy paths separately for each mask.
- **devsvalnen** — Path-first erasure enumeration: enumerate bounded-switch policy paths and admit each discard mask containing that path's incompatible positions.
- **evsvalnen** — Mask-specific unrestricted state: at an erased slot every policy index is locally admissible, independent of the discarded observation.
- **fevsvalnen** — Erasure-tagged source absence: a source identity is deliberately unspecified at a discarded observation, not proven absent in the underlying world.
- **gavsvalnen** — Erasure abstention overload: optional discards cover all positions, so a strict assertion rule withholds every source despite nonempty retained projections.
- **hevsvalnen** — Minimum-discard decoder: restrict feasible explanations to masks of the smallest compatible erasure weight before evaluating source projections.
- **ivsvalnen** — All-mask robust decoder: use every compatible mask within the allowed erasure cap, even if a lower-weight mask already explains the data.
- **jevsvalnen** — Minimum-discard miss: a genuinely contaminated position is not discarded by any minimum-weight explanation because its waveform remains compatible.
- **kevsvalnen** — Valid waveform replacement: substitute an observation emitted by a different source identity while preserving the declared physical channel model.
- **levsvalnen** — Replacement identity divergence: the intended pre-substitution source identity differs from the identity actually emitting the replacement waveform.
- **mevsvalnen** — In-model substitution indistinguishability: a foreign valid observation can be equally explained by an uncorrupted transmission of its emitting identity.
- **nevsvalnen** — Observation validity versus intent: physical compatibility of the received signal establishes neither the intended source nor whether it was substituted.
- **ovsvalnen** — Contaminated-slot label: evaluation-only marker identifying an intentionally width-altered or replaced observation, withheld from the inference algorithm.
- **pevsvalnen** — Clean-slot label: evaluation-only marker for a message whose observation was generated without deliberate contamination.
- **qevsvalnen** — Forced false erasure: a clean observation is discarded under every feasible explanation in a nonempty family.
- **revsvalnen** — Possible false erasure: at least one admissible explanation discards a clean observation.
- **sevsvalnen** — Forced contamination detection: a labeled contaminated slot is erased in all feasible explanations, conditional on nonempty inference.
- **tevsvalnen** — Possible contamination detection: a labeled contaminated slot is discarded by at least one feasible explanation.
- **uvsvalnen** — Clean-source retention: the true clean identity appears in the retained-source projection, regardless of whether erasure remains possible.
- **vevsvalnen** — Clean assertion loss: no unconditional unique assertion is made for a labeled clean observation.
- **wevsvalnen** — Contamination assertion error: a contaminated slot receives an unconditional unique assertion differing from the original intended identity.
- **xevsvalnen** — Erasure-world retention: the declared budgets admit the actual generating policy path paired with exactly the actual contamination mask and all retained true identities.
- **yevsvalnen** — Empty-family refusal: abstain on the whole batch when no path-mask explanation satisfies both declared caps, rather than treating every position as certainly erased.
- **zevsvalnen** — Mixed-cap failure isolation: assess whether increasing only the erasure budget, rather than the transition budget, restores complete explanations.
- **avunsvalnen** — Erasure-gap endpoint transition lower bound: between retained endpoints with only erased slots between them, unequal endpoint policies require at least one transition; equal endpoints require zero as a lower bound, not as proof of no transitions.
- **bevunsvalnen** — Mask-source monotonicity test: verify that raising the erasure cap cannot remove sources from any retained-source projection when using the all-mask family.
- **cevunsvalnen** — Conditional-output coverage: count positions with singleton retained-source projections before filtering out optional erasure.
- **devunsvalnen** — Unconditional-output coverage: count positions where a unique source is supported and all admitted explanations retain the observation.

## Fixed engineering status and lore
9/10 milestones (90%, +0 percentage points), unchanged checklist in the companion Milestones.md; independent blind recovery not tested. No sealed challenge material or key included. No outside contact. Fictional Lirun and Mavi independently converge on Undamakna; both unify their planets and ironically struggle over protecting Earth. Universal convergence and universal optimality remain fictional premises or hypotheses.

## Reproduction and next experiment
Run `node research/Undamakna-070-Run.js` from the repository root; requires the 063 calibration, 059/060 core, 068 design and 069 dictionary. Raw wave and inference logs grouped by regime in matching numbered files. Execution here used JavaScript with virtual module/filesystem adapters because the execution host was unavailable; no native Node or physical laboratory claim. Next: introduce independently transmitted relational/check symbols to test whether substitution is narrowed or exposed under a specific redundancy-channel assumption; quantify false assertions, abstention and extra symbols with adversarial counterexamples and separately test correlated replacement of data and checks. Keep the independent milestone and sealed protocol unchanged.
