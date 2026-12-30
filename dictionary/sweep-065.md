# Sweep 065 additions

[Dictionary index](../README.md) · [Source record](../research/Undamakna-065.md)

| Headword | Definition | Record |
|---|---|---|
| alvrasken | Paired residual-support state: ordered pair of integers giving each rival emission's remaining covered samples at the start of a scan tick. | 065 |
| belvrasken | Sample-synchronous support equality constraint: require both emitted unions either to cover the current integer sample or to omit it. | 065 |
| bralvrakor | Independent-clock pair frontier union: combine all local frontier possibilities from every attainable rounded signature pair at one capture, then remove dominated costs. | 065 |
| bralvrarat | Superset separation monotonicity: if a selected capture subset excludes every common observation for a source pair, adding more capture constraints cannot reintroduce one under unchanged aggregate budgets. | 065 |
| bralvrarum | Full-pair separation count: number of unordered distinct codebook source pairs whose common-observation frontier is empty for the specified capture subset. | 065 |
| bralvrasen | Matching transition count: number of tested pairs of onset choices that satisfy sample-synchronous occupancy equality and both edit allowances before state merging. | 065 |
| bralvrask | Source-side budget rectangle: independent deletion and insertion bounds for one side of a two-source observation intersection, differing in principle from the rival's bounds. | 065 |
| celvrasken | Residual span consumption: map a nonnegative residual coverage length to one less when positive, otherwise zero, after processing a sample. | 065 |
| delvrasken | Independent residual refresh: for one source, take the maximum of the old remaining coverage and its newly chosen onset width before consuming a sample. | 065 |
| dralvrakor | Shared-clock signature-vector pairing: select one attainable full-schedule rounded signature vector for each candidate before computing local overlap frontiers across settings. | 065 |
| dralvrarat | Design-wide unresolved pair set: all distinct source pairs that admit a common observation after applying every available capture setting. | 065 |
| dralvrarum | Pair-separation coverage ceiling: total number of unordered distinct pairs among the nominated finite source codebook, equal to n(n−1)/2. | 065 |
| dralvrasen | Paired transition branching bound: product of the two sources' at-most-one absent-onset choice and allowed positive-width choices before budget and occupancy filtering. | 065 |
| dralvrask | Rival budget product: Cartesian product of two source-side budget rectangles, preserving their four coordinates rather than pooling them across sources. | 065 |
| elvrasken | Paired support mismatch transition: a candidate paired step whose refreshed residual lengths differ in being zero versus positive. | 065 |
| felvrasken | Paired coverage parity indicator: Boolean equality of the two refreshed residual lengths' positivity indicators, irrespective of their exact values. | 065 |
| fralvrakor | Calibration-scope-safe dominance: discard inferior cost rows only within a fixed calibration correlation scope, never mixing incompatible shared vectors across settings. | 065 |
| fralvrarat | Optimal-subset exclusion certificate: exact empty mixed-support paired frontiers for every unordered codebook pair at a selected minimum-size capture mask. | 065 |
| fralvrarum | Mask-size discrimination maximum: greatest full-pair separation count over all tested capture subsets containing exactly a given number of settings. | 065 |
| fralvrasen | Packed-state cardinality bound: maximum width squared times sixteen possible four-bit edit flag assignments for the paired residual automaton. | 065 |
| fralvrask | Full-window paired oracle: enumerate all absent or width-assigned emitted pulses for both candidates, including remote insertion sites inside a specified larger test window, and intersect support keys. | 065 |
| gelvrasken | Four-bit edit-state packing: concatenate independent binary deletion and insertion flags for the first source and then for the second source. | 065 |
| gralvrakor | Independent-clock schedule product frontier: multiply local signature choices by capture and accumulate four-coordinate costs within each source's budget across the schedule. | 065 |
| gralvrarat | Minimality counter-witness collection: at least one explicit rival common-observation certificate per smaller capture mask, establishing that none gives full separation. | 065 |
| gralvrarum | Minimum full-coverage capture size: least cardinality of a capture subset whose separation count equals the entire pair coverage ceiling. | 065 |
| gralvrasen | Signature-pair memoization: reuse a computed mixed-width local frontier for identical ordered rounded ideal-onset lists regardless of which calibration witness generated them. | 065 |
| gralvrask | Paired oracle cost-key canonicalization: lexically sort each nondominated joint frontier's four-coordinate encodings for exact comparison with an independent solver. | 065 |
| helvrasken | Paired automaton state index: encode residual coordinates r,s in radix maximum pulse width followed by four binary edit flags. | 065 |
| ilvrasken | Deleted ideal tick transition: at an ideal onset location choose no new pulse and spend the source's deletion flag, regardless of existing coverage. | 065 |
| jelvrasken | Retained ideal tick transition: at an ideal onset location choose one allowed positive width without spending a new edit flag. | 065 |
| kelvrasken | Nonideal active tick transition: choose one allowed pulse width at a nonideal location while spending only that source's insertion flag. | 065 |
| kralvrakor | Shared-clock outer frontier union: after forming valid per-vector-pair whole-schedule frontiers, union their cost rows and retain nondominated vectors. | 065 |
| kralvrarat | Adversarial third-capture extension: append a legally emitted observation at the additional separating setting to each side's preexisting common two-capture witness, preserving the side's aggregate edit budget. | 065 |
| kralvrarum | Unique minimum separating subset: exactly one subset of the minimum full-coverage capture size achieves full-pair separation. | 065 |
| kralvrasen | Calibration-labeled local witness: a common support certificate annotated with separately attainable affine calibration parameters for its two ideal onset sequences. | 065 |
| kralvrask | Window-independent lower-frontier comparison: check whether widening the independent brute-force insertion window beyond the locality envelope introduces any new nondominated costs. | 065 |
| lelvrasken | Nonideal silent-onset choice: choose no new onset at a nonideal tick, without requiring the measured sample itself to be silent. | 065 |
| melvrasken | Residual-equal successor quotient: merge two partial paired emission histories when both residuals and all four accumulated edit flags coincide at the same scan position. | 065 |
| nelvrasken | Paired successor validity filter: reject a paired transition if either source exceeds its edit cap or cannot retain the required number of ideal onsets. | 065 |
| olvrasken | Linked onset-history certificate: append each selected source onset and duration to a predecessor chain while merging equivalent automaton states. | 065 |
| pelvrasken | Terminal zero-residual pair: final state in which neither alternative emits occupied samples beyond the scanned interval. | 065 |
| qelvrasken | Paired ideal anchor union: sorted set containing every ideal onset of either nominated candidate for a single capture. | 065 |
| relvrasken | Joint insertion locality envelope: nonnegative integer indices within one maximum allowable width of any member of the paired ideal anchor union. | 065 |
| selvrasken | Both-rival remote insertion component: a common support component isolated from all retained ideal onsets on both sides, requiring the sole inserted pulse of each source. | 065 |
| telvrasken | Remote common-component cancellation: erase a both-rival remote insertion component from both emissions without changing their retained ideal points or the equality of remaining supports. | 065 |
| tralvrakor | Empty-mask ambiguity baseline: for two rival sources with zero observations the common-observation cost vector is the all-zero tuple. | 065 |
| tralvrarat | Paired witness ablation recovery contrast: render a certified rival intersection on both source sides, then compare candidate sets before and after the additional separating observation. | 065 |
| tralvrarum | Essential setting within unique optimum: a capture setting present in the sole minimum full-coverage subset whose removal leaves at least one pair unresolved. | 065 |
| tralvrasen | Recomputed rounded witness check: generate both local ideal onset lists again from their recorded rational parameter witnesses and specified capture setting. | 065 |
| tralvrask | Paired state-visit count: total number of retained joint residual-and-edit states processed across scan ticks, counting revisits at different ticks separately. | 065 |
| ulvrasken | Remote insertion dominance certificate: common observation with a remote component has an alternative with both insertion coordinates reduced by one and unchanged deletion coordinates. | 065 |
| velvrasken | Finite envelope completeness claim: every nondominated common-observation edit cost has a witness whose inserted onsets lie inside the joint insertion locality envelope. | 065 |
| vraskbir | Shared-clock-only exclusion predicate: a selected mixed-support frontier is nonempty with independent per-capture calibration but empty when each source must keep its own affine calibration fixed across captures. | 065 |
| vraskfen | Zero-edit mixed-support overlap predicate: the selected capture mask admits a common observation whose four source-specific edit costs are all zero. | 065 |
| vraskgak | Multirow joint-edit frontier predicate: the selected capture mask has at least two distinct nondominated four-coordinate common-observation costs. | 065 |
| vraskkor | Reference ambiguity resolution predicate: the reference two-capture overlap holds but the selected capture mask has an empty independent-clock common-observation frontier. | 065 |
| vraskmek | Selected-mask mixed-support separation predicate: the exact independent-clock paired frontier for the two nominated source patterns and selected capture mask is empty. | 065 |
| vraskpaz | Fully saturated joint cost predicate: a nondominated common-observation cost for the selected mask has all four independent unit-budget coordinates equal to one. | 065 |
| vraskshun | Reference two-capture overlap predicate: the nominated source pair admits a common observation specifically at the inherited settings indexed 2 and 3. | 065 |
| vraskvak | Selected-mask mixed-support overlap predicate: two nominated source patterns have a nonempty common-observation cost frontier under the independent-clock, per-pulse-width model. | 065 |
| welvrasken | Residual flush extension: augment each eligible onset tick with its next maximum-width-minus-one sample ticks so all possible occupancy is examined. | 065 |
| xelvrasken | Gap skipping validity condition: an unvisited interval between selected scan ticks can be skipped only after both residual-support coordinates reach zero. | 065 |
| yelvrasken | Sparse paired scan tick union: union of occupancy flush extensions of all indices in the joint insertion locality envelope. | 065 |
| zelvrasken | Unrestricted-to-finite Pareto reduction: use remote-component cancellation to reduce the infinite nonnegative insertion-location domain to finite ticks without losing a nondominated joint edit vector. | 065 |
