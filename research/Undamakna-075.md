# Undamakna 075 — Necessary conclusions, possible witnesses and selective risk

30 December 2026 · Apesoft Canada · computational research · successor to verified 074.

## Lexical ledger and continuity

4,628 inherited active words + 64 new defined base words − zero retired = 4,692 active (4,564 base and 128 lexicalized compounds). 111 independently written draft timing proposals remain unregistered. New entries use the current candidate-scoped contract, not synonyms for generic uncertainty or rank concepts. Normalized forms and exact normalized glosses checked against all inherited definitions and drafts, zero collisions; exact textual normalization is not a proof of semantic uniqueness across all possible contexts. Arithmetic division, zero, fractions, remainders, signed arithmetic, comparisons and undefined cases unchanged. Generated phrases are not counted as words.

## Conditional contract

For four residues x in 0..6, retain the 074 six-coordinate code c=(x0,x1,x2,x3,sum(x) mod 7,sum((j+1)xj) mod 7). Each acquired slot j has support S_j; null marks an absent slot. F_r consists of every payload whose codeword misses at most r acquired supports. For r in {0,1,2}, F_0 subset F_1 subset F_2. A coordinate assertion is justified relative to F_r only when F_r is nonempty and its coordinate projection contains exactly one residue. If the true codeword misses no more than r supports, it is in F_r by definition and every such assertion is correct. This is a conditional theorem, not evidence that the physical observation obeys the radius. Increasing r cannot introduce a new forced value if the smaller family is nonempty. Empty families yield withheld claims. A separate preference rule may suggest one member; do not equate this with a logically forced source.

## Fresh signal demonstration

Known index and slot framing, seven disjoint residue bins, six intensity samples per bin. Each pulsed bin has gain uniform in [.55,.95), samples have independent uniform additive noise in [-.08,.08), threshold mean > .3. Nonpulsed bins have zero base gain. Each acquired position has two captures. A persistent decoy (chance .18 on calibration, .38 on holdout) occupies the same additional bin in both; each capture also independently adds a transient decoy with chance .25, which can happen to coincide. Intersection gives acquired S_j. These simulations are intentionally easy threshold extraction, not a validation of unframed physical sensing. Every loss intervention changes the residue bin in both captures. Actual original-support misses can differ from intended substitutions when decoys retain the source residue.

Fixed seed 75031; 120 labelled calibration batches (48 clean, 48 aligned single substitution, 24 reversed single substitution); then 240 held-out batches, 30 each: clean, aligned, reversed, two substitutions, three substitutions, two support-loss interventions without source-label change, two declared erasures plus one substitution, and coherent replacement by another valid codeword (no erasures). All other regimes have one declared erasure. The coherent alternative changes the first payload residue and recomputes both checks, so three coordinates change before decoy effects. No calibration updates after held-out generation. In total 360 new batches, 1,800 acquired positions, 360 absent, 3,600 newly simulated captures, 0 threshold or intersection errors. Compact raw logs retain each rendered bitmask, extracted mask and all seven measured mean intensities; deterministic source regenerates the original sample arrays. Another 160 previous 074 support batches were replayed; no newly acquired captures credited for replay.

## Inference and selective decision results

Full enumeration of 2,401 codewords independently checked against incremental prefix-residue recursion on all 520 batches (1,248,520 full candidate trials). Zero oracle mismatches. Checked 1,040 nested-radius inclusions and 6,240 conditional projection comparisons, zero failures. Original truth retention exactly matched the actual-miss contract in all radius checks. No wrong forced coordinate in any in-contract family.

Calibrate nine fixed policies (full singleton at radii 0,1,2; unique weighted rank within radius one with penalty 1 at the tagged position and 2 elsewhere; rank gated by at most 0, 1, or 2 multi-bin positions; rank gated by zero misses; rank gated by zero misses and at most one multi-bin position). The observed tag is supplied, not inferred. Select greatest calibration decision count among policies with at least 10 decisions and at most 5% empirical decision error; ties fixed by policy list order. If no eligible policy, always abstain. This 5% criterion is a training filter, not a bound on future error. The sole eligible policy was full radius-one singleton (23/120 decided, 0/23 wrong). Rank decided 90/120, 22 wrong. Full radius two decided none, so its selective error was undefined, not zero.

On the untouched 240 holdout batches, the frozen rule decided only 18 (7.5% coverage): 7 correct clean, 11 incorrect coherent replacements, 222 withheld. Empirical selective error 11/18 (61.1%); all 11 wrong outside the radius contract. In coherent replacement alone 11 of 30 decisions emitted, all wrong. This falsifies transferring the empirical training ceiling to distribution-shifted waves. Radius one: 124/240 in contract, all 124 retained, 143 forced coordinates overall, 55 wrong outside contract, zero wrong inside. Radius two: 198/240 in contract and retained; six forced coordinates, three wrong all in one coherent out-of-contract batch. In 074 replay radius one retained 143/160 and returned 9 unique answers (two wrong), while radius two retained all 160 but never uniquely decoded a payload or coordinate. No false uniqueness observed in contract; zero coverage is not success at decoding.

Hard counterexample in coherent batch 26: original (4,0,2,4) codeword (4,0,2,4,3,5); acquired masks (4,1,4,16,2,8) denote exact observed codeword (2,0,2,4,1,3). It is valid, differs in three coordinates, and is the sole F_2 candidate. A receiver without a valid corruption bound cannot tell that this alternative is not original. All nine decision policies selected it. This demonstrates why a larger radius alone cannot authenticate the message.

## Scope-preserving grammar

Use zulvar P for every candidate satisfies P, zulkav P for at least one candidate satisfies P. P is a complete prefix proposition: one of eight scoped residue predicates, or krevneg P, varkor P P, varkal P P. Evaluate P classically on the SAME candidate before applying the outer scope. No nested family quantifiers accepted in this branch; the family is a declared context. An empty family gives unknown for both quantifiers by design, not vacuous truth. Distinguish this from 074's three-valued combination of evidence predicates.

Constructed family consisting of (0,0,0,0) and (1,0,0,0): zulvar varkal zulqem zulmin is true (every candidate has first residue zero or one); neither zulvar zulqem nor zulvar zulmin is true. Both existential individual claims are true, but zulkav varkor zulqem zulmin is false because no same candidate has both distinct first-residue values. This separates joint support from independent marginal answers. zulvar varkal zulqem krevneg zulqem is true on every nonempty family; zulkav varkor zulqem krevneg zulqem is false. On an empty family all eight examples are unknown. These are declared-code demonstrations, not independent interpretation.

Branching left-associated binary extensions from eight atoms and two connectives multiply by 16 per exact depth, before outer quantifier choice. Depths 0,1,2 yield 8,128,2048 unscoped forms, plus eight unary and sixteen correlation-control forms. With two scopes there are 4,416 distinct tested structures. Compared bitset evaluation to direct Boolean candidate evaluation in eight contexts (three constructed and five fresh actual radius-one families), 35,328 evaluations, zero mismatches or round-trip failures, eight malformed rejected. 48 distinct answer profiles on this finite context suite, not 4,416 distinct meanings; deeper syntax theoretical, not tested. All 4,692 registered words and 64 distinct sample clauses encoded and decoded through the inherited 9..17 digit assignment, unchanged old code mappings and no prefix collisions. 43,692 digits per simulated acoustic and optical medium, zero errors; known framing and dictionary. No real transmitter or independent receiver.

## Fixed milestones and limits

9/10 engineering milestones (90%, +0 percentage points); unchanged from 074. Milestone 10 independent blind meaning recovery is untested. No investigators contacted and no sealed materials or keys included. The fixed checklist is reproduced separately. No milestone regression found in the checked subset; earlier milestones not exhaustively retested. The claims depend on known framing, code and declared corruption budget; independent convergence and universal optimality remain research hypotheses or fictional premises. Preserve the lore: unrelated Lirun and Mavi independently discover Undamakna, unite their respective planets, and ironically conflict over Earth's protection. No game changes.

## Next experiment

Use jointly acquired multiple independent code checks or repeated observations with separately stated trust assumptions to distinguish coherent alternate valid codewords from isolated corruption; evaluate failures under shared common-mode corruption. Do not confuse detecting an inconsistency with recovering the original. Keep the independent blind protocol sealed.

## Verified additions

- **zulqem** — Scoped payload predicate: first systematic residue equals zero.
- **zulmin** — Scoped payload predicate: first systematic residue equals one.
- **zultor** — Scoped payload predicate: first systematic residue is strictly less than the second in the canonical integer representatives zero through six.
- **zulsek** — Scoped payload predicate: first and second systematic residues are equal.
- **zulpem** — Scoped payload predicate: third systematic residue equals zero.
- **zulsol** — Scoped payload predicate: fourth systematic residue equals zero.
- **zulmur** — Scoped payload predicate: first modular check residue equals zero.
- **zulrel** — Scoped payload predicate: second modular check residue equals zero.
- **zulvar** — Candidate-universal clause opener: evaluate the entire following proposition on every member of the explicitly selected nonempty payload family; true only if every member satisfies it, unknown for an empty family.
- **zulkav** — Candidate-existential clause opener: evaluate the entire following proposition on the explicitly selected nonempty payload family; true if at least one member satisfies it, unknown for an empty family.
- **azulqem** — Candidate-scoped contradiction: a proposition and its own negation conjoined before family quantification, false at every member of a nonempty family.
- **bzulqem** — Candidate-scoped excluded middle: a proposition disjoined with its own negation before family quantification, true at every member of a nonempty family.
- **czulqem** — Mutually exclusive residue disjunction: two distinct singleton-value predicates on the same coordinate evaluated together on each candidate.
- **dzulqem** — Split existential witness error: two existential statements are true on a family yet no single candidate satisfies their conjunction.
- **ezulqem** — Joint universal disjunction contrast: a disjunction holds at every candidate though neither disjunct holds at every candidate.
- **fzulqem** — Candidate-family truth envelope: the pair recording whether a proposition is true on any member and on all members; undefined for an empty family in the scoped contract.
- **gzulqem** — Truth-envelope mixed state: the proposition holds at some but not all candidate payloads in a nonempty family.
- **hzulqem** — Scoped family-empty guard: block both universal and existential assertions when the selected family contains no payload rather than assert vacuous universality.
- **izulqem** — Radius-contract truth retention: the generating payload lies in the full family for the declared maximum observed support misses.
- **jzulqem** — Radius-zero contract: admit precisely payloads matching every acquired support while ignoring only explicitly absent coordinates.
- **kzulqem** — Radius-two contract: admit precisely payloads whose codeword misses at most two acquired supports, excluding declared absent coordinates from the mismatch count.
- **lzulqem** — Radius-three stress violation: the original codeword is absent from exactly three acquired supports when the declared contract permits at most two.
- **mzulqem** — Contract-relative singleton: a full candidate family has exactly one payload under the specified miss radius, without claiming the radius is valid.
- **nzulqem** — Contract-relative projection: the set of residues at one fixed coordinate across every admissible payload for a specified miss radius.
- **ozulqem** — Cross-radius persistent coordinate: the singleton residue projection survives enlargement from radius one to radius two.
- **pzulqem** — Cross-radius identity loss: a singleton under radius one becomes a multiple-payload family under radius two.
- **qzulqem** — Radius-expanded rescue: radius one is empty but radius two contains the original generating payload.
- **rzulqem** — Radius-expanded false exclusivity: an out-of-contract observation makes radius two uniquely select a nonoriginal payload.
- **szulqem** — Forced-coordinate output coverage: proportion of evaluated coordinate positions for which a selected nonempty full family has a singleton projection.
- **tzulqem** — Forced-coordinate conditional error: fraction of asserted singleton coordinate values differing from the generating codeword, undefined when no value is asserted.
- **uzulqem** — Payload decision coverage: fraction of evaluation batches where a decision rule outputs one payload instead of abstaining.
- **vzulqem** — Selective payload error: proportion of emitted single-payload decisions that differ from the generating payload; undefined at zero decision coverage.
- **wzulqem** — Abstention loss: withheld single-payload decision on a batch for which the evaluated generating payload is defined.
- **xzulqem** — Calibration eligibility floor: require a predeclared minimum number of emitted decisions before assessing a policy by its empirical selective error.
- **yzulqem** — Calibration risk ceiling: discard policies whose labelled calibration selective error exceeds a fixed rational upper bound.
- **zzulqem** — Calibration coverage rule: among eligible policies passing the empirical error ceiling choose greatest emitted-decision count with a fixed order to resolve ties.
- **avzulqem** — Frozen selective policy: the decision rule selected before inspecting any held-out outcomes, without updating it during evaluation.
- **bvzulqem** — Calibration-empty decision fallback: if no policy is eligible under both count floor and error ceiling, emit no single-payload decision.
- **cvzulqem** — Selective-risk denominator guard: represent an error-rate fraction only if its emitted-decision denominator is positive.
- **dvzulqem** — Held-out risk-ceiling breach: the frozen policy emits a positive number of decisions on unseen batches with empirical error fraction above the calibration ceiling.
- **evzulqem** — Held-out coverage shift: difference between proportions of batches decided by the same frozen policy in two specified regimes.
- **fvzulqem** — Conditional guarantee breach: a full-family asserted coordinate is wrong when the actual miss count exceeds the stated radius.
- **gvzulqem** — In-contract assertion audit: check every emitted full-family coordinate assertion against the generator only on batches whose actual miss count obeys the declared radius.
- **hvzulqem** — Model-boundary diagnostic: separate errors on batches satisfying the support-miss contract from those violating it before aggregating outcomes.
- **ivzulqem** — Decision-versus-possibility separation: keep a single suggested ranked payload distinct from the entire radius-admissible family used to justify necessary propositions.
- **jvzulqem** — Observed-support cardinality sum: sum of cardinalities of all acquired symbol supports excluding explicitly absent positions.
- **kvzulqem** — Multi-bin ambiguity count: number of acquired positions whose supports contain more than one residue.
- **lvzulqem** — Ambiguity-gated rank decision: output a uniquely cheapest candidate only when the number of acquired multi-residue supports does not exceed a specified bound.
- **mvzulqem** — Zero-miss-gated rank decision: output a uniquely cheapest candidate only if that candidate has no observed support misses.
- **nvzulqem** — Known-position optical-bin pulse: intensity samples in one of seven disjoint indexed bins carrying one canonical residue in the test renderer.
- **ovzulqem** — Capture-persistent decoy: an extra residue bin intentionally pulsed in both captures of an acquired position.
- **pvzulqem** — Capture-transient decoy: an extra residue bin pulsed in only one of the two captures at an acquired position.
- **qvzulqem** — Dual-capture intersection support: residues with above-threshold measured mean intensity in both captures of the same indexed position.
- **rvzulqem** — Acquisition support-loss intervention: intentionally replace the emitted residue bin in both captures by a distinct bin without changing the encoded source tuple.
- **svzulqem** — Support-extraction oracle: compare threshold-extracted bin sets with the explicitly rendered set before using their intersection.
- **tvzulqem** — Erasure-count stratification: partition test batches by the number of slots declared absent before performing candidate inference.
- **uvzulqem** — Support-miss stratification: partition test batches by actual original-codeword support miss count, not the intended number of altered source labels.
- **wvzulqem** — Actual-miss versus intervention gap: difference of realized original-support misses and intended source substitution count after capture intersection.
- **xvzulqem** — Radius-monotonic candidate audit: independently check membership inclusion from radius zero to one and from one to two.
- **yvzulqem** — Radius-monotonic forced-value audit: if the larger nonempty family forces a coordinate, verify every smaller nonempty family forces the same coordinate.
- **zvzulqem** — Coordinate-consensus vector: six ordered projections of a full candidate family, marking singleton values separately from multiple or empty projections.
- **avunzulqem** — Scoped-grammar candidate audit: compare bitset evaluation of a grouped proposition with direct Boolean evaluation over every member of selected families.
- **bvunzulqem** — Conditional-universality witness: exhibit a model-valid candidate family in which a scoped universal claim is logically forced while a ranked alternative is not a proof of source identity.
- **cvunzulqem** — Wave-contract replay audit: recompute multi-radius candidate families from archived acquired supports without counting them as new captures.
