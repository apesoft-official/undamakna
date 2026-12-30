# Sweep 064 additions

[Dictionary index](../README.md) · [Source record](../research/Undamakna-064.md)

| Headword | Definition | Record |
|---|---|---|
| alshreven | Variable-width forward support interval: the half-open integer sample interval from an emitted onset through its independently chosen positive duration. | 064 |
| belshreven | Mixed-width support union: set of occupied samples obtained by the union of intervals whose widths may differ among their onsets. | 064 |
| bralshrat | Per-pulse width independent-clock model: each capture may use its own admissible affine calibration and each emitted pulse its own admissible duration. | 064 |
| bralshren | Mixed-width insertion optimum: minimum accumulated nonideal-onset charge among successful frontier paths retaining all legal ideal anchors. | 064 |
| bralshrev | Equivalent frontier-state merger: for the same scan position and covered frontier, retain the smallest accumulated nonideal-onset cost. | 064 |
| bralshrok | Count-valued frontier propagation: associate each reachable frontier with the set of onset counts rather than the minimum insertion charge. | 064 |
| bralshrum | Maximal-fit substitution audit: for each enumerated mixed-width reconstruction replace all durations pointwise by their maximal fitting widths and verify identical support. | 064 |
| celshreven | Residual component reach: number of samples between a proposed onset and the exclusive right boundary of its containing component. | 064 |
| delshreven | Pointwise fitting width domain: subset of allowed widths no larger than the residual component reach at a specific onset. | 064 |
| dralshrat | Per-pulse width shared-clock model: one admissible affine calibration applies to all captures but each emitted pulse can choose its independent duration. | 064 |
| dralshren | Domain-based simultaneous edit optimum: feasible mixed-width path whose deletion and insertion coordinates are each no greater than those of every competing reconstruction. | 064 |
| dralshrev | Frontier predecessor certificate: stored transition decisions sufficient to backtrack from a complete frontier state to its achieving onset set. | 064 |
| dralshrok | Count extension shift: including one new onset maps every previously reachable integer cardinality to that integer plus one. | 064 |
| dralshrum | Width assignment to onset-preimage quotient: group distinct absent-or-duration assignments by the identical sorted set of present onset locations inside a support class. | 064 |
| elshreven | Maximal-fitting width selection: largest element of the pointwise fitting width domain, undefined when that subset is empty. | 064 |
| felshreven | Noncontiguous width-domain truncation: retain permissible widths at or below a specified residual reach without filling absent intermediate widths. | 064 |
| fralshrat | Out-of-domain width contamination control: generate a designated pulse duration not belonging to the decoder's otherwise correct allowed width set. | 064 |
| fralshren | Frontier minimum-stage cost invariant: after processing a prefix, each stored frontier cost equals the least charge of any admissible partial path ending at that frontier. | 064 |
| fralshrev | Ideal-onset zero transition charge: increment insertion cost by zero when the scanned included point belongs to the candidate ideal sequence. | 064 |
| fralshrok | Onset-count frontier merge: take set union of feasible cardinalities when alternative partial paths reach the same covered frontier. | 064 |
| fralshrum | Mixed-support exhaustive oracle: enumerate each sample onset as absent or assigned one member of the finite width domain and group by resulting support. | 064 |
| gelshreven | Variable-width legal-onset interval: all sample indices from a component start through its exclusive end minus the minimum allowed width, inclusive. | 064 |
| gralshrat | Width-domain contamination masking: support overlap or alternative valid edits leave the generating candidate admissible despite an actual out-of-domain emitted pulse. | 064 |
| gralshren | Component width-domain additive optimum: independently solve disjoint maximal supports using their common allowed width set and sum the optimal edit charges. | 064 |
| gralshrev | Nonideal-onset unit transition charge: increment insertion cost by one when the scanned included point is absent from the candidate ideal sequence. | 064 |
| gralshrok | Component count-set convolution: sum every possible cardinality from one disconnected component with every possible cardinality from another. | 064 |
| gralshrum | Exact domain cardinality search size: for n possible onset positions and k allowed widths, the enumeration contains exactly (k+1) to the power n assignments. | 064 |
| helshreven | Mixed-width terminal onset range: set of component-contained onset positions from which an allowed duration ends exactly at that component's exclusive boundary. | 064 |
| ilshreven | Terminal width determination: for an onset that alone reaches a component's right boundary exactly, its required width equals the residual reach. | 064 |
| jelshreven | Maximal-fit interval enlargement: replace any fitting onset duration by the greatest fitting allowed duration while keeping the onset unchanged. | 064 |
| kelshreven | Union sandwich invariance: if every enlarged interval contains its original and remains inside the original support union, their aggregate union is exactly unchanged. | 064 |
| kralshrat | Mixed-width rival support certificate: two distinct candidate codewords with explicit legal per-pulse-width and edit witnesses reproduce the same complete observed component schedule. | 064 |
| kralshren | Finite onset-window compatibility: constrain emitted onsets to the declared finite integer test interval in addition to support and width requirements. | 064 |
| kralshrev | Completed frontier acceptance: require the terminal covered frontier to equal the component's exclusive end after all scan positions are processed. | 064 |
| kralshrok | Sparse-domain singleton-count separation: an observed length absent from the width domain can still be explainable by exactly one cardinality greater than one. | 064 |
| kralshrum | Singleton-domain optimizer specialization: restricting the mixed-width algorithm to one permissible width yields the corresponding fixed-width support problem. | 064 |
| lelshreven | Maximal-fit feasibility reduction: existence of a mixed-width reconstruction with a fixed onset set is equivalent to its maximal-fitting reconstruction reproducing the support. | 064 |
| melshreven | Width-witness compression: retain only the onset set and reconstruct a valid width witness deterministically using maximal-fitting selection. | 064 |
| nelshreven | Latent width assignment equivalence class: all width assignments for a single fixed onset set producing identical support components. | 064 |
| olshreven | Mixed-width mandatory start: first sample of a component is a compulsory onset regardless of the permissible width choices. | 064 |
| pelshreven | Width-domain minimum span: the least possible observed length of a nonempty positive-support component when each pulse may have its own allowed width. | 064 |
| qelshreven | Width-domain single-pulse span test: a component is explainable by one pulse exactly when its length itself belongs to the allowed width domain. | 064 |
| relshreven | Mixed-width mandatory-anchor mask: Boolean array over legal onset positions marking the component start and every retained ideal position as required. | 064 |
| selshreven | Exclusive covered frontier: first sample immediately to the right of the continuously covered component prefix after a partial onset reconstruction. | 064 |
| shrevbir | Unique correct mixed-width explanation predicate: exactly one candidate survives the designated independent per-pulse-width decoder and it is the generating codeword. | 064 |
| shrevfen | Within-capture width relaxation recovery predicate: a designated generating candidate excluded by per-capture constant-width decoding is retained by independent per-pulse width decoding. | 064 |
| shrevgak | Mixed-domain support infeasibility predicate: no nonempty allowed width can fit at the first sample of at least one observed component or its topology is invalid. | 064 |
| shrevkor | Nonunique attainable pulse-count predicate: the set of possible onset cardinalities for one support observation and allowed width domain contains more than one integer. | 064 |
| shrevmek | Positive mixed-support insertion optimum predicate: the minimum number of nonideal onsets in a variable-width reconstruction is strictly positive. | 064 |
| shrevpaz | Essential local width heterogeneity predicate: a candidate is feasible within variable-width local edit budgets but is infeasible under every individual fixed allowed width. | 064 |
| shrevshun | Heterogeneous maximal-fit witness predicate: the selected reconstructed onset sequence uses at least two distinct maximal-fitting support widths. | 064 |
| shrevvak | Mixed-support edit feasibility predicate: a declared ideal onset set and observed maximal components admit an independent per-pulse width assignment within the local edit and match budgets. | 064 |
| telshreven | Frontier state initialization: before scanning a component, the covered frontier equals its start and added-onset cost is zero. | 064 |
| tralshrat | Mixed-width capture-ablation contrast: compare recovery using a prescribed subset of captures with recovery using the complete tested capture schedule under independent per-pulse durations. | 064 |
| tralshren | Window-limited maximal-fit verification: compare the frontier optimizer with all feasible onset subsets restricted to an independently enumerated finite onset window. | 064 |
| tralshrev | Mixed-width deletion optimum: number of ideal onsets outside all legal mixed-domain onset intervals, when the retained-anchor completion is possible. | 064 |
| tralshrok | Count ambiguity without code ambiguity: multiple emitted onset cardinalities remain physically compatible while the known-code interpretation has a unique source. | 064 |
| tralshrum | Nonuniform width evidence necessity witness: one observed support and candidate pair meets edit constraints only with mixed pulse durations, not any constant duration allowed. | 064 |
| ulshreven | Mandatory-point scan restriction: a legal onset marked required cannot be skipped by a mixed-width reconstruction transition. | 064 |
| velshreven | Covered-point skip transition: omit an optional scan position only when the existing frontier lies strictly to its right. | 064 |
| welshreven | Adjacent frontier extension: add an onset at the first not-yet-covered sample when its fitting support is nonempty, without leaving an internal gap. | 064 |
| xelshreven | Frontier overshoot prohibition: disallow any pulse support extending beyond the specified component end even when it would otherwise maximize coverage. | 064 |
| yelshreven | Max-frontier update: after adding a fitting pulse, set the covered frontier to the larger of its old value and the new interval's exclusive end. | 064 |
| zelshreven | Mixed-width frontier dead end: a scan state for which neither permitted skipping nor a fitting gap-free insertion is possible. | 064 |
