# Undamakna 071 — Modular relational checks and bounded substitution recovery

30 December 2026 · Apesoft Canada · computational research, successor to verified 070.

## Ledger

4,372 inherited active headwords; 64 new defined base words; zero retirements; 4,436 active (4,308 base, 128 lexicalized compounds). Exact normalized forms and glosses checked against the inherited register and 62 unregistered draft labels: no new collisions. Manual operational distinctions extend earlier distance, syndrome, redundancy and erasure concepts rather than count those old concepts again. The earlier exact division, fractions, signed arithmetic, zero, remainder and undefined-case grammar stays unchanged. This sweep explicitly tests modular division ambiguity and check relations. No generated phrases counted as words.

## Model

070 established that a valid replacement message could be indistinguishable from an ordinary transmitted message, and unconstrained erasure could force total abstention. Hypothesis: separately acquired redundant check symbols can restore useful inference conditional on an explicit data-substitution budget and trustworthy check identities. They are not authentication.

Represent a four-data payload x=(x0,x1,x2,x3) in the residue ring Z/8Z, using eight existing calibrated source identity waveforms as residues 0 through 7. Add two ordered check coordinates c0=sum(xj) mod 8 and c1=sum((j+1)*xj) mod 8. The systematic code carries six symbols per four data symbols (50% extra symbols, rate 2/3); captures also rise proportionally under equal repetitions. Positions and check role are supplied to known-code decoder, not independently recovered.

Use the union of candidate source sets from all six declared waveform allowance policies independently at each coordinate, not a claim that a common policy path is identified. For measured data supports D[j], and check supports C[k], define d(x)=sum_j [xj not in D[j]], c(x)=sum_k [ck(x) not in C[k]]. Keep all complete tuples satisfying d<=dCap, c<=cCap for the chosen checks. Data-only local uses dCap=0 and no check; sum0 and both0 require zero misses with first or both checks; sum1 and both1 allow one data miss and zero relevant check misses; both2 allows two data misses; both1check1 allows one data and one check miss. Budgets are not inferred from data. No probabilities assigned. Only a singleton in a nonempty coordinate projection licenses a conditional single assertion; tuple consistency is retained, not inferred from independent marginals.

## Mathematical grounding and explicit counterexamples

Modulo eight division is not field division. The exhaustive 64 pairs (a,b) for a*x=b mod 8 have 21 zero-solution cases, 32 unique solutions and 11 multiple-solution cases. Invertible residues are 1,3,5,7. For the 28 choices of one data coordinate and nonzero delta, the unweighted check always changes; weighted check unchanged in four. The two check differences identify the perturbation location in 24 cases and leave multiple location candidates in four; even delta may still localize uniquely on this restricted four-index set without defining a unique modular quotient.

Because the check map is additive modulo eight, codeword pair distance equals weight of the modular difference codeword. Exhaust over 4,095 nonzero data differences: counts by distance 2 through 6 are 6, 124, 537, 1,596, 1,832. Minimum distance 2, not universal correction of one arbitrary symbol error. Example: (0,0,0,0,0,0) and (0,0,0,2,2,0) differ in two slots; (0,0,0,2,0,0) is one replacement away from each. Distinct payloads (0,0,0,0) and (4,0,4,0) share both checks (0,0). Opposite claim “two checks distinguish all replacements” is disproved concretely.

A fresh wave-derived teaching example from one-data batch 5: original (2,5,2,4), checks (5,2); emitted data (2,5,4,4). All six local support sets are singleton. The measured data sums to 7, weighted residue 0, conflicting with observed checks (5,2). With one possible data replacement, sum alone admits four payloads including the original; both checks leave exactly (2,5,2,4). Contrast to one-data batch 1, where allowing one data mismatch leaves three complete original candidates even with both checks. In two-cancel batch 0, (0,2,2,1) becomes (4,2,6,1), both checks remain (5,6), and both0 admits the emitted but excludes the original. In coherent batch 0 original (0,3,1,0) and checks (4,1) replaced by (0,6,1,0) and checks (7,7), both1 admits the emitting tuple and excludes original. These wave examples distinguish relations under the supplied catalogue/role model, not dictionary-free teaching proof.

## Fresh computational results

Seed 71031; 120 six-coordinate batches, 24 each clean, one data substitution, two cancelling data substitutions, coherent data-plus-recomputed-check substitution, and one check-only substitution. 720 distinct observation instances (480 data, 240 checks); each 2 or 3 independently sampled captures; 1,800/1,800 rendered support captures recovered using inherited bounded threshold model, positive amplitudes, additive noise, calibrated setting 3 and six allowance policies. The check acquisitions are separately simulated; independence of malicious replacement is NOT assumed or guaranteed by the physical channel. No physical equipment or uncontrolled channel test.

Exhaustive tiny two-data modulo-two oracle: 81 support inputs, 972 cap/check-selection comparisons, zero differences. Full-rank scan (all 4,096 tuples) and separately implemented prefix residue recursion agree on every complete tuple rank, count and projection in 840 method/batch cases, 3,440,640 full-rank candidate trial evaluations. All 720 nested-family comparisons passed; every emitted identity in its local support. Arithmetic cases above independently checked; no implementation disagreement.

Clean: local gave 64/96 unique correct, both0 78/96 (+14), 17/24 exact unique original tuples, all 24 retained; both1 only 56/96 unique correct because a larger data-error budget increases abstention. One-data-substitution: local retained 7/24 original tuples, 42/96 correct unique, 10 wrong unique (all at changed positions). both1 retained all 24 original tuples, excluded all 24 emitting tuples, recovered 10/24 changed originals uniquely, 44/96 correct unique total, zero false unique (52 ambiguous). Sum-only radius one retained all 24 originals but zero unique coordinate assertions. Strict both0 yielded 13/24 conflicts, one false unique and only 7/24 original tuples retained.

Two-cancel stress: both1 retains only 2/24 original tuples, gives 26 false unique coordinate assertions across the 48 altered positions. both2 retains all 24 but zero unique coordinates. Correlated replacement: both1 retains only 3/24 original tuples and yields 11 false unique assertions; allowing one check mismatch retains 8/24 and yields three false unique. Check-only stress: both0 retains 3/24 original tuples, 15 conflicts, four wrong unique data assertions on unswapped data. both1check1 restores all 24 originals yet zero unique coordinates. These failures show the model cannot identify its own trust premise or prove intent. All counts are finite guided simulations, not independent meaning recovery or universal reliability.

## Grammar

Eight newly defined typed atoms evaluate the declared residue-check families. Inherited prefix varkor A B (and), varkal A B (or), krevneg A (not) use three values: 0 false, 1 true, 2 unknown. Missing observation context remains unknown. Example **varkor rymmin rymtor** means the one-data-mismatch both-check family exists and zero-data-mismatch both-check family is empty while the former is nonempty. True on one-data batch 5; false on clean batch 0; unknown with no observations. **krevneg rymtor** remains unknown on absent context. No new primitive connective; new scope and predicates. Negation applies to a complete predicate, not to one residue.

Productive rules: T0=8; Td=16*T(d-1) by choosing left expression, either connective, and any atom as right argument; add eight unary negations. 8, 128, 2,048, 32,768 plus eight unary = 34,960 distinct generated syntax trees, parsed and evaluated. 121 observed/absent contexts reduce to 13 actual truth vectors, 454,480 evaluations, zero disagreements with separately enumerated occurrence-local truth semantics, 270 distinguishable truth profiles over these vectors only; eight malformed inputs rejected. Neither 34,960 nor 270 is a count of dictionary words or independent meanings. Occurrence-local unknown semantics are not full joint-variable logical completion.

## Known-code acoustic and optical simulations

All inherited 4,372 prefix codes conserved. New reserved branch [76,64,64,80,75,i], i=0..63, index mapped to two base-nine digits in 9..17. Entire 4,436-word set prefix-free and distinct. Seed 71032; 39,896 digits per medium; acoustic 64-sample frequency bins with random phase and positive gain 0.3–0.9, optical nine-channel intensity with bounded additive noise +/-0.05. Zero digit errors; 4,436/4,436 words and 64/64 grammatical scenes (296 extra word tokens) recovered exactly per medium. Known segmentation and dictionary. Separate from the relational support experiments and from blind meaning recovery.

## New lexicon (64 defined base headwords)

- **rymdren** — Joint zero-mismatch check feasibility predicate: at least one four-symbol payload matches every data support and both modulo-eight check supports.
- **rymmin** — One-data-mismatch check feasibility predicate: at least one four-symbol payload misses at most one data support while matching both modulo-eight check supports.
- **rymtor** — One-data rescue predicate: both-check zero-mismatch family is empty but the one-data-mismatch family is nonempty.
- **rymsek** — Second-check narrowing predicate: the unweighted-check zero-data-mismatch family is nonempty and adding the weighted check strictly reduces its cardinality; unknown if the first family is empty.
- **rympem** — One-data joint-singleton predicate: the one-data-mismatch both-check family contains exactly one complete payload; unknown if the family is empty.
- **rymsol** — Check-driven local resolution predicate: in the nonempty both-check zero-mismatch family a position projection is singleton although its data-only support has multiple values.
- **rymmur** — Check-mismatch expansion predicate: the nonempty one-data-mismatch both-check family grows strictly when one check-support mismatch is also permitted.
- **rymrel** — Check-mismatch rescue predicate: the one-data-mismatch family matching both check supports is empty but allowing one check-support mismatch restores a nonempty family.
- **arvrymnen** — Four-residue payload: ordered four-tuple of values in the ring of integers modulo eight, each standing for one of the measured source identities.
- **bervrymnen** — Four-residue integral lift: choose the canonical representatives zero through seven for each residue before conventional integer operations.
- **cirvrymnen** — Unweighted residue check: the residue modulo eight of the sum of the four payload representatives; first check coordinate of this six-symbol code.
- **dorvrymnen** — Ordinal-weight residue check: the residue modulo eight of the sum of payload values multiplied by their one-based coordinate indices; second check coordinate of this six-symbol code.
- **ervrymnen** — Two-check systematic embedding: append the unweighted and ordinal-weight residues to the unchanged four-coordinate payload in a fixed order.
- **forvrymnen** — Ring-check support set: measured candidate residues for a check coordinate from the union of all six admitted waveform policies, before enforcing its mathematical relation to the data.
- **gervrymnen** — Data-check acquisition separation: draw a distinct simulated waveform acquisition for each data and check coordinate, with its own selected corruption allowance and clock realization.
- **horvrymnen** — Four-coordinate data mismatch count: number of payload coordinates whose proposed residue is outside its corresponding measured data support set.
- **irvrymnen** — Two-coordinate check mismatch count: number of calculated check residues outside their corresponding check support sets.
- **jorvrymnen** — Split mismatch allowance: ordered pair of nonnegative limits on data-support misses and check-support misses, applied independently rather than summed.
- **kervrymnen** — Single-check filter family: data-compatible four-residue tuples whose unweighted sum lies in the first check support, without testing the weighted check.
- **lorvrymnen** — Joint-check filter family: data-compatible four-residue tuples simultaneously satisfying both measured residue checks with no support misses.
- **mervrymnen** — Radius-one data correction family: all four-residue tuples with at most one data-support miss and both computed check residues within measured check supports.
- **norvrymnen** — Radius-two data correction family: all four-residue tuples with at most two data-support misses and both computed check residues within measured check supports.
- **orvrymnen** — One-check-tolerant correction family: four-residue tuples with at most one data-support miss and at most one computed check residue outside its measured support.
- **porvrymnen** — Check-family shrink count: size of the single-check zero-mismatch family minus size of the joint-check zero-mismatch family.
- **qervrymnen** — Data-budget expansion count: size of radius-one data correction family minus size of the joint-check zero-mismatch family.
- **rorvrymnen** — Check-budget expansion count: size of one-check-tolerant correction family minus size of the radius-one data correction family.
- **servrymnen** — Check-constrained coordinate projection: set of residues appearing at a designated data coordinate in at least one complete member of a specified two-check family.
- **torvrymnen** — Four-residue tuple rank: integer zero through 4095 formed by interpreting the ordered canonical residue tuple as four base-eight digits, most significant first.
- **urvrymnen** — Rank-to-payload expansion: invert the four-residue tuple rank by extracting four successive base-eight digits with leading zeroes preserved.
- **vorvrymnen** — Check-filtered tuple volume: number of distinct four-residue tuple ranks admitted by a declared split mismatch allowance and check selection.
- **wervrymnen** — Complete-payload assertion: choose the sole original-payload candidate when a declared check-constrained family has exactly one member; conditional on the channel premise.
- **xorvrymnen** — Check-narrowed coordinate assertion: report a coordinate singleton of a nonempty original-payload family even when other coordinates remain ambiguous.
- **yervrymnen** — Check-family contradiction: no four-residue payload meets the declared data and check mismatch budgets.
- **zorvrymnen** — Original-payload retention test: the generating pre-substitution four-residue tuple belongs to the declared check-constrained family.
- **avrymnen** — Emitted-payload retention test: the actually emitted four-data tuple belongs to the declared check-constrained original-payload family, regardless of its relationship to intent.
- **bevrymnen** — Changed-coordinate correction count: number of deliberately altered data positions uniquely asserted as their pre-substitution residues.
- **cavrymnen** — Changed-coordinate false assertion count: number of deliberately altered data positions uniquely asserted as a residue other than their pre-substitution value.
- **devrymnen** — Unchanged-coordinate check-induced false assertion: a data coordinate never substituted nevertheless receives a wrong unique candidate after check filtering.
- **evrymnen** — Check-only substitution regime: data waveform identities remain original while exactly one of the two check coordinates is emitted with a distinct residue.
- **fevrymnen** — Coherent replacement regime: a changed data tuple is accompanied by checks recomputed from that changed tuple rather than the original payload.
- **gavrymnen** — Half-modulus cancelling pair: add four modulo eight at data positions two apart, leaving both the unweighted and ordinal-weight residues unchanged.
- **hevrymnen** — Single-coordinate residue perturbation: replace one payload residue by adding a nonzero residue modulo eight at exactly one coordinate.
- **ivrymnen** — Single-data sum detectability: every nonzero perturbation of only one data coordinate changes its unweighted check residue when the check is computed exactly.
- **jevrymnen** — Weighted-check annihilation: a nonzero payload perturbation delta at index j for which multiplication by j plus one is zero modulo eight, leaving the second check unchanged.
- **kevrymnen** — Weight-difference location alias: nonzero perturbation delta yields equal weighted-check changes at distinct indices j and k when their index difference times delta is zero modulo eight.
- **levrymnen** — Check-difference localization: for a single nonzero data perturbation, use the ratio of weighted to unweighted check changes to constrain its one-based index, only when the divisor is invertible.
- **mevrymnen** — Odd-residue inverse domain: precisely residues one, three, five and seven have multiplicative inverses modulo eight.
- **nevrymnen** — Even-residue division ambiguity: a modular equation with nonzero even coefficient may have no solutions or multiple solutions, not a uniquely defined quotient.
- **ovrymnen** — Neutral-check difference kernel: four-residue perturbations whose unweighted and weighted checks are both zero modulo eight.
- **pevrymnen** — Data perturbation code extension: concatenate the four-coordinate modular difference between two payloads with the two check differences computed from that difference.
- **qevrymnen** — Translation-invariant pair reduction: in this additive six-coordinate code, the Hamming distance between any two codewords equals the Hamming weight of their code difference.
- **revrymnen** — Unordered distance multiplicity scaling: multiply each nonzero-difference weight count by 4096 and divide by two to count unordered codeword pairs of that distance.
- **sevrymnen** — Distance-two correction obstruction: a pair of valid codewords differing in exactly two coordinates admits an intermediate received vector one replacement away from both.
- **tevrymnen** — Check-code relative symbol overhead: two transmitted check identities per four data identities, yielding one-half additional symbol count before waveform repetition.
- **uvrymnen** — Check-code payload fraction: four useful data coordinates per six transmitted coordinates, giving a two-thirds systematic symbol rate.
- **vevrymnen** — Check-wave known-segmentation assumption: recipient receives the six coordinates already ordered and separated, including which last two implement the declared check equations.
- **wevrymnen** — Support-aware residue correction: enforce modular relations on candidate identity sets rather than on a single hard-decoded residue per measured coordinate.
- **xevrymnen** — Hard-decoded checksum limitation: ordinary exact-residue mismatch need not appear when overlapping waveform support sets contain both intended and substituted residues.
- **yevrymnen** — Check-supported but intent-invalid payload: a tuple satisfies declared check relations yet is not the pre-substitution generating tuple, as measured with evaluation labels.
- **zevrymnen** — Check-trust premise failure: the original tuple is excluded because emitted check coordinates no longer represent the original data under the declared zero check-mismatch condition.
- **avunrymnen** — Prefix residue recursion: enumerate candidate digits left to right while carrying accumulated unweighted and weighted residues and remaining data-mismatch allowance.
- **bevunrymnen** — Full-rank check scan: independently examine every base-eight four-digit rank, compute both full sums anew and filter by the declared support mismatch limits.
- **cevunrymnen** — Check-filter monotonicity test: verify that increasing a single mismatch cap or removing a check constraint cannot remove any admitted complete tuple.
- **devunrymnen** — Concurrent check-channel falsification: contrast independently acquired correct check identities with coherently substituted check identities to expose limits of original-intent claims.

## Fixed engineering status and lore

9/10 (90%, +0 percentage points), unchanged fixed milestone checklist; independent blind evaluation remains untested. No sealed materials or keys here, no investigator exposed. Fictional Lirun and Mavi independently discover Undamakna, unite their planets, and ironically conflict over protecting Earth. Universal convergence and optimality remain fictional premises or research hypotheses.

## Reproduction and next experiment

Run `node research/Undamakna-071-Run.js` from the repository root, with 063 calibration, 059/060 core, 068 design and 070 dictionary. Replay raw waveform support logs and check projections in five numbered parts. Execution used JavaScript with virtual module/filesystem adapters because native execution unavailable. Next: compare a prime modulus seven over seven of the eight physical source identities, hold data length four fixed, add independently acquired two checks with distinct nonzero ordinal weights; compare exact minimum distance, general single-symbol correction, coverage tradeoff against modulo eight under the same bounded channel and stress coherent substitution. Do not change blind protocol or claim universal decipherability.
