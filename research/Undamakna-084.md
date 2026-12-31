# Undamakna 084 — Causal-domain probes and guarded adaptive distance

30 December 2026 · Apesoft Canada · guided mathematics and simulated wave research · successor to verified 083.

## Ledger and continuity

5,204 previously active headwords + 64 new defined base words − 0 retired = 5,268 active: 5,140 base and 128 lexicalized compounds. The baseline 220 timing drafts remain excluded. Twelve concurrent window-study drafts bring the publication-time excluded total to 232; all were checked for collisions. No normalized spelling or definition collision with previous active words or baseline drafts. Manual semantic review distinguishes domain-grouped metrics, intervention logic and fault budget guards from earlier scalar-marker terms; this is not a proof of all possible synonym relationships. No generated expressions counted as words. Existing arithmetic definitions (division, zero, fractions, signed operations, remainder, comparison and undefined cases) and speech/script rules are unchanged. The 083 private archive and numbered record match their recorded SHA-256; all 46 manifest paths and 27 dependencies in that ZIP verified, and native 083 runner reproduced its data and logs exactly. Private originals remain unchanged.

## Specification and teaching sequence

Previously the layout rank k in 0..5 represented one of the six unordered pairs in a four-reference topology; three shifted residues transmitted that rank. Expand only this optional metadata code to five slots: c_i(k)=(k+i) mod 7 for i=0..4. Distinct ranks disagree at every slot. This does not add five copies of the same physical channel, and does not change prior lexical codes. A marker fault domain is a nominated block of jointly susceptible slots, with each slot belonging to exactly one block; blocks are nonempty and partition the five positions.

Model five independently addressed calibration controls. When control i is stimulated, measure which positions react. The complete binary response matrix P has P_ij=1 precisely when control i activates slot j. A claimed partition requires all diagonal entries 1 and whenever P_ij=1, complete rows i and j are identical. This implies reflexivity, symmetry and transitivity: row equality gives P_ji=P_ii=1 and if P_jh=1 then P_ih=1. Conversely the equivalence classes of any reflexive, symmetric and transitive relation generate such rows. Reject missing rows and non-equivalence matrices; infer the distinct rows as domain masks. This finite calibration tests only the supplied interventions, not every possible physical disturbance.

Self-explaining demonstration: show five positions using counted flashes, stimulate them in indexed order, then indicate all positions reacting to each stimulus. A shared first pair produces masks [3,3,4,8,16], where bits zero and one are on for first two responses; individual separation produces [1,2,4,8,16]. Contrast [3,1,4,8,16], where reciprocity fails, and [3,7,6,8,16], which is reflexive and symmetric but not transitive because positions 0 and 2 both link to 1 but not to each other. Three teaching examples select the equivalence-partition rule uniquely among six supplied competing rules (diagonal alone, reciprocal, singleton-only, always, never). 14,149 distinct held-out matrix vectors agree with exhaustive partition matching. This is guided rule selection using known position framing, bits and candidate rules, not an independent recovery of semantics.

Let d count acquired domains (at least one nonerased slot). At hard singleton readings, distance of the grouped code equals d because any two different ranks disagree in every surviving domain. For e erroneous domains, 2e<d ensures at most one rank within radius floor((d−1)/2). For d=0 return all six. In this experiment six decoding rules: slot radius one; grouped radius one; uncapped adaptive radius; adaptive capped at one; one-fault guarded rule returns all six if d<3, otherwise grouped radius one; two-fault guarded rule returns all six if d<5, otherwise grouped radius two. When probes are invalid or absent, group-based rules retain all labels and pass ambiguity to reference filtering rather than claim a partition. Missing evidence is not a known-zero signal.

Guarding is essential when the intended tolerance is an upper bound, not a known exact error count. For one surviving domain with a substituted rank, radius zero can return a wrong singleton; the one-fault guard withholds restriction, retaining truth. With five domains and two corrupted, uncapped radius two corrects both, whereas fixed radius one rejects truth. Soft multiresidue supports do not supply the hard singleton distance guarantee. The conditional theorem uses the true transmission grouping; a valid calibration matrix can be false, and a calibrated grouping may change.

## Exhaustive tests

Enumerated 52 unlabeled five-position partitions. Probe trials: each exact matrix plus each one-bit and each unordered two-bit flip, 16,952 labeled cases. All 52 clean matrices reconstructed; 1,300/1,300 single flips rejected. Of 15,600 double flips, 15,500 rejected and 100 accepted a wrong valid partition; none recovered the true partition. A symmetric split can imitate a new valid domain structure. Independent exhaustive partition lookup agreed with matrix validation in every case. The 100 accepted false matrices are preserved as raw exceptions.

348,480 ordered hard cases across 52 partitions, six generating labels, five rival labels, zero/one/two actual whole-domain substitutions and all 32 scalar-erasure masks. These are labeled trials, not that many distinct observations. 2,090,880 candidate comparisons to an independent discrepancy-set oracle, zero discrepancies. Every one of 155,910 cases with 2e<d returned the correct unique label under the uncapped adaptive rule. Guarded-one retained truth in all 289,830 cases having e≤1, and guarded-two retained truth in all 348,480 cases having e≤2; these are retention counts, not unique outcomes. Five surviving independent domains with two errors: 300/300 correct at adaptive radius two, 300/300 empty at fixed radius one. Three surviving domains with one erroneous domain: 39,150 exact grouped recoveries, 5,700 empty under slot radius one. Two acquired domains with one error: 86,100 group-fixed ambiguous and adaptive empty; guarded-one retains all candidates. One acquired erroneous domain: 37,230/37,230 wrong adaptive singletons, but guarded-one retains all labels. No contradiction to the conditional theorem because 2e<d fails.

The full probe and hard tables are deterministically regenerated by the runner; saved SHA-256 digests fix the ordered rows. Public raw files include all accepted false calibration partitions and all wave rows; the summarized census contains exact stratum counts and illustrative hard cases. A disposable copy can save entire ordered censuses with --full-census; they are not required to reproduce the results.

## Simulated waves and common-mode counterexamples

40 distinct nonconstant cubic messages crossed with twelve regimes (480 paired rows), seed 84084. Known framing, seven residue bins, 6 samples/bin, positive gain .55–.95 and uniform bounded noise ±.08; threshold .3. Five simulated response-mask captures identify calibration rows, five marker captures encode rank, four scalar references and fourteen companion waveform captures support the prior payload rule. Erased rows and slots produce no acquisition. All data use a single simulation engine, not physical equipment. 13,200 newly simulated captures, including 960 multiresidue captures (some intentional calibration masks rather than noisy ambiguity), zero detector errors. The companion shift recovers the known slope in all rows. One reference group is substituted in each paired row, with strong reference layout rank 5, so results test marker and reference handling together.

Adaptive payload outcomes (correct / wrong / ambiguous / empty, 40 per regime):
- One error, five independent domains: 40 / 0 / 0 / 0.
- Two independent errors: 40 / 0 / 0 / 0; slot-fixed radius one rejects all markers.
- One independent error and two erased slots: 40 / 0 / 0 / 0.
- Three erased slots, no error: 40 / 0 / 0 / 0; one-fault guard does not restrict labels and preserves truth, but only 17 payloads uniquely correct.
- Three calibrated domains, two corrupted slots in one domain: 40 / 0 / 0 / 0; slot-fixed radius one rejects all markers.
- Two domains, one corrupted: 0 / 0 / 0 / 40; one-fault guard retains all labels, payload 17 correct and 23 ambiguous.
- All five slots in one domain, all corrupted: 27 / 10 / 3 / 0; adaptive marker wrong 40/40. Guarded-one yields 17 correct and 23 ambiguous, no wrong payload.
- Hidden bridge: singleton calibration valid, later three slots share a common fault; 27 / 10 / 3 / 0. Adaptive marker wrong 40/40; known actual-domain oracle correct 40/40, guarded-one yields 40 empty rather than wrong.
- One calibration bit flipped: 17 / 0 / 23 / 0; calibration rejected all 40.
- Two reciprocal probe bits deleted, false split: 0 / 0 / 0 / 40; calibration accepted wrong grouping all forty.
- One calibration row erased: 17 / 0 / 23 / 0; calibration rejected all forty.
- Soft pair supports: 27 / 0 / 13 / 0.

The hidden bridge and false split falsify the stronger claim that validated calibration proves true causal independence or future stationarity. Probe overhead is five extra captures compared with five marker slots (in the simulation each response row is one multibin capture). No claim about transmitter hardware, physical separation, natural dependence, efficiency or universal optimality.

## Grammar and worked examples

Eight new atoms salkav, salkem, salkir, salkol, salkun, salkash, salkesh, salkish operate on joint partition-rank witnesses. Existing prefix connectives varkor (and), varkal (or), krevneg (not), with outer scope zulkav (some), zulvar (all); unknown when the candidate family is empty or both evidence kinds are wholly absent. With absent markers but other evidence present, zero discrepancy is not a verified positive observation.

Worked contrast: suppose marker code rank five is acquired without error. Nominate (five singleton domains, rank zero) and (one combined domain, rank five). The first has at least three acquired domains but fails exact residue compatibility; the second fits every marker but has only one domain. Thus **zulkav salkav** and **zulkav salkem** are true; **zulkav varkor salkav salkem** is false. One shared witness is needed. This constructed diagnostic does not pretend that both candidates are recovered physical truths.

Eight atoms, two binary operators and eight right operands generate 8,128,2,048 distinct left-branching expressions at depths 0–2 (factor 16). Eight unary and sixteen complementary controls, then two scopes: 4,416 unique syntactic structures, 27 contexts, 119,232 checked evaluations, zero discrepancies or parser round-trip failures; eight malformed inputs rejected. 210 distinct finite-context truth profiles, not 4,416 unique meanings. All generated expressions excluded from vocabulary.

## Cross-medium and milestone status

Append lexical branch [76,64,64,80,80,80,80,80,80,80,80,80,80,i] for i=0..63, translated to digit pairs 9..17. All 5,204 prior lexical codes unchanged; 5,268 codes prefix-free. Separate known-code acoustic sine/cosine and optical intensity simulations each recovered all 57,884 digits, 5,268 headwords and 64 generated grammar scenes with zero errors. No physical capture or independent blind interpretation was performed. Fixed milestones 9/10, 90%, unchanged (+0 points). No sealed challenge asset accessed or sent. Lore unchanged: unrelated Lirun and Mavi discover Undamakna independently, unify their worlds, and ironically fight over protecting Earth; convergence and optimality remain fictional premises or research hypotheses.

Reproduce with node research/Undamakna-084-Run.js. --generate rewrites numbered exports in a disposable copy; --generate --full-census additionally writes the complete enumerated probe and hard-case JSONL tables. Archive contains the numbered report, sources, exact wave logs, exceptions, manifests and dependencies. Next: test repeat calibration and multiple independent intervention families under topology drift; constructive bounds on how many undetected changed matrices remain, without equating simulation with physical validation.

## New defined words

- **salkav** — At least three distinct nominated causal domains retain one or more acquired marker slots.
- **salkem** — No acquired marker domain contains a residue incompatible with the nominated five-slot topology code.
- **salkir** — The nominated layout satisfies the uncapped adaptive domain-distance radius computed from the nominated acquisition partition.
- **salkol** — The complete observed intervention matrix exactly equals the coactivation matrix predicted by the nominated causal partition.
- **salkun** — All five acquired marker slots occupy distinct acquired domains under the nominated partition.
- **salkash** — At least one nominated causal domain has lost every one of its marker slots to erasure.
- **salkesh** — Some nominated domain has both an erased marker slot and an acquired marker slot.
- **salkish** — Some domain containing at least two acquired marker slots has at least one unsupported predicted residue.
- **alsalvek** — Intervention index: the selected physical control channel whose disturbance is applied alone during a calibration trial.
- **belsalvek** — Coactivation response mask: binary vector identifying which marker positions react to a specified calibration intervention.
- **celsalvek** — Full intervention matrix: ordered collection of five coactivation response masks from separate indexed interventions.
- **delsalvek** — Coactivation diagonal: five self-response entries of the intervention matrix.
- **elsalvek** — Intervention reflexivity violation: at least one tested control fails to evoke a response in its own indexed slot.
- **felsalvek** — Coactivation reciprocity violation: a tested intervention affects another slot whose own intervention does not affect the first slot.
- **gelsalvek** — Coactivation transitivity violation: two activated pair relations imply a third pair relation absent from the observed matrix.
- **helsalvek** — Partition-equivalence certificate: complete binary response matrix defines a reflexive, symmetric and transitive relation on tested slots.
- **ilsalvek** — Coactivation class extraction: take the distinct response rows of a valid partition matrix as disjoint domain membership masks.
- **jelsalvek** — Partition reconstruction by exhaustive matching: identify the enumerated domain assignment whose full response matrix equals all observations.
- **kelsalvek** — Partial calibration matrix: intervention matrix with at least one entire response row unavailable.
- **melsalvek** — Conservative calibration rejection: refuse to assert a partition whenever a required row is absent or the matrix fails equivalence consistency.
- **nelsalvek** — Asymmetric calibration bit flip: toggle a non-diagonal cell without toggling its reciprocal cell.
- **pelsalvek** — Reciprocal calibration split: simultaneously delete both directed coactivations between two slots while preserving their self-responses.
- **qelsalvek** — Valid false partition: an altered response matrix still passes equivalence validation but encodes a different domain assignment than the generating one.
- **relsalvek** — Probe-model identifiability limit: two physical fault models give identical responses to every executed calibration intervention but differ at transmission.
- **alsalvor** — Restricted growth partition enumeration: append each indexed slot either to an existing block or to one newly created last block.
- **belsalvor** — Bell count at five slots: the number 52 of unlabeled set partitions of five indexed marker positions.
- **celsalvor** — Acquired-domain projection: discard every partition block whose marker slots are all erased.
- **delsalvor** — Domain multiplicity profile: sorted multiset of the number of slots in each block of a proposed partition.
- **elsalvor** — Domain occupancy count: number of acquired slots within a nominated domain after applying an erasure mask.
- **felsalvor** — Complete-domain erasure cardinality: count blocks with no surviving marker positions, distinct from the count of erased scalar slots.
- **gelsalvor** — Partial-domain erasure cardinality: count blocks with at least one surviving and at least one absent marker position.
- **helsalvor** — Acquired-domain code distance: minimum grouped disagreement among distinct five-slot marker labels after omitting entirely erased domains.
- **ilsalvor** — Domain discrepancy indicator: score one if any surviving marker coordinate in a block excludes the candidate code, zero otherwise.
- **jelsalvor** — Uncapped adaptive correction radius: floor of half the acquired-domain distance minus one half, with zero for absent evidence.
- **kelsalvor** — Capped adaptive correction radius: the smaller of one and the nonnegative uncapped domain radius.
- **melsalvor** — One-domain budget guard: make no marker restriction if fewer than three domains are acquired; otherwise admit candidates within one domain discrepancy.
- **nelsalvor** — Two-domain budget guard: make no marker restriction if fewer than five domains are acquired; otherwise admit candidates within two domain discrepancies.
- **pelsalvor** — Low-distance abstention: retain every layout label when available domain distance is insufficient to justify the declared fault budget.
- **qelsalvor** — Adaptive-radius contraction: reduction in the computed marker radius caused by erasing the last acquired slot in one or more domains.
- **relsalvor** — Adaptive-radius expansion: increase from radius one to radius two when five independent domains are acquired.
- **alsalnor** — Probe-generation partition: causal block assignment used to synthesize the calibration response matrix.
- **belsalnor** — Transmission-time partition: causal block assignment governing correlated marker substitutions during data reception.
- **celsalnor** — Partition stationarity premise: calibration and transmission share the same domain assignment throughout the relevant acquisition window.
- **delsalnor** — Unseen common-mode bridge: a later disturbance links multiple separately calibrated groups and changes their markers jointly.
- **elsalnor** — Calibration false separation: an inferred partition splits slots that share a transmission-time fault domain.
- **felsalnor** — Calibration false fusion: an inferred partition merges slots that occupy distinct transmission-time domains.
- **gelsalnor** — Concealed bridge counterexample: correct singleton calibration masks followed by a disturbance changing three of the five marker slots to a rival code.
- **helsalnor** — Domain-aware rejection margin: the number of additional domain discrepancies needed to exceed a candidate's current acceptance radius.
- **ilsalnor** — Probe rejection fallback: retain the full marker-layout hypothesis set when the intervention partition cannot be validated.
- **jelsalnor** — Conditional oracle partition: use the generating transmission-time grouping as a diagnostic comparator rather than a deployable inferred grouping.
- **kelsalnor** — Marker-label truth without payload truth: generating layout survives marker filtering but no reconstructed source matches the original.
- **melsalnor** — Marker-label loss with payload retention: generating layout is excluded while some alternative admitted layout still yields the original payload.
- **nelsalnor** — Calibration overhead ratio: number of intervention-mask captures divided by the number of scalar marker captures in one framed transmission.
- **pelsalnor** — Calibration replay vulnerability: historical valid response matrix is reused despite a changed transmission-time fault assignment.
- **qelsalnor** — Intervention coverage boundary: class of fault mechanisms actually exercised by the finite set of calibration controls.
- **relsalnor** — Stationarity falsification witness: observed later joint response inconsistent with the previously inferred domain assignment.
- **alsalnur** — One-domain retention guarantee: the generating marker label remains in the one-domain guarded output under a correct partition and at most one domain discrepancy.
- **belsalnur** — Two-domain retention guarantee: the generating marker label remains in the two-domain guarded output under a correct partition and at most two domain discrepancies.
- **celsalnur** — Adaptive hard uniqueness stratum: hard-marker cases satisfying twice the observed erroneous-domain count strictly below acquired-domain distance.
- **delsalnur** — Reduced-distance ambiguity counterexample: two acquired domains each support a different valid dephased label, so one-error correction cannot identify either uniquely.
- **elsalnur** — Guarded retention versus resolution tradeoff: compare false exclusion avoided by withholding a marker restriction with additional surviving layout labels.
- **felsalnur** — Domain-radius out-of-model singleton: a unique marker interpretation obtained after the actual number of altered domains exceeds the assumed correction radius.
- **gelsalnur** — Causal probe false-certainty rate: fraction of calibration observations passing partition validation while reconstructing a wrong generating domain assignment.
- **helsalnur** — Probe-to-transmission mismatch rate: fraction of accepted calibration partitions differing from the actual later transmission grouping.
