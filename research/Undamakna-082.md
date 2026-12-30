# Undamakna 082 — Minimum-cost modular reference groups and uncertain fault topology

30 December 2026 · Apesoft Canada · guided computational research · successor to verified 081.

## Ledger and continuity

5,076 previous active words + 64 new defined base words − zero retired = 5,140 active (5,012 base, 128 lexicalized compounds). 192 separately indexed timing drafts remain excluded. Exact spelling and normalized definition checks cover all 5,076 prior active entries and 192 drafts; no collisions. The words describe distinct specialized concepts and predicates, not 64 independently grounded meanings; no aliases or generated structures counted. Existing zero, division, signed arithmetic, fractions, remainders, undefined cases and comparisons unchanged.

## Mathematical specification

Use the shared nonconstant polynomial and unit-shift companion from 080–081, which identifies slope a in F7 under exact shared-map and known-framing assumptions. The six distinct reference catalogue laws are linear at receiver t=0 and t=1 (L0,L1); square at t=0 and t=1 (S0,S1); shifted-square (s−1)² at t=0 and t=1 (T0,T1). A design selects laws without reuse and allocates all selected laws among three disjoint nonempty unordered groups. Cost counts scalar positions. At each of six nonzero slopes, minimum group distance three requires every group individually injective in the seven offsets. Enumerate all 4⁶ assignments (unused or one of three named groups), keep only canonical sorted-group order. Independently compare distance enumeration over 126 slope/offset pairs and group injectivity. Minimum within this catalogue, not a claim of global optimality.

Each linear reading is injective; each singleton square is noninjective. In general the quadratic response (at+b−h)²=(b−c)² has center c=h−at. A pair identifies b exactly if centers differ, since subtracting squares gives 2(c2−c1)b+c1²−c2². Same coordinate with distinct shifts or same shift with distinct coordinates ensures distinct centers for each allowed nonzero slope. Cross-coordinate cross-shift pairs coincide for one allowed slope (counterexample: S0 and T1 at a=1 both have center zero). Thus three disjoint singleton groups cannot reach distance three here; two linear singletons plus an injective quadratic pair do. This reduces the six scalar positions of 081's strong design to four (one-third reduction), while keeping the same hard group-distance guarantee. It does not show the groups are physically independent.

Exact allocation counts: cost 3: 20 designs, 0 distance-three; cost 4: 90 designs, 4 distance-three; cost 5: 150 designs, 24 distance-three; cost 6: 90 designs, 27 distance-three. All 350 design rows and their grouped distance histograms saved. Four cost-4 solutions: linear singletons plus either S0/S1, S0/T0, S1/T1, or T0/T1.

## Uncertain grouping and counterexamples

Fix positions [L0,L1,S0,T0]. The nominal design pairs positions 2 and 3 (zero-based), with both linear readings separate. There are six possible partitions consisting of one pair and two singleton groups. For each candidate offset, compute unsupported acquired predictions, ignore missing scalar readings, and charge one per group containing at least one unsupported reading. The hard group-correction guarantee 2e+s<d from 081 assumes correct declared groups and singleton supports; partially absent groups do not automatically inherit that guarantee.

Compare strict (zero scalar misses), nominal grouping at group radius one, actual generating grouping at radius one (diagnostic, not provided to a receiver), union over all six layout hypotheses, and intersection over all six. Under this particular hypothesis family, the union is equivalent to scalar radius two (zero or one misses always fit; two misses can be paired; three cannot fit). The intersection is equivalent to scalar radius one (two misses fail in every layout that separates them). These statements allow absent readings and set-valued supports as long as miss flags are computed as defined, not a guarantee that a decoded map is genuine. All 672 constructed miss-mask cases satisfy both equivalences.

Guided teaching controls: transmit matched/mismatched reference outcomes, here represented as residue supports, for hypothetical map a=1,b=0. With the first two positions incompatible and both square readings compatible, the correct existential-layout answer is yes; with the first three positions incompatible, no. These two contrastive examples disambiguate union from strict, nominal, intersection, constant-yes and constant-no alternatives within the supplied six-hypothesis family. The identified rule matches all 670 withheld constructed cases. This is bounded candidate induction with supplied laws, roles and examples, not independent discovery or a blind test.

At a=1, b=0 versus alternate b=1, take observed residue vector [1,2,0,1] (one-hot masks [2,4,1,2]). Under actual linear-pair corruption, original offset 0 fits and offset 1 does not. The nominal square-pair hypothesis instead returns only offset 1. Union admits both 0 and 1; intersection admits neither. This is a concrete counterexample to assuming independent reference grouping or treating a singleton as authenticity.

## Executed exhaustive controls

All 4,536 ordered hard substitution rows across six slopes, seven generating offsets, six different alternate offsets, six pair placements, three replaced reference groups per placement. The nominal 756 rows recover uniquely under the nominal design. Union retains truth for all but only 360 are correct singletons (396 ambiguous); intersection returns 576 correct and 180 empty. In the other 3,780 rows, nominal assumption yields 2,664 correct singletons, 396 false singletons, 720 empty. The actual-placement decoder retains all 3,780, uniquely recovers 3,288 and leaves 492 ambiguous. Union retains all 3,780, 1,836 correct singletons and 1,944 ambiguous. Intersection yields 2,664 correct, 216 wrong and 900 empty. This shows both that topology uncertainty costs uniqueness and that intersecting plausible layouts can eliminate the correct answer.

## Executed simulated wave tests

40 distinct nonconstant payloads crossed with nine modes (360 paired rows). The source and distinct alternate offset are fixed within each nine-mode block (seed 82081). Shared receiver vector and shifted companion comprise 14 scalar acquisitions; calibration comprises up to four. Each active residue support is rendered in seven bins, six samples per bin, gain [.55,.95), bounded uniform noise [−.08,.08), known framing, threshold ≥.3. 6,428 total simulated captures, of which 471 contain multiple active residues, and zero extraction errors. All 34,272 candidate-profile comparisons agree with the separately coded support-set oracle. The 360 cases are paired across 40 sources, not independent measurements. All support means, detected masks, candidate offset lists and projected payload families retained. Hard and soft faults injected before the detector; no unknown physical noise, clocks or boundaries tested here.

Each mode, nominal / union / intersection payload outcomes as correct-singleton, wrong-singleton, empty, ambiguous:
- clean: 40, 0, 0, 0 / 40, 0, 0, 0 / 40, 0, 0, 0
- nominalFault: 40, 0, 0, 0 / 22, 0, 0, 18 / 31, 0, 9, 0
- linearPairFault: 0, 40, 0, 0 / 0, 0, 0, 40 / 0, 9, 31, 0
- otherFault: 31, 1, 8, 0 / 19, 0, 0, 21 / 31, 0, 9, 0
- twoDomains: 0, 40, 0, 0 / 0, 19, 0, 21 / 0, 28, 12, 0
- faultErasure: 0, 0, 0, 40 / 0, 0, 0, 40 / 12, 9, 0, 19
- cleanSoft: 28, 0, 0, 12 / 4, 0, 0, 36 / 33, 0, 0, 7
- faultSoft: 22, 0, 0, 18 / 3, 0, 0, 37 / 22, 1, 7, 10
- pairedSoft: 0, 0, 0, 40 / 0, 0, 0, 40 / 0, 0, 0, 40

One nominal group substitution: nominal correct 40/40; union correct 22/40, 18 ambiguous; intersection 31 correct, nine empty. One actual linear-pair substitution: nominal 40/40 wrong; union retains truth but all 40 ambiguous; intersection gives nine wrong and 31 empty. In two-group substitution, even union has 19 wrong unique and 21 ambiguous with truth retained in only 21; the one-group premise is violated. Soft supports further erode unique recovery. Union support masks for two complete signatures leave all 40 ambiguous even strictly. This is a known-code simulated test, not physical acquisition or independent meaning recovery.

## Grammar and worked example

Eight new atoms measure admission by the six layouts and particular evidence patterns. Existing prefix varkor (AND), varkal (OR), krevneg (NOT); outer zulvar (all candidates), zulkav (some candidate). Unknown when candidate family empty or all positions absent. In a diagnostic family with offsets 0 and 2, slope 1 and support singleton readings [2,3,0,1], candidate 0 has two misses (linear pair) so precisely one layout admits it; candidate 2 has one miss so all six admit it. **Zulkav plenkem** (some candidate has exactly one admitting layout) and **zulkav plenkir** (some candidate has all six admitting layouts) are individually true; **zulkav varkor plenkem plenkir** is false because no single candidate satisfies both. The expressions require a joint witness, not separate witnesses. The grammar diagnoses a declared family; a diagnostic family need not be the strict fit family.

Eight atoms and two binary operators with an eight-choice right operand yield 16-fold branching per depth: 8,128,2,048 left-branch expressions at depths zero through two. Eight unary and sixteen complement controls plus two scopes give 4,416 different syntactic structures. Evaluated across 42 contexts (including explicit hard miss masks and missing/off-support cases), 185,472 direct-versus-bitset evaluations, zero mismatches or parser round-trip failures; 8/8 malformed inputs rejected. 76 observed finite-context truth profiles; not 4,416 distinct meanings, not a universal equivalence test.

## Cross-medium and regression

New prefix branch [76,64,64,80,80,80,80,80,80,80,80,i], i=0..63; digit-pair alphabet 9..17. All 5,076 inherited codes unchanged, 5,140 distinct pair-boundary prefix-free codes. Simulated acoustic quadrature and optical intensity known-code detectors each recover 53,704 digits, all 5,140 headwords and 64 statements (344 grammar tokens), zero errors. Separate from 6,428 support captures. No new speech or script design; no physical acquisition. Recomputed the prior 081 experiment, grammar and cross-medium summary with exact matching recorded results. The current environment supports JavaScript execution only; the Node runner is supplied for reproduction, but native Node invocation was not performed here.

## Milestones, lore and next experiment

9/10 fixed engineering milestones, 90%, unchanged. Milestone 10: independent blind interpretation untested; sealed investigator material untouched and excluded. Universal decipherability, convergence and optimality remain hypotheses or fictional premises. Lirun and Mavi independently discover Undamakna in the fictional universe, unify their respective planets and ironically fight over protecting Earth.

Next: add explicit, independently acquired group-topology markers and bounded marker corruption to distinguish plausible grouping from actual grouping; test if adding a marker can reduce false singletons without relying on perfect topology. Do not use blind assets.

Reproduce with node research/Undamakna-082-Run.js. The previous dictionary is a required dependency. The numbered sources, full hard and wave logs and exact checksums are archived in the language-only research export.

## New defined words

- **plenkav** — For a selected offset, none of the six pair-and-two-singleton reference partitions admits the observed support at group radius one.
- **plenkem** — For a selected offset, precisely one of the six pair-and-two-singleton reference partitions admits the observed support at group radius one.
- **plenkir** — For a selected offset, all six pair-and-two-singleton reference partitions admit the observed support at group radius one.
- **plenkol** — Both quadratic readings match acquired supports while at least one of the two acquired linear readings is incompatible with the nominated offset.
- **plenkun** — The nominal partition rejects the nominated offset at group radius one, but at least one alternative pair placement admits it.
- **plenkash** — Both acquired linear readings are incompatible and both acquired quadratic readings are compatible with the nominated offset.
- **plenkesh** — Both acquired quadratic readings are incompatible and both acquired linear readings are compatible with the nominated offset.
- **plenkish** — Exactly one of the four scalar readings is absent, and at least one other acquired reading is incompatible with the nominated offset.
- **alplenan** — Disjoint reference catalogue allocation: select scalar laws without reuse and distribute each selected law into exactly one nonempty reference group.
- **belplenan** — Unused catalogue law: a candidate reference function-coordinate combination absent from every group in a proposed allocation.
- **celplenan** — Canonical unordered group arrangement: order internally sorted disjoint groups by their least catalogue index so labels do not multiply the census.
- **delplenan** — Scalar calibration cost: total number of selected scalar positions across the nonoverlapping reference groups.
- **elplenan** — Cost-conditioned design census: count each canonical three-group allocation at one selected scalar budget exactly once.
- **felplenan** — Distance-qualified design count: number of canonical allocations whose slope-uniform minimum group distance reaches the specified threshold.
- **gelplenan** — Minimum-cost distance frontier: smallest scalar budget among enumerated designs meeting the stipulated grouped distance target.
- **helplenan** — Within-catalogue feasibility certificate: an actual disjoint allocation and its checked slope-uniform grouped distance, witnessing attainability of its scalar cost.
- **ilplenan** — Catalogue lower-bound certificate: exhaustive absence of distance-qualified allocations at every admissible smaller scalar cost.
- **jelplenan** — Budget infeasibility stratum: all canonical allocations at a fixed cost fail the stipulated minimum group distance.
- **kelplenan** — Excess-cost margin: difference between the scalar cost of a feasible allocation and the minimum feasible cost over the same catalogue.
- **melplenan** — Distance-optimal count at fixed cost: number of allocations attaining the largest slope-uniform grouped distance available at that cost.
- **nelplenan** — Singleton injectivity prerequisite: a one-reading group qualifies for grouped distance three only if its scalar law distinguishes every offset at every allowed slope.
- **pelplenan** — Three-singleton design obstruction: the six-law catalogue has only two individually injective laws, making three disjoint qualifying singleton groups impossible.
- **qelplenan** — Two-linear-plus-quadratic-pair construction: allocate the two different linear readings to separate groups and complement them by an injective pair of quadratic readings.
- **relplenan** — Catalogue cost saving fraction: the previous six-scalar cost minus the new feasible cost, divided by the previous six-scalar cost.
- **alplenek** — Quadratic center at fixed slope: offset at which a reference value of the form (a t+b−h) squared reaches zero, namely h−a t.
- **belplenek** — Center-separation invariant: difference of the two quadratic centers at the given slope, independent of the candidate offset.
- **celplenek** — Center-coincidence slope: allowed nonzero slope for which two chosen quadratic references have the same center.
- **delplenek** — Slope-uniform distinct-center pair: two quadratic laws whose centers remain different for every allowed nonzero slope.
- **elplenek** — Conditional center-pair offset inversion: subtract two distinct-centered square values to obtain a linear equation for the offset.
- **felplenek** — Quadratic reflection partner: offset reflected about the center, giving the same chosen quadratic residue as its original.
- **gelplenek** — Coincident-center pair degeneracy: two quadratic reference laws provide identical functions of offset when their centers coincide.
- **helplenek** — Same-coordinate distinct-shift pair: two shifted-square laws taken at one receiver coordinate with different constant shifts.
- **ilplenek** — Same-shift distinct-coordinate pair: two quadratic laws with a common shift taken at different receiver coordinates.
- **jelplenek** — Cross-shift and cross-coordinate pair: two quadratic readings whose source shifts and receiver coordinates both differ.
- **kelplenek** — Slope-conditioned quadratic pair collision count: count unordered distinct offsets that agree in both chosen quadratic evaluations at a specified slope.
- **melplenek** — Slope-uniform pair collision count: sum of the fixed-slope quadratic pair collision counts over all allowed nonzero slopes.
- **nelplenek** — Center coincidence counterexample: give a nonzero slope and two distinct offsets reflected about the common center to demonstrate failure of a candidate pair.
- **pelplenek** — Independent-center contrast coefficient: nonzero coefficient of the unknown offset in the difference of two distinct-centered quadratic values.
- **qelplenek** — Center-pair contrast constant: difference of the squared centers in the expanded difference of the two center-shifted square functions.
- **relplenek** — Field-center equivalence class: group all catalogue square laws whose centers coincide at one specified slope.
- **alplenor** — Pair-placement hypothesis: one unordered pair of scalar positions is nominated as a correlated group and the other two positions are separate singleton groups.
- **belplenor** — Pair-placement hypothesis family: all six ways to choose an unordered pair among four named scalar reference positions.
- **celplenor** — Nominated pair placement: the declared grouping of the two quadratic readings as one unit, leaving the linear readings separate.
- **delplenor** — Linear-pair placement: the alternative grouping of the two linear readings together while the two quadratic readings are singleton units.
- **elplenor** — Mixed pair placement: a grouping whose two-member fault unit contains one linear and one quadratic scalar reading.
- **felplenor** — Layout-conditioned offset set: admitted offsets computed using one explicitly named pair-placement hypothesis and the stipulated group radius.
- **gelplenor** — Layout-existential offset projection: offsets admitted under at least one allowed pair placement, without committing to a particular placement.
- **helplenor** — Layout-universal offset projection: offsets admitted under every allowed pair placement, not necessarily generated by any of them.
- **ilplenor** — Offset-to-layout support relation: ordered pairs of offsets and pair-placement hypotheses for which the radius condition holds.
- **jelplenor** — Layout fiber of an offset: subset of pair placements supporting a particular offset for fixed observations.
- **kelplenor** — Offset fiber of a layout: subset of offsets supported by one specified grouping for fixed observations.
- **melplenor** — Layout fiber cardinality: number of pair-placement hypotheses admitting a particular offset, independent of the number of other offsets.
- **nelplenor** — Layout-disagreement offset set: candidates admitted in some but not all allowed pair placements.
- **pelplenor** — Layout-conditioned wrongful singleton: a unique offset selected under a declared partition that differs from the generating offset of the received data.
- **qelplenor** — Actual-layout retention comparison: score whether the generating offset belongs to the set computed using the partition that actually governed the injected corruption.
- **relplenor** — Nominal-layout misspecification comparison: compare a decoder assuming the nominated pair with the actual-layout decoder when the injection uses a different grouping.
- **alplenut** — Two-reading co-location witness: for two unsupported scalar predictions, the unique placement pairing their positions together makes both discrepancies cost one group.
- **belplenut** — Three-reading separation obstruction: three unsupported positions cannot all occupy one unit in any pair-and-two-singleton placement.
- **celplenut** — Layout-union scalar-radius equivalence: with four positions and all six pair placements, a candidate is admitted somewhere precisely when it has at most two unsupported acquired readings.
- **delplenut** — Layout-intersection scalar-radius equivalence: under all six placements, a candidate is admitted everywhere precisely when it has at most one unsupported acquired reading.
- **elplenut** — Pair-placement ambiguity due to a single double miss: exactly two unsupported scalar positions specify one feasible placement but need not specify any unique offset.
- **felplenut** — Alternative-pair fault injection: replace a complete group using a rival offset under a pair placement different from the nominated grouping.
- **gelplenut** — Partition-sensitive out-of-model error: a substitution counted as one unit by the generating partition but as two units by the declared partition.
- **helplenut** — Grouped-design tradeoff under unknown topology: compare cost savings obtained with a named placement against loss of unique recovery when additional plausible pair placements must be admitted.
