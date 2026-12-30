# Undamakna 065 — Exact paired mixed-width channel discrimination

Apesoft Canada, 29 December 2026 (Vancouver). Previous verified sweep 064, dictionary fingerprint f8ced742e8151df061f1a4494bffc95d1d3aaf754e51d5a22a90a6200211ee1d. Fixed engineering completion remains 90% (9/10), change zero percentage points. Independent blind meaning recovery remains untested. This sweep advances the mathematical active-capture design and known-code decoder; no claim of independent comprehension or universal decipherability.

## Result

There is a certified three-capture separating schedule in the inherited eight-pattern codebook under the positive, integer-sampled, independent-per-pulse-width model, even allowing unrestricted nonnegative insertion locations and separate continuous affine clock perturbations in each capture. Before this sweep, four captures recovered all 128 simulated cases but did not establish mathematical separation. Now every unordered pair has an empty common-observation cost frontier at the unique minimum-size mask [1,2,3] (settings 3@7/20, 4@7/20, 5@7/20). Adding the fourth setting is unnecessary for that conditional separation guarantee. None of the six two-setting masks separates all 28 pairs. The best two-setting masks separate just 12 pairs; the reference [2,3] leaves 16 unresolved pairs. This is an exact, finite-model statement, not a claim about arbitrary codebooks, noise, unknown alphabets, or real receiver hardware.

Arithmetic prerequisites retained: zero, exact rational division, fractional values, Euclidean remainder, undefined result, signed arithmetic and comparisons already defined in earlier sweeps (forms nul, div, fra, rem, vekra, sek among others). No changes to their definitions. This sweep moves deeper into discrete optimization, signal measurement and exact logical inference.

## Model and finite reduction

For candidate source pattern X with nominal integer coordinates x, setting (a,p), and bounded real calibration errors u∈[-1,1], v∈[-50,50], inherited sweep 063 rounds each onset to floor((1000ax+25(20000+50p)+12500+xu+25v)/25000). Exact rational feasibility and independent arrangement oracle enumerate every attainable rounded onset signature (including tie boundaries). The inherited eight source patterns are as specified in the 063 calibration module; each includes nominal bounding coordinates 0 and 3000 as pattern points, which are not protected from the stated edit model. Four active settings in indexed order are 2@15/20, 3@7/20, 4@7/20, 5@7/20.

Each emitted integer onset is unique within a capture; it has independently chosen positive width S={2,3,4} in samples, with support [t,t+w). Observed support is its union, no signed cancellation. Each alternative source has independently one allowed ideal deletion and one allowed nonideal insertion in total across selected captures, with at least two ideal matches per capture. A retained ideal onset can choose any width in S. The insertion location can be any nonnegative integer not already an ideal retained location; deleting and then reinserting the same ideal point is dominated by retaining it. The channel can be wider than the near-insertion generating channel used for fresh simulations.

For two candidate ideal lists A and B, let M=max S and E be the union of all nonnegative integer positions within M of any ideal onset in either list. Every nondominated shared-observation edit vector has a witness with all inserted onsets in E. Proof: a nonideal insertion t outside E is too distant to touch or overlap any retained ideal pulse on either side. With at most one insertion per source per capture, its own component consists solely of that pulse. Equality of the two support unions requires the rival to explain the same isolated component; no rival ideal lies within it, so a rival insertion is necessary and generates exactly that component. Removing both inserted pulses preserves equality of all remaining support, does not reduce retained ideals, and decreases both insertion costs. Therefore no nondominated cost requires such remote points. The argument relies on both sides having at most one inserted pulse; an extension to several connected inserted pulses is not yet certified here.

Scan the sparse tick union of t through t+M−1 for each t∈E; gaps can be skipped only with both residuals already zero. Paired state at a tick comprises the two remaining occupied-sample lengths r,s and four bits (D_A,E_A,D_B,E_B). For each source choose absent or one allowed onset width. At an ideal location absence spends deletion, and presence spends neither; at a nonideal location presence spends insertion. A new onset refreshes the residual as max(old,width). Both sources must agree in whether the refreshed residual is positive; consume one sample on both sides, taking max(0,residual−1). Retain only state-equivalent histories under the same tick, residuals and cost bits, backtrack linked onset certificates, and accept only terminal zero residuals. State bound M²×16 = 256 for M=4. At most (|S|+1)² = 16 paired onset-choice branches per state before pruning. Drop componentwise dominated four-cost vectors at the end; because later capture costs are nonnegative and separately bounded for each source, this does not destroy feasibility. It is important not to add the rival costs to one shared cap.

Independent clock: union local frontiers across every attainable rounded signature pair at one setting, then add coordinates across selected settings. Shared clock: fix one attainable whole-schedule signature vector per source before combining, then take the union over vector pairs. Never mix mutually incompatible shared vectors. The exact algorithm tests all 16 capture masks (including empty) for all 28 unordered pairs, twice (one model per calibration scope). All masks agree in separation counts between the two scopes for this particular codebook; that observation is not a generic theorem of scope equivalence.

## Exact audits and counterexamples

Independent brute-force small-window oracle: 20 ideal sets of size 2 or 3 from positions 3–7. For each width domain {2,3,4}, {2,4}, {3}, enumerate every allowable deletion, insertion at any nonnegative integer up to 15, and all width assignments. 60 source neighborhood maps, 32,740 emission assignments, 6,703 summed distinct support keys. All 630 unordered pair comparisons including self-pairs (210 per width domain) agreed exactly between brute-force Pareto frontiers and the sparse paired automaton. The finite oracle includes insertion locations beyond the eligible envelope; it does not alone prove the infinite-location claim (proof is above).

Across the oracle and actual codebook: 994 local calls, 364 distinct memoized real signature pairs, 30394 processed local ticks, 965975 state visits and 2896392 accepted paired transitions before state merging. 3127 support/width/cost/retained-match certificate checks, zero failures; 3116 rational calibration witness rechecks, zero failures. 064 regression: all seven inherited audit, replay, fresh, count examples, stress, scope, and explicit rival witness checks reproduced exactly.

Complete per-mask counts (both independent and shared clock scopes) in order mask 0–15:
- Mask 0; settings []: 0 separated, 28 unresolved.
- Mask 1; settings [0]: 0 separated, 28 unresolved.
- Mask 2; settings [1]: 0 separated, 28 unresolved.
- Mask 3; settings [0,1]: 1 separated, 27 unresolved.
- Mask 4; settings [2]: 0 separated, 28 unresolved.
- Mask 5; settings [0,2]: 7 separated, 21 unresolved.
- Mask 6; settings [1,2]: 12 separated, 16 unresolved.
- Mask 7; settings [0,1,2]: 15 separated, 13 unresolved.
- Mask 8; settings [3]: 0 separated, 28 unresolved.
- Mask 9; settings [0,3]: 7 separated, 21 unresolved.
- Mask 10; settings [1,3]: 12 separated, 16 unresolved.
- Mask 11; settings [0,1,3]: 15 separated, 13 unresolved.
- Mask 12; settings [2,3]: 12 separated, 16 unresolved.
- Mask 13; settings [0,2,3]: 15 separated, 13 unresolved.
- Mask 14; settings [1,2,3]: 28 separated, 0 unresolved.
- Mask 15; settings [0,1,2,3]: 28 separated, 0 unresolved.

Thus all 28 pairs separate with masks 14 and 15, and mask 14 is the unique minimum. All smaller masks have at least one constructive rival witness in the design logs. The logs keep the complete nondominated cost frontier for every codebook pair, scope and mask plus one explicit schedule witness whenever it is nonempty; other frontier costs were checked during computation and remain reproducible from source. This is 896 pair-and-mask judgments (28×16×2), not 896 separate observed physical messages.

Worked example: for candidate pair 0,1 at setting 0 and zero calibration perturbation, ideal lists [21,81,83,201,261] versus [21,81,85,201,261] differ. Widths [2,2,4,2,2] versus [2,4,2,2,2] produce the identical components [[21,2],[81,6],[201,2],[261,2]] with zero edits. Thus a measured connected interval does not necessarily establish the underlying event positions. At settings 2,3, explicit rival witnesses have local costs [0,1,0,1] and [1,0,1,0] respectively, totaling [1,1,1,1]. Their same complete observations are recoverable from each side's lawful pulses; adding setting 1 eliminates every possible common schedule under the stipulated caps, not just this example. Full raw observations, width lists and exact rational parameters are in the design logs.

## Fresh wave experiments (seed 65037)

Generate eight source patterns, sixteen trials per pattern, two modes. Each trial uses three optimal captures with independently chosen admissible affine calibration, varying positive support widths 2–4, at most one deletion and one near-survivor insertion in total across the schedule; independently varying gains 0.28–1, bounded additive sample noise ±0.04, optional endpoint taper, threshold 0.1. The receiver permits unrestricted insertion positions and uses the known-code mixed-width optimizer. Compare three-capture decoding with ablation of setting 1 from these very same recorded schedules.

- In-domain: 128 cases, 384 simulated traces, all detected support unions correct, 206 merged traces. Three captures: 128/128 uniquely correct, zero ambiguity/conflict/false unique. Reference two captures: 128/128 true, 122 unique, six ambiguous, no conflicts or false unique.
- Domain violation: inject exactly one width 1 or 5 pulse into each of 128 source schedules. 384 traces, 384 exact detection unions, 207 merged traces. Three captures: 33 correctly unique, 95 conflicts, zero false unique or ambiguity. Reference two captures: 80 truthful, 72 unique, eight ambiguous, 48 conflicts, zero false unique. Increased constraint can expose a violation, but compatibility of 33 contaminated records demonstrates that width compliance is not inferred from decoder acceptance.
- Adversarial test: all sixteen unresolved reference two-setting pairs selected. Render each side of one exact witness per pair in independent noisy positive support waveforms. Append setting 1 legally emitted with no additional edits. 32 source-side schedules, 96 waveform trace checks, zero discrepancies; all 32 retained both rival candidates when the third capture was removed; all 32 uniquely recovered the intended source when restored.

These 864 traces (768 randomly generated and 96 certificate-rendered) are discrete waveform simulations, not hardware, radio, optical sensors, unknown synchronization, or a blind meaning study. The exact separation result is conditional on the detector returning the true support, the given calibration scope and codebook, and on the bounded edit law. It does not apply to boundary-clipped captures, signed wave cancellation, arbitrary AWGN, width domains beyond S, multiple insertions, or unmodeled changes.

## Lexical ledger and compositional grammar

Prior 3,988 active; 64 new base words and zero retirements, hence 4,052 active (3,924 base and 128 lexicalized compounds). Unregistered sweep 049 candidates remain excluded. Checked unique forms and normalized glosses against all 3,988 inherited active words and within the additions. Model-specific definitions employ distinct predicates, state variables, operations, finite-design metrics and certificates; automated normalization cannot establish full semantic non-equivalence to all earlier vocabulary, and no new aliases or generated forms are counted.

- vraskvak — Selected-mask mixed-support overlap predicate: two nominated source patterns have a nonempty common-observation cost frontier under the independent-clock, per-pulse-width model.
- vraskmek — Selected-mask mixed-support separation predicate: the exact independent-clock paired frontier for the two nominated source patterns and selected capture mask is empty.
- vraskshun — Reference two-capture overlap predicate: the nominated source pair admits a common observation specifically at the inherited settings indexed 2 and 3.
- vraskkor — Reference ambiguity resolution predicate: the reference two-capture overlap holds but the selected capture mask has an empty independent-clock common-observation frontier.
- vraskfen — Zero-edit mixed-support overlap predicate: the selected capture mask admits a common observation whose four source-specific edit costs are all zero.
- vraskbir — Shared-clock-only exclusion predicate: a selected mixed-support frontier is nonempty with independent per-capture calibration but empty when each source must keep its own affine calibration fixed across captures.
- vraskgak — Multirow joint-edit frontier predicate: the selected capture mask has at least two distinct nondominated four-coordinate common-observation costs.
- vraskpaz — Fully saturated joint cost predicate: a nondominated common-observation cost for the selected mask has all four independent unit-budget coordinates equal to one.
- alvrasken — Paired residual-support state: ordered pair of integers giving each rival emission's remaining covered samples at the start of a scan tick.
- belvrasken — Sample-synchronous support equality constraint: require both emitted unions either to cover the current integer sample or to omit it.
- celvrasken — Residual span consumption: map a nonnegative residual coverage length to one less when positive, otherwise zero, after processing a sample.
- delvrasken — Independent residual refresh: for one source, take the maximum of the old remaining coverage and its newly chosen onset width before consuming a sample.
- elvrasken — Paired support mismatch transition: a candidate paired step whose refreshed residual lengths differ in being zero versus positive.
- felvrasken — Paired coverage parity indicator: Boolean equality of the two refreshed residual lengths' positivity indicators, irrespective of their exact values.
- gelvrasken — Four-bit edit-state packing: concatenate independent binary deletion and insertion flags for the first source and then for the second source.
- helvrasken — Paired automaton state index: encode residual coordinates r,s in radix maximum pulse width followed by four binary edit flags.
- ilvrasken — Deleted ideal tick transition: at an ideal onset location choose no new pulse and spend the source's deletion flag, regardless of existing coverage.
- jelvrasken — Retained ideal tick transition: at an ideal onset location choose one allowed positive width without spending a new edit flag.
- kelvrasken — Nonideal active tick transition: choose one allowed pulse width at a nonideal location while spending only that source's insertion flag.
- lelvrasken — Nonideal silent-onset choice: choose no new onset at a nonideal tick, without requiring the measured sample itself to be silent.
- melvrasken — Residual-equal successor quotient: merge two partial paired emission histories when both residuals and all four accumulated edit flags coincide at the same scan position.
- nelvrasken — Paired successor validity filter: reject a paired transition if either source exceeds its edit cap or cannot retain the required number of ideal onsets.
- olvrasken — Linked onset-history certificate: append each selected source onset and duration to a predecessor chain while merging equivalent automaton states.
- pelvrasken — Terminal zero-residual pair: final state in which neither alternative emits occupied samples beyond the scanned interval.
- qelvrasken — Paired ideal anchor union: sorted set containing every ideal onset of either nominated candidate for a single capture.
- relvrasken — Joint insertion locality envelope: nonnegative integer indices within one maximum allowable width of any member of the paired ideal anchor union.
- selvrasken — Both-rival remote insertion component: a common support component isolated from all retained ideal onsets on both sides, requiring the sole inserted pulse of each source.
- telvrasken — Remote common-component cancellation: erase a both-rival remote insertion component from both emissions without changing their retained ideal points or the equality of remaining supports.
- ulvrasken — Remote insertion dominance certificate: common observation with a remote component has an alternative with both insertion coordinates reduced by one and unchanged deletion coordinates.
- velvrasken — Finite envelope completeness claim: every nondominated common-observation edit cost has a witness whose inserted onsets lie inside the joint insertion locality envelope.
- welvrasken — Residual flush extension: augment each eligible onset tick with its next maximum-width-minus-one sample ticks so all possible occupancy is examined.
- xelvrasken — Gap skipping validity condition: an unvisited interval between selected scan ticks can be skipped only after both residual-support coordinates reach zero.
- yelvrasken — Sparse paired scan tick union: union of occupancy flush extensions of all indices in the joint insertion locality envelope.
- zelvrasken — Unrestricted-to-finite Pareto reduction: use remote-component cancellation to reduce the infinite nonnegative insertion-location domain to finite ticks without losing a nondominated joint edit vector.
- bralvrask — Source-side budget rectangle: independent deletion and insertion bounds for one side of a two-source observation intersection, differing in principle from the rival's bounds.
- dralvrask — Rival budget product: Cartesian product of two source-side budget rectangles, preserving their four coordinates rather than pooling them across sources.
- fralvrask — Full-window paired oracle: enumerate all absent or width-assigned emitted pulses for both candidates, including remote insertion sites inside a specified larger test window, and intersect support keys.
- gralvrask — Paired oracle cost-key canonicalization: lexically sort each nondominated joint frontier's four-coordinate encodings for exact comparison with an independent solver.
- kralvrask — Window-independent lower-frontier comparison: check whether widening the independent brute-force insertion window beyond the locality envelope introduces any new nondominated costs.
- tralvrask — Paired state-visit count: total number of retained joint residual-and-edit states processed across scan ticks, counting revisits at different ticks separately.
- bralvrasen — Matching transition count: number of tested pairs of onset choices that satisfy sample-synchronous occupancy equality and both edit allowances before state merging.
- dralvrasen — Paired transition branching bound: product of the two sources' at-most-one absent-onset choice and allowed positive-width choices before budget and occupancy filtering.
- fralvrasen — Packed-state cardinality bound: maximum width squared times sixteen possible four-bit edit flag assignments for the paired residual automaton.
- gralvrasen — Signature-pair memoization: reuse a computed mixed-width local frontier for identical ordered rounded ideal-onset lists regardless of which calibration witness generated them.
- kralvrasen — Calibration-labeled local witness: a common support certificate annotated with separately attainable affine calibration parameters for its two ideal onset sequences.
- tralvrasen — Recomputed rounded witness check: generate both local ideal onset lists again from their recorded rational parameter witnesses and specified capture setting.
- bralvrakor — Independent-clock pair frontier union: combine all local frontier possibilities from every attainable rounded signature pair at one capture, then remove dominated costs.
- dralvrakor — Shared-clock signature-vector pairing: select one attainable full-schedule rounded signature vector for each candidate before computing local overlap frontiers across settings.
- fralvrakor — Calibration-scope-safe dominance: discard inferior cost rows only within a fixed calibration correlation scope, never mixing incompatible shared vectors across settings.
- gralvrakor — Independent-clock schedule product frontier: multiply local signature choices by capture and accumulate four-coordinate costs within each source's budget across the schedule.
- kralvrakor — Shared-clock outer frontier union: after forming valid per-vector-pair whole-schedule frontiers, union their cost rows and retain nondominated vectors.
- tralvrakor — Empty-mask ambiguity baseline: for two rival sources with zero observations the common-observation cost vector is the all-zero tuple.
- bralvrarum — Full-pair separation count: number of unordered distinct codebook source pairs whose common-observation frontier is empty for the specified capture subset.
- dralvrarum — Pair-separation coverage ceiling: total number of unordered distinct pairs among the nominated finite source codebook, equal to n(n−1)/2.
- fralvrarum — Mask-size discrimination maximum: greatest full-pair separation count over all tested capture subsets containing exactly a given number of settings.
- gralvrarum — Minimum full-coverage capture size: least cardinality of a capture subset whose separation count equals the entire pair coverage ceiling.
- kralvrarum — Unique minimum separating subset: exactly one subset of the minimum full-coverage capture size achieves full-pair separation.
- tralvrarum — Essential setting within unique optimum: a capture setting present in the sole minimum full-coverage subset whose removal leaves at least one pair unresolved.
- bralvrarat — Superset separation monotonicity: if a selected capture subset excludes every common observation for a source pair, adding more capture constraints cannot reintroduce one under unchanged aggregate budgets.
- dralvrarat — Design-wide unresolved pair set: all distinct source pairs that admit a common observation after applying every available capture setting.
- fralvrarat — Optimal-subset exclusion certificate: exact empty mixed-support paired frontiers for every unordered codebook pair at a selected minimum-size capture mask.
- gralvrarat — Minimality counter-witness collection: at least one explicit rival common-observation certificate per smaller capture mask, establishing that none gives full separation.
- kralvrarat — Adversarial third-capture extension: append a legally emitted observation at the additional separating setting to each side's preexisting common two-capture witness, preserving the side's aggregate edit budget.
- tralvrarat — Paired witness ablation recovery contrast: render a certified rival intersection on both source sides, then compare candidate sets before and after the additional separating observation.

Grammar: new eight-atom typed predicate family over a named source pair and capture mask. Prefix varkor AND, varkal OR, krevneg NOT use the inherited strong Kleene truth tables (false 0, true 1, unknown 2); selected-mask predicates use the explicitly specified independent or shared clock scope. Each left-growing binary depth multiplies previous forms by 16 (two connectives × eight right atoms), with 8, 128, 2,048 and 32,768 forms at depths 0–3, plus eight unary forms. 34,960 unique syntax strings, all serialized and parsed exactly, tested across 14 fixture contexts for 489,440 evaluations, zero mismatches against the independent local truth-table oracle. Only 45 distinct truth profiles on those finite fixtures; this is not 34,960 distinct meanings. Eight malformed forms rejected. A shared-clock-only exclusion predicate is false for all fully observed sampled contexts because the design's separation outcomes agree; that is not a general semantic equivalence. Missing context is unknown, not false.

Worked expression: varkor vraskmek vraskkor means “the selected capture mask separates these rivals AND resolves an ambiguity of the designated reference two-capture set.” For pair 0,1 and mask 14 it is true. varkor vraskvak vraskpaz means “the selected mask permits overlap AND admits a fully saturated nondominated joint edit cost”; false at mask 14, true at mask 12 for pair 0,1, as the actual [1,1,1,1] vector demonstrates. No word-count credit for these expressions.

Known-code wave serialization: all 3,988 earlier codes preserved exactly, 64 new codes registered using a new branch. 4,052 total unique prefix-free codes. Every active word and 64 selected grammar statements (296 tokens within statements) shuffled/encoded and sent in synthetic acoustic and optical channels; 35,288 digits each, zero digit errors in either channel, 4,052/4,052 exact words, 64/64 exact statements per medium. This uses known dictionary, framed symbols, and synthetic bounded noise. Speech/script and mathematical teaching primer remain inherited; no independent interpretation or physical recording test performed.

## Continuing research

Fixed 9/10 milestone completion (90%, +0). Tenth milestone independent recovery remains open: two previously unexposed investigators, receive only wave recording under frozen protocol and independently interpret 80% of fifty held-out messages each, with predeclared chance baseline. Neither test conducted; no sealed assets shared. All new outcomes are known-code simulations and mathematical audits. Lore retained: Lirun and Mavi are unrelated fictional civilizations each discovering Undamakna and achieving planetary unity, then ironically conflicting over their shared desire to protect Earth. Universal convergence and optimality remain hypotheses or fictional premises; no Nobel recognition assumed.

Next experiment: extend finite envelope proof to two insertions per source (connected chains can reach farther than one maximum-width radius), derive generalized residual automaton with integer cost counters, then test whether optimal three-setting design survives a stronger edit budget. Seek explicit all-setting collisions and report exact new failure cases; no shifting milestone criteria. Physical channel tests and independent blind investigation remain separate.

Reproduction: reconstruct exact artifact files and dependency files listed in the export manifest plus dictionary 064, then run node Undamakna-065-Run.js. Test source was actually executed in standalone JavaScript in this session; Node wrapper is provided for future reproduction but local shell environment could not be launched. The prior archived results were checked byte fingerprints before using them. All public-ready artifacts are language-only; full initial historical export still requires review before publication.