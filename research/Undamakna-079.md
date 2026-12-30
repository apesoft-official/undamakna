# Undamakna 079 — Recovering coordinate association from modular evaluation bags

30 December 2026 · Apesoft Canada · guided computational research · successor to verified 078.

## Ledger and inherited mathematics

4,884 inherited active words + 64 new defined base words − 0 retired = 4,948 active (4,820 base, 128 lexicalized compounds). 159 unnumbered timing drafts excluded. Arithmetic (division by nonzero, zero, exact reduced fractions, Euclidean remainders, undefined division by zero, signed arithmetic and comparisons) is unchanged. The branch adds precise association vocabulary to 078 rather than relabeling those concepts. Exact normalized definition and spelling comparisons cannot prove unrestricted semantic nonoverlap.

## Specification and examples

For p(t)=a0+a1*t+a2*t²+a3*t³ over F7, number coefficients little-endian a0+7*a1+49*a2+343*a3. Use all seven evaluation coordinates. Previously coordinates were known. Here a prefix of k distinct coordinates has declared tags, and the remaining observed values form an unordered multiset B. The receiver knows the field, degree, k, tag indices and framing. Erasures inside B are unlabelled (no inserted observations; bag size at most 7−k). Let H_p(v) count each residue among untagged predictions; H_B(v) count each acquired residue. Compute tagged mismatch a and bag mismatch b=|B|−sum_v min(H_p(v),H_B(v)). Tags reserve their coordinates even when wrong. This is the exact minimum unmatched bag count: equal-residue matches are mutually independent across residue classes and at most the smaller multiplicity within each class. A sequential-consumption oracle removes one still-unused predicted equal residue per observed occurrence. Strict family a+b=0; radius one a+b≤1. A singleton indicates compatibility, not authenticity. No known-label distance guarantee applies to unknown coordinate assignment.

Example: p(t)=t and q(t)=2t+1 both emit each residue once when coordinates are withheld; their ordered sequences differ. Thus seven correct measurements can be insufficient. Affine maps t→at+b for a≠0 permute F7 and preserve cubic degree under pullback, hence preserve full bags. All 42 maps form a group; orbit size is 42 divided by stabilizer size. Three tags can fail: coefficients [0,3,0,1] and [0,6,6,6] yield [0,4,0,1,6,0,3] and [0,4,0,3,0,6,1], respectively. Both match tags 0,4,0 and bag {0,1,3,6}. Four distinct correctly labelled evaluations, by the inherited cubic root bound, fix the polynomial. The exact finite census found 85 full bag fibers and 85 affine orbits, with zero cross-orbit fibers; this is a finite result for this field and degree, not an assertion for arbitrary codes or fields.

## Executed tests

Enumerated all 2,401 coefficient vectors and all 42 affine relabellings per vector (100,842 transformations). For k=0,1,2,3,4,5,6,7 respectively, signature class counts are 85, 343, 1330, 2212, 2401, 2401, 2401, 2401. Singleton source counts: 7, 7, 637, 2023, 2401, 2401, 2401, 2401. Maximum fiber sizes: 42, 18, 6, 2, 1, 1, 1, 1. Size spectra are recorded in Results.json. Only seven constant-polynomial payloads are unique without tags; only seven with one tag. Two tags uniquely identify 637 of 2,401 sources; three tags 2,023. Four tags identify every source under exact association.

Seed 79079, 40 distinct sampled payloads, ten paired regimes per payload. Captures use known seven-bin framing, six samples per bin, gain [.55,.95), additive uniform noise [-.08,.08), mean threshold ≥.3. Raw means and gain for all acquired values archived; individual six samples reproducible by the seeded runner. 2,760 simulated captures; 40 omitted slots not counted as captures. No detection errors. 960,400 candidate discrepancies checked against sequential equal-value consumption with zero disagreements. Regime rows are paired across shared source payloads, not 400 independent source observations. All observations in this chosen bounded threshold model are well separated; no real signal or unknown-framing inference.

Decision counts below (correct singleton / wrong singleton / empty / ambiguous), strict then radius-one:
- ordered: 40 / 0 / 0 / 0; 40 / 0 / 0 / 0
- bag: 0 / 0 / 0 / 40; 0 / 0 / 0 / 40
- anchor1: 0 / 0 / 0 / 40; 0 / 0 / 0 / 40
- anchor2: 14 / 0 / 0 / 26; 14 / 0 / 0 / 26
- anchor3: 33 / 0 / 0 / 7; 33 / 0 / 0 / 7
- anchor4: 40 / 0 / 0 / 0; 40 / 0 / 0 / 0
- erased-bag: 0 / 0 / 0 / 40; 0 / 0 / 0 / 40
- corrupt-bag: 0 / 0 / 40 / 0; 0 / 0 / 0 / 40
- affine-mislabel: 0 / 40 / 0 / 0; 0 / 40 / 0 / 0
- swap-mislabel: 8 / 0 / 32 / 0; 8 / 0 / 32 / 0

All 40 erased bags retain their sources but remain ambiguous. All 40 altered full bags in this sample were rejected strictly; radius one restored source retention in all 40 without unique identity. Two tags recovered 14/40 and three tags 33/40; four correct tags recovered 40/40. With coherent affine mislabelling the detector is exact but all 40 false unique answers survive both radii. In the coordinate swap control eight swaps were value-preserving and correct; 32 unequal-value swaps were rejected. The ordered seven-point distance guarantee does not rescue semantic/source association from an internally valid relabelling.

## Grammar and worked example

For correctly declared tags and remaining unordered output values, **vraquf**, **vraqem** assert zero or one labelled mismatch; **vraqir**, **vraqol** assert zero or one unmatched bag occurrence. **Vraqun** says every acquired tag is wrong and **vraqash** that no bag occurrence matches; both require their respective part to be nonempty. **Vraqesh** requires discrepancies in both parts of the same candidate. **Vraqish** requires strictly more than half the acquired bag occurrences to match.

In a diagnostic family of constant polynomials zero and one, tag coordinate zero with value zero and supply an unlabelled value one. The candidates have discrepancy pairs (0,1) and (1,0). **Zulkav vraqem** and **zulkav vraqol** are both true, but **zulkav varkor vraqem vraqol** is false: no single candidate has both. **Zulvar varkal vraqem vraqol** is true. Keep outer scope explicit, and return unknown with no candidates or no observations.

Eight atoms, two binary operators, left-branch depths zero through two generate 8, 128 and 2,048 expressions (16-fold per layer). Eight unary controls, sixteen contradiction/excluded-middle controls and two outer scopes give 4,416 different syntax trees. 24 environments yielded 105,984 bitset/direct comparisons, zero disagreements, zero parse roundtrip failures, eight of eight malformed inputs rejected. 104 distinct finite truth profiles, not 4,416 independently established meanings. Scope predicates tested, specialized descriptive terms defined but not all individually grounded.

## Signal and lexical validation

The inherited prefix-free digit tree adds a reserved branch [76,64,64,80,80,80,80,80,i] for i=0..63, encoded in pairs of digits 9..17. 4,884 old codes unchanged; 4,948 distinct prefix-free codes. Known framing and codebook, acoustic simulated sinusoid quadrature detector and optical simulated intensity bins: each decoded all 48,474 digits, all 4,948 headwords and 64 complete test statements with zero errors. 346 grammar word tokens. These are distinct from the 2,760 modular measurements. No human speech, physical sensor test, or independent blind investigator in this sweep. Script and pronunciation inherited unchanged.

## Milestones, lore and next experiment

9/10 fixed engineering milestones, 90%, unchanged from 078. Independent blind recovery remains untested; milestone 10 open. This score is not a probability of decipherability. Sealed challenge material and keys excluded. The unrelated Lirun and Mavi discover Undamakna independently in the fictional setting and each unifies its home planet; their fight over safeguarding Earth is ironic. Universal convergence and optimality are hypotheses/fiction, not proven assertions.

Next: vary tag choices rather than the fixed prefix, then evaluate shared unknown affine maps across multiple related payloads with an external coordinate reference. Without any asymmetric anchor, coherent affine reindexing may remain fundamentally indistinguishable. Separate correctly shared association priors from source authentication, compare finite oracle masks, and retain all ambiguous and false-unique outcomes.

Reproduction: run node research/Undamakna-079-Run.js from repository root with preceding numbered dictionary beside the source. All numerical source, means, summaries, tests and manifest ship together. This run used JavaScript computation; no physical acquisition.

## New defined words

- **vraquf** — Tagged discrepancy count is zero in a candidate's mixed labelled-and-bag evaluation.
- **vraqem** — Tagged discrepancy count is exactly one in a candidate's mixed labelled-and-bag evaluation.
- **vraqir** — Unlabelled bag discrepancy count is zero after excluding all tagged coordinates.
- **vraqol** — Unlabelled bag discrepancy count is exactly one after excluding all tagged coordinates.
- **vraqun** — Every acquired tag is wrong for this candidate, provided at least one tag exists.
- **vraqash** — No acquired bag element can be matched injectively to this candidate's untagged coordinates, provided the bag is nonempty.
- **vraqesh** — At least one mismatch occurs in each of the tagged and unlabelled parts of the same candidate.
- **vraqish** — The candidate predicts a strict majority of acquired bag elements injectively, with no guarantee about tags.
- **alvrazen** — Evaluation bag: multiset of modular polynomial outputs with all coordinate labels withheld.
- **belvrazen** — Residue multiplicity profile: ordered seven counts of values zero through six in an evaluation bag.
- **celvrazen** — Residual evaluation bag: multiset of predicted values at coordinates not referenced by acquired tags.
- **delvrazen** — Mixed observation signature: ordered prefix of correctly indexed responses together with the multiplicity profile of the remaining responses.
- **elvrazen** — Bag-signature fiber: coefficient vectors producing the same complete evaluation multiplicity profile.
- **felvrazen** — Anchored signature fiber: coefficient vectors producing specified tagged responses and specified residual multiplicities.
- **gelvrazen** — Bag-size loss: number of expected but unobserved untagged evaluations, regardless of their residue.
- **helvrazen** — Bag surplus: number of acquired untagged values beyond the number of available untagged coordinates.
- **ilvrazen** — Per-residue matching capacity: lesser of observed and predicted residual multiplicities at one residue.
- **jelvrazen** — Residual capacity sum: total of the seven per-residue matching capacities.
- **kelvrazen** — Residual excess vector: seven nonnegative observed-minus-predicted multiplicity deficits clipped below at zero.
- **melvrazen** — Residual shortage vector: seven nonnegative predicted-minus-observed multiplicity deficits clipped below at zero.
- **nelvrazen** — Bag deficit balance: difference between total residual shortages and total residual excesses.
- **pelvrazen** — Indexed discrepancy subtotal: number of acquired tagged values differing from the candidate at their declared coordinates.
- **qelvrazen** — Joint association discrepancy: indexed discrepancy subtotal plus acquired unlabelled values lacking an equal unused predicted coordinate.
- **relvrazen** — Coordinate exclusion rule: a coordinate reserved by a tag cannot also explain a bag occurrence, even if the tag disagrees.
- **alvrasen** — Affine evaluation permutation: map t to a*t+b modulo seven for nonzero a.
- **belvrasen** — Affine pullback polynomial: polynomial obtained by substituting a*t+b into the original polynomial.
- **celvrasen** — Evaluation permutation invariance: the complete unlabelled profile remains identical under every bijective coordinate permutation.
- **delvrasen** — Affine coefficient orbit: set of coefficient vectors of all affine pullbacks of a specified cubic.
- **elvrasen** — Affine orbit representative: smallest encoded coefficient identifier in an affine coefficient orbit under the declared ordering.
- **felvrasen** — Affine stabilizer: affine coordinate maps whose pullback leaves the whole polynomial unchanged.
- **gelvrasen** — Orbit cardinality certificate: size of the affine orbit equals 42 divided by its stabilizer size for this field.
- **helvrasen** — Cross-orbit bag ambiguity: a bag fiber containing coefficient vectors from at least two distinct affine coefficient orbits.
- **ilvrasen** — Orbit-to-fiber coincidence test: determine whether each full bag fiber is exactly one affine coefficient orbit in a finite census.
- **jelvrasen** — Tagged fixed-point constraint: an affine coordinate relabelling leaves a nominated coordinate numerically fixed.
- **kelvrasen** — Two-point affine identity condition: affine relabelling fixes two distinct field coordinates and hence is the identity.
- **melvrasen** — Value-preserving tag movement: a coordinate relocates under a permutation but its polynomial value remains unchanged.
- **nelvrasen** — Coefficient-changing relabelling: a coordinate permutation yields an admissible evaluation sequence of a different coefficient vector.
- **pelvrasen** — Noncode relabelling: a permuted complete evaluation sequence is not generated by any polynomial of degree at most three.
- **qelvrasen** — Repeated-value transposition: exchanging two coordinate labels carrying identical residue values.
- **relvrasen** — Distinct-value transposition: exchanging two coordinate labels carrying unequal residue values.
- **alvraqen** — Zero-anchor fiber census: partition all coefficient vectors by complete untagged multiplicity profile.
- **belvraqen** — One-anchor fiber census: partition all coefficient vectors by the value at coordinate zero and remaining multiplicities.
- **celvraqen** — Two-anchor fiber census: partition all coefficient vectors by values at coordinates zero and one and remaining multiplicities.
- **delvraqen** — Three-anchor fiber census: partition all coefficient vectors by values at coordinates zero through two and remaining multiplicities.
- **elvraqen** — Four-anchor saturation: correctly indexed values at four distinct field coordinates uniquely determine the cubic coefficients.
- **felvraqen** — Anchor refinement map: send each finer labelled signature class to its coarser class after forgetting the newest tag.
- **gelvraqen** — Fiber crowding maximum: maximum number of coefficient vectors sharing one signature under a selected tag schedule.
- **helvraqen** — Fiber size spectrum: count of nonempty signature classes of each possible cardinality.
- **ilvraqen** — Singleton payload fraction: number of source coefficient vectors in singleton signature classes divided by the total coefficient count.
- **jelvraqen** — Signature diversity fraction: number of distinct mixed observation signatures divided by number of enumerated coefficient vectors.
- **kelvraqen** — Bag-with-erasure compatibility: every acquired untagged value fits a distinct coordinate while unspecified absent occurrences are allowed.
- **melvraqen** — Substituted bag compatibility: a candidate admits at most one unmatched acquired unlabelled occurrence with tags exact.
- **nelvraqen** — Association-radius nesting: every candidate satisfying a smaller joint association discrepancy allowance satisfies a larger allowance.
- **pelvraqen** — Tagged-radius restriction: candidates satisfying a prescribed bound on tag mismatches separately from the bag bound.
- **qelvraqen** — Bag-radius restriction: candidates satisfying a prescribed bound on residual bag mismatch independently of tag mismatch.
- **relvraqen** — Mixed discrepancy budget tradeoff: one global discrepancy allowance can be spent on either tagged or untagged mismatches.
- **alvravem** — Permutation-blind detector control: all seven outputs detected correctly but coordinate assignments are withheld before inference.
- **belvravem** — Anchor-preserving shuffle control: correctly tagged prefix held fixed while the remaining measured responses are randomly reordered.
- **celvravem** — Unlabelled deletion control: remove one output before shuffling the rest without revealing the omitted coordinate.
- **delvravem** — Unlabelled substitution control: replace one value by a different residue before shuffling a full untagged bag.
- **elvravem** — Coherent affine mislabelling control: assign measured values from affine-transformed coordinates to the original full ordered labels.
- **felvravem** — Adjacent coordinate swap control: exchange the acquired values at coordinates zero and one before exact ordered inference.
- **gelvravem** — Histogram-versus-consumption oracle comparison: compare capacity-sum mismatch counts with sequential removal of equal unused predicted values.
- **helvravem** — Association-premise failure: the true coefficient payload is outside the declared discrepancy family because stated coordinate associations are wrong.
