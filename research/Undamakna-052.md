# Undamakna 052 — Three-label source hypotheses and joint wave-period support
Apesoft Canada experimental language research · 29 December 2026

## Ledger and continuity

Inherited 3,156 active entries: 3,028 from numbered Library records 001–048, plus 64 each from verified interim 050 and 051. The 049 draft proposals remain excluded. Added 64 provisionally registered distinct defined base entries, zero retired: 3,220 active (3,092 base, 128 lexicalized compounds). No phrases, possible combinations or spelling variants counted. All 3,220 spellings and normalized glosses checked for exact uniqueness; conceptual distinctions reviewed against prior source, graph, support and mathematical terms, without claiming an exhaustive semantic synonym proof. Mathematical priority audit confirms prior division (div, rational nonzero divisor), zero (nul), fraction (fra), Euclidean remainder (rem), undefined (vekra), signed arithmetic/comparisons remain unchanged. New branch is mathematical finite set intersection and constrained source partition optimization.

## Exact mathematical model

A permitted source partition may consist of singleton, eligible doubleton and eligible tripleton blocks. Let H be the set of eligible non-singleton blocks (sizes two or three), let S be an omitted-label mask, f the maximum corrupted actual sources, and a the merge expenditure (not count of non-singleton blocks). A block B spends |B|-1 units. For a packing P of pairwise disjoint eligible blocks contained in S, saving is sum(|B|-1). Maximize the saving subject to expenditure at most a. The exact cost is |S| minus that optimum; S is feasible iff cost is at most f. Proof: every partition of S gives disjoint non-singleton blocks and its singleton count fills the remaining labels, and every packing becomes a partition by making unmatched labels singleton, also extending exterior labels as singletons. Restricting a corrupted partition to its corrupted whole blocks gives the corresponding packing. A pivot recursion either leaves the smallest label singleton or reserves one eligible block containing it, subtracting that block's expenditure and removing its vertices. Base case empty mask or zero budget. This computes the optimum without greedily double-counting overlapping blocks.

Example: labels 0,1,2 all pair-compatible with an eligible whole triple. With all three omitted, a=2, cost is 1 if triple allowed, 2 if only pairs are allowed. With a=1, triple is not affordable even though one non-singleton block would fit a block-count budget. Tested on every rank-two/three eligibility family on four labels (10 possible non-singleton blocks, 1,024 families), all 16 subsets and four budgets, against separately enumerated partitions: 65,536 checks, 0 mismatches. Pair-only approximation strictly overcharged 4,906 cases; conflating expenditure with merged-block count changed 3,008 cases.

## Grounding from calibrated timing signals

Reuse the insertion/deletion-tolerant period projection from 051: enumerate zero or one extra observed onset, every ordered retained ordinal assignment, constrain phase and period by bounded pairwise differences, divide exact closed period intervals by positive calibration bounds, union without convexification. The common-period witness for three labels is the intersection of their recovered period unions. If intersecting the known supports gives empty set, exclude even if a third is unknown; otherwise unknown remains possible rather than ruled out. True eligibility means possibility under the single shared nominal oscillator assumption, not source identity. Counterexample: sets {20,40}, {20,60}, {40,60} each pair intersects but no common value exists. A convex hull or clique detector can falsely admit the triple. Enumerated all 512 ordered three-support cases on three discrete reference periods, including unknown states: 0 mismatches, 6 ordered phantom cliques, 133 unresolved outcomes.

Wave simulation: two synthetic sampled pulse shapes (square and shaped envelope), 100 batches each of 12 labelled pilots. Nominal periods [25,25,25,50,50,50,70,83,96,109,122,135], scale 0.92–1.08, ±2 sample event jitter, bounded quadratic drift ±2 samples, gain 0.26–1 and additive noise ±0.04, threshold detection, 0–3 removed true pulses and optional one separated false onset. Calibration interval supplied, jitter/drift/quantization combined bound five samples; known pulse count 11 and allowed nominal projection range supplied. All 2,400 true waveform onset sets recovered exactly (including 1,179 inserted onsets); all 2,400 true nominal periods retained. In 200 batches every one of 1,200 genuine pair tests and 400 genuine triple tests was retained; no nontruth triple among 43,600 was retained; all 200 batch eligibility families matched the predetermined groups. Across 44,000 triple checks no unresolved or clique-only false triple occurred in these easy separated-period simulations; the disconnected-support synthetic finite-set counterexamples remain necessary. No physical hardware, no actual source identification, no claim these rates generalize. Two insertions, insufficient events, unjustified oscillator or calibration premises can invalidate the approach.

## Teaching design regression and repair

The prior 117-row 12-label plan is certified only for two disjoint pair triangles (eligible pair masks 3,5,6,24,40,48): 1,482 cuts, 4,077 unions, 62 maximal unions. Add triple mask 7: 1,547 cuts, 4,089 unions, 10 maximal unions (one size 9, nine size 11); old plan fails 9 of 10. Add triple mask 56 too: 1,612 cuts, all 4,096 masks occur as two-cut unions, maximal full mask only. Concrete full cover 455 (labels 0,1,2,6,7,8) and 3640 (labels 3,4,5,9,10,11), each consisting of one triple and three singleton sources. No 12-label plan, however many observations per label, guarantees common rows in this model. This is a model-specific no-survivor nonidentifiability obstruction, not failure of wave transmission.

For the one-triple case, deterministic row addition then removal repaired the plan to 121 rows, initially expanding from 117 to 202 rows before pruning. All 10 maximal obligations passed. On every one of 237 feasible six-label cuts, two guided numerical corruptions (XOR legal even-parity mask and next-payload substitution), 474/474 recovered the exact complete role mapping. The two-triple case retains the 145-row fourteen-label fallback: all 91 possible surviving pairs independently pass the map and role certificate. With f=4 and a=2, every cut has at most six labels; two cuts omit at most twelve, so fourteen always leave >=2, regardless of rank-three eligibility. We do not credit a proof of globally optimal row count. Prior lower bound 143 and previous 100 numerical fallback cases remain inherited; this sweep rechecked exact certificates but did not rerun that fallback numerical subset.

## Grammar and compositional growth

Eight new executable atoms (first eight entries) specify exact joint support, known conflict, unresolved support, phantom clique, affordable triple, strict cost gap, full-union cover and certificate status. Inherited prefix varkor (AND), varkal (OR), krevneg (NOT) use strong Kleene values 0 false, 1 true, 2 unresolved. A context supplies named support triple plus independently selected eligible block, budget, cut and plan status. Example: varkor trazfal krevneg trazhek means “the three pairwise overlaps are nonempty but joint overlap is empty, and it is not the case all three share a period.” True for the three disconnected support sets above. Unresolved input stays unresolved unless known inputs settle the connective. Left-branch grammar E0=8 atoms; E(d+1) is E(d) followed by a choice of binary connective and one atom, in prefix order, giving 8×16^d distinct syntax strings at exact depth d. Test d=0,1,2 and 8 unary forms: 2,192 unique structures, all parse/serialize; 17,536 evaluations across eight explicit fixtures, 0 discrepancies versus independent possible-truth-value connective evaluator; 70 observed truth profiles, not unique semantic meanings; all eight malformed examples rejected. The context fixtures vary separate selected objects; they are not eight end-to-end physical measurements. Other 56 glossary entries are definitions, not individually demonstrated in blind or wave semantic tests.

## Wave code regression test

Reconstructed all historic word forms in original order, appended only registered 050–052 entries. Inherited digit-pair branch extended from 051 branch index 72 to 052 index 73 under the same reserved parent 76,64,64. All 3,220 distinct codes remain prefix-free at digit-pair boundaries. Shuffled entire lexicon transmitted using known 64-sample slots, nine tone bins 9–17, arbitrary phase, gain 0.3–0.9 and sample noise ±0.05; independently simulated nine-channel optical envelope signal with same gain/noise range. 23,112 digits per medium, zero digit errors, 3,220/3,220 words per medium recovered (6,440 simulated word transmissions). Known grid and codebook, no independent meaning recovery.

## Fixed checklist and limits

Engineering 90%, unchanged (9/10). Prior milestones are historical, not newly re-earned. Milestone 10 remains incomplete; independent investigators have not been contacted or exposed, sealed challenge assets/answer keys have not been opened or transmitted. Guided finite-family inference and known-code wave transport are not a proof of language being independently deducible. Mathematical source optimization is separate from actual physics. No real physical acquisition, open-world generalization, or confidence in Nobel recognition established. No regressions in completed checklist criteria were measured; prior restricted teaching plan explicitly regresses under enlarged source hypothesis, fixed for one triple and rejected for two triples. The game lore remains fictional: unrelated Lirun and Mavi independently discover Undamakna, recognize planetary unity as needed for advancement, and paradoxically conflict over protecting Earth.

Next: measure sensitivity to uncertainty in the physical support sets, including near-harmonic and overlapping nominal periods, zero-width boundary tolerances, and alternative clock models; derive conservative triple eligibility under shifted scales and test a nontrivial phantom clique generated from actual waveform pilots rather than finite supports. Consider tighter fourteen-label schedules; do not expose blind material.

## New lexicon

- **trazhek** — Three selected valid pilot supports share at least one exact rational nominal period.
- **traznul** — Intersection of the known supports among three selected pilots is empty, irrespective of an unresolved third pilot.
- **trazusk** — A three-label eligibility decision is unresolved because one or more pilot supports are unknown and the known supports do not conflict.
- **trazfal** — All three pairwise intersections are nonempty but the exact three-way intersection is empty.
- **trazcap** — A selected tripleton source block is eligible and fits the remaining merge-expenditure allowance of at least two.
- **trazdif** — A selected cut has strictly lower minimum source cost when eligible triples are allowed than under the same pair-only model.
- **trazcov** — A selected pair of triple-enabled admissible cuts has union equal to the entire labelled universe.
- **trazsur** — A selected teaching plan passes every maximal two-cut union certificate of the triple-enabled source model.
- **azhetrum** — Triple-source block, one hypothetical source containing exactly three distinct observed labels.
- **bezhetrum** — Rank-three eligibility family, permitted non-singleton source blocks have either two or three labels.
- **cezhetrum** — Tripleton expenditure, two units of merge budget consumed by a single three-label source block.
- **dezhetrum** — Mixed-rank source packing, vertex-disjoint collection of eligible pairs and triples within an omitted-label set.
- **ezhetrum** — Weighted eligible-block saving, sum of each selected block cardinality minus one over a mixed-rank packing.
- **fezhetrum** — Expenditure-constrained packing optimum, largest total block saving attainable without exceeding the assigned total merge allowance.
- **gezhetrum** — Mixed-rank minimum cut source charge, omitted cardinality minus the expenditure-constrained packing optimum.
- **hezhetrum** — Tripleton extension gap, pair-only minimum source charge minus triple-enabled minimum source charge for the same cut and expenditure.
- **azheldar** — Non-singleton count budget, bound on the number of merged blocks regardless of their cardinalities.
- **bezheldar** — Budget interpretation disagreement, different minimum source charges under equal numerical block-count and merge-expenditure limits.
- **cezheldar** — Pivot singleton recursion branch, leave the selected lowest-index remaining label unmatched and recur on the residual mask with unchanged allowance.
- **dezheldar** — Pivot triple recursion branch, reserve an eligible three-label block containing the pivot and recur after removing all three labels and two allowance units.
- **ezheldar** — Pivot pair recursion branch, reserve an eligible two-label block containing the pivot and recur after removing both labels and one allowance unit.
- **fezheldar** — Residual packing state, ordered pair of remaining label mask and unspent expenditure allowance in the exact recurrence.
- **gezheldar** — Weighted packing terminal state, empty remaining mask or zero allowance makes additional merge saving zero.
- **hezheldar** — Partition-enumeration oracle, enumerate all singleton-pair-triple partitions of a finite cut then minimize the number of blocks subject to eligibility and expenditure.
- **azhevik** — Triple-block induced restriction, retain only eligible tripletons wholly contained in the omitted mask.
- **bezhevik** — Eligible-block overlap conflict, two proposed merged blocks cannot coexist because their label intersection is nonempty.
- **cezhevik** — Pair-triple competition, a feasible pair and a feasible triple sharing a label require choosing at most one of them in a partition.
- **dezhevik** — Disjoint triple coexistence, two permitted triple blocks have no common labels and jointly require four expenditure units.
- **ezhevik** — Triple budget bottleneck, an otherwise eligible triple is unusable when its residual expenditure allowance is one.
- **fezhevik** — Triple-only saving jump, a single eligible triple may permit a saving of two relative to singleton partitioning.
- **gezhevik** — Pair-only false rejection fixture, three labels with permitted triple but only one source fault and two expenditure units are feasible under triple packing yet infeasible under pair packing.
- **hezhevik** — Full-rank singleton extension, extend a packing on the omitted subset to the entire label universe by keeping all exterior labels singleton.
- **azhesol** — Disconnected-support triple intersection, intersection of three finite unions of closed rational intervals computed without convexification.
- **bezhesol** — Interval-component cross product, ordered choice of one connected support interval from each selected pilot before testing intersection.
- **cezhesol** — Joint lower endpoint, maximum of the chosen three component lower endpoints.
- **dezhesol** — Joint upper endpoint, minimum of the chosen three component upper endpoints.
- **ezhesol** — Joint component feasibility, chosen closed intervals share a point exactly when their joint lower endpoint does not exceed their joint upper endpoint.
- **fezhesol** — Degenerate joint witness, a triple overlap consisting of one rational point because the joint endpoints coincide.
- **gezhesol** — Triple support coalescence, merge overlapping closed intersections of component triples into a canonical disjoint union.
- **hezhesol** — Pairwise-overlap false clique, the three pairwise nonempty intersections have no single common period.
- **azhemun** — Known-only joint conflict, empty intersection among resolved member supports suffices to exclude the whole proposed shared-period block even with unresolved other members.
- **bezhemun** — Unknown-compatible triple retention, retain an unresolved triple candidate when the resolved members have a common feasible period or no resolved members exist.
- **cezhemun** — Universal unknown support interpretation, treat an unresolved pilot as imposing no period exclusion rather than imposing an empty feasible set.
- **dezhemun** — Triple proof asymmetry, a known-only contradiction proves model incompatibility while nonempty overlap establishes only possibility, not common physical origin.
- **ezhemun** — Shared-oscillator triple truth, three labels generated with identical nominal period by the same simulated oscillator hypothesis.
- **fezhemun** — Triple truth exclusion count, number of simulated genuine shared-period tripletons rejected by the joint-support rule.
- **gezhemun** — Nontruth triple retention count, number of three-label subsets not designated genuine shared-period triples but retained as possible source blocks.
- **hezhemun** — Clique-to-hyperedge refinement count, number of candidate triples retained by all pair checks but excluded by the exact joint-period rule.
- **azhezen** — Triple-induced cut enlargement, newly admissible omission masks when eligible triples are added with fixed pair eligibility and allowances.
- **bezhezen** — One-triple certificate stress family, two disjoint pair-overlap triangles with only the first triangle additionally eligible as a whole triple.
- **cezhezen** — Two-triple certificate stress family, both disjoint pair-overlap triangles additionally eligible as whole triple source blocks.
- **dezhezen** — Disjoint six-label cover construction, assign one eligible triple and three singleton labels to each of two disjoint omission masks covering twelve labels.
- **ezhezen** — Single-survivor certificate obligation, a maximal omission union leaves one label which must by itself identify every required map key and the role order.
- **fezhezen** — Triple-driven zero-survivor obstruction, two independently feasible triple-enabled cuts eliminate all labels between their competing explanations.
- **gezhezen** — Rank-three universal cut ceiling, every admissible cut has cardinality at most the source fault bound plus the merge expenditure bound even when triple blocks are allowed.
- **hezhezen** — Triple-aware fourteen-label fallback, require identification from every pair of surviving labels when two cuts can each omit at most six of fourteen labels.
- **azhekor** — Triple-induced certificate regression count, number of maximal cut unions failing an inherited schedule after newly permitted triple blocks are admitted.
- **bezhekor** — Single-survivor row repair, add teaching observations to a label until it alone identifies the complete required map and role assignment.
- **cezhekor** — Post-repair row elimination, remove one teaching row only when every triple-model maximal-union obligation remains satisfied.
- **dezhekor** — Triple-aware schedule overhead, difference in teaching row counts between repaired and inherited plans under otherwise equal fault and expenditure bounds.
- **ezhekor** — Full-family eligibility signature, canonical ordered list of all retained pairs followed by all retained triples for one simulated multi-label pilot batch.
- **fezhekor** — Family-exact batch count, number of simulated batches whose retained pair and triple sets exactly match the predetermined shared-period groups.
- **gezhekor** — Finite-support phantom-clique oracle, enumerate nonempty subsets of a finite period grid and compare all pair overlaps with the exact joint intersection.
- **hezhekor** — Physical-source nonidentifiability under common cadence, distinct transmitters can share a nominal oscillation rate while remaining distinct actual fault sources.