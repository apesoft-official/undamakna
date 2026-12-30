# Undamakna 080 — Shared affine coordinate recovery with an independent reference

30 December 2026 · Apesoft Canada · guided computational research · successor to verified 079.

## Ledger and mathematical continuity

4,948 inherited active words + 64 new defined base words − zero retired = 5,012 active (4,884 base, 128 lexicalized compounds). 176 unnumbered timing drafts excluded at the pinned starting edition. Spelling and exact normalized gloss checks against inherited entries and all drafts found zero collisions. The new branch defines specialized mathematics rather than alternate spellings, aliases or generated phrases. The lexical categories can be related without being synonymous; not every new noun has an individually grounded signal demonstration. Existing division, zero, fractions, Euclidean remainder, signed arithmetic, comparisons and undefined division remain unchanged.

## Specification: association before meaning

Let F7 be integers modulo seven, p(s) a degree-at-most-three polynomial, and g(t)=a*t+b with a nonzero and b arbitrary. The complete first receiver-indexed vector q1(t)=p(g(t)) is itself cubic; every affine candidate explains it by inverse reindexing. Acquire a second, related source polynomial p2(s)=p(s+1). Under the shared-map premise, its receiver vector q2(t)=p(g(t)+1)=q1(t+a inverse). Thus a relative unit shift can identify slope but not offset. For nonconstant q1, two distinct nonzero displacements yielding the same vector would imply invariance under their nonzero difference. A nonzero field step visits all seven positions, forcing a constant vector, a contradiction. A constant vector leaves all six slopes possible. With one exact linear reference r(s)=s sampled at t=0, the observation identifies b, and a nonconstant shifted pair then fixes the map. Two distinct linear references at t=0 and 1 identify both b and a without a companion. All of this is conditional on the declared algebra, correct indexing of receiver positions, correct shift relation, and reference law.

A square reference r(s)=s² at t=0 generally identifies b only up to sign, except zero. A second independently specified shifted-square reference r'(s)=(s−1)² at t=0 distinguishes the sign because their difference is 2s−1, with 2 invertible in F7. The two scalar laws solve b even when neither one alone is sufficient. These references are simulated known functions, not universal independently recovered meanings.

For a proposed map h, require companion compatibility exactly when a companion is present; let m(h) be the number of acquired reference responses disagreeing with the predicted known function at h(t). Strict map family requires m=0; radius one m≤1. Project each map into the source-ordered polynomial using the inverse map, deduplicate coefficient payloads. A map singleton is not the same as a payload singleton, and a fitting payload is conditional on all acquisition assumptions. Compare the receiver-shift test to a separately coded inverse-reindexing oracle that tests the relation directly over source coordinates.

## Tag design extension to 079

Enumerate all 128 coordinate subsets and 2,401 payloads: 307,328 subset/payload signatures, each ordered tag vector with complement multiplicities. All one- and two-tag choices have singleton counts 7 and 637. Among 35 three-tag choices, singleton counts range 2,023 to 2,149. Tags [0,1,2] yield 2,023; [0,1,3] yield 2,149. The 126 additional uniquely identifiable sources at the same tag budget are a design effect. Every four-tag subset determines all 2,401 payloads, as expected from the cubic root bound. Full per-subset census is archived, not a claim for other fields or degrees.

## Executed tests

Exhaustively test all 2,401 sources × 42 maps = 100,842 source/map cases and 605,052 slope comparisons. The direct inverse-reindexing and receiver-shift relation tests agreed throughout. All 100,548 nonconstant cases identified exactly the true slope; all 294 constant cases admitted all six slopes. One exact linear pilot plus the relative shift and both exact quadratic pilots plus the shift recovered the map in all 100,548 nonconstant cases, not in the constant cases. Two exact linear pilots without the shift recovered every map in all 100,842 cases.

Forty distinct nonconstant source payloads and one map each, seeded 80081; ten paired modes. Each acquired scalar response independently simulated seven bins, six samples/bin, gain [.55,.95), bounded uniform noise [-.08,.08), known framing, mean threshold ≥.3. 5,840 captures with zero extraction errors; 16,800 candidate map profile comparisons with the separately coded oracle and zero disagreements. The 400 rows are paired across 40 source cases, not independent samples. Reference errors and misassociation are injected before the detector, not detector noise. Raw means, true and detected residues, map families and projected payload families recorded; regenerate raw six samples from source and seed. No physical signal capture or blind investigator.

Payload decisions, strict then radius-one (correct singleton / false singleton / empty / ambiguous):
- single: 0 / 0 / 0 / 40; 0 / 0 / 0 / 40
- shifted: 0 / 0 / 0 / 40; 0 / 0 / 0 / 40
- quadratic0: 6 / 0 / 0 / 34; 0 / 0 / 0 / 40
- linear0: 40 / 0 / 0 / 0; 0 / 0 / 0 / 40
- linear01: 40 / 0 / 0 / 0; 40 / 0 / 0 / 0
- linear0wrong: 0 / 40 / 0 / 0; 0 / 0 / 0 / 40
- linear01wrong: 0 / 0 / 40 / 0; 0 / 0 / 0 / 40
- linear01coherent: 0 / 40 / 0 / 0; 0 / 40 / 0 / 0
- shiftwrong: 0 / 0 / 40 / 0; 0 / 0 / 0 / 40
- quadraticPair: 40 / 0 / 0 / 0; 0 / 0 / 0 / 40

Single data leaves all 42 maps. The shifted companion reduces the family to seven maps for all 40 sources, never uniquely identifies the source. One quadratic witness is unique in six cases and twofold ambiguous in 34. One exact linear witness resolves all 40 but one corrupted witness gives 40 wrong unique strict payloads; radius one restores the generating payload while withholding every unique decision. Two exact linear witnesses preserve unique recovery at radius one, while one corrupted of the two causes strict rejection and radius-one twofold ambiguity in all 40. Coherently displaced witnesses still select the wrong singleton in all 40 at both radii. A separately shifted companion with a different map yields all 40 strict rejections, and radius one gives 40 ambiguous decisions: the generating map is absent in every case and the source payload appears in one due to an alternative compatible map. The quadratic pair uniquely resolves all 40 strictly, but admits two or three maps at radius one. This demonstrates concrete counterexamples to the assumption that an algebraically coherent external reference authenticates association.

## Grammar and worked example

**Srekuv** asserts exact companion shift compatibility with a present companion. **Srekem** requires a nonempty pilot set and zero pilot misses; **srekir** asserts exactly one pilot miss. **Srekol** identifies a matching first reference and **srekun** a mismatching last reference. **Srekash** is the identity coordinate map; **srekesh** is a nonidentity pure translation; **srekish** is nonunit slope.

Suppose q1(t)=t and q2(t)=t+1 in F7, the first linear coordinate witness at receiver coordinate zero is zero, and the diagnostic candidate family contains the identity and translation by one. Both map candidates explain the shift; only the identity matches the witness. **Zulkav srekem** and **zulkav srekesh** are true, but **zulkav varkor srekem srekesh** is false because neither candidate has both properties. **Zulvar srekuv** is true. A diagnostic family need not equal the strict fit family. For this association grammar, an empty candidate family or absence of both companion and references produces unknown outer scope; the primary vector alone is not association evidence.

Eight atoms, two binary operators, left-branch depths zero through two: 8,128,2,048 expressions, 16-fold per depth. Add eight unary and sixteen contradiction/excluded-middle controls, two scopes: 4,416 different syntactic structures. Across 24 environments, 105,984 bitset/direct comparisons, zero discrepancies and zero parsing round-trip failures; 8/8 malformed forms rejected. 80 distinct finite-suite truth profiles, not proof of 4,416 meanings. Grammar tested across both matching and contradictory reference contexts.

## Cross-medium and lexical validation

New prefix branch [76,64,64,80,80,80,80,80,80,i], i 0..63, encoded in digit pairs 9..17. All 4,948 inherited codes unchanged; 5,012 distinct prefix-free codes. Simulated acoustic sinusoids using quadrature detection and optical intensity bins using known framing and codebook each recovered all 50,128 digits, all 5,012 headwords and all 64 statements (348 grammar tokens) with zero errors. These are additional known-code wire checks, not the 5,840 scalar association captures. Speech and script unchanged; no physical acquisition or independent recovery of meanings.

## Fixed milestones, lore and next experiment

9/10 engineering checkpoints, 90%, no change from 079; no regression detected in tested inherited code and registry. Milestone 10 independent blind recovery remains open and untested. Sealed challenge assets and keys excluded. No universal optimality or convergence proved. Lirun and Mavi independently discover Undamakna in fictional lore and unify their respective planets; they ironically oppose each other in attempting to protect Earth.

Next: introduce uncertain pilot support sets and independent reference replication under explicitly bounded common-mode corruption. Determine whether mixed reference laws can separate correlated offset drift from actual source ambiguity without assuming independence; use withheld correct calibration for scoring only. Do not expose sealed independent test materials.

Reproduce via node research/Undamakna-080-Run.js using prior dictionary in the same directory. Results, logs and source archived together.

## New defined words

- **srekuv** — A second acquired polynomial is present and the selected affine coordinate map explains its declared unit-shift relation to the first.
- **srekem** — At least one modular reference response exists and every such response agrees with the selected coordinate map.
- **srekir** — Exactly one acquired modular reference response disagrees with its prediction under the selected coordinate map.
- **srekol** — The first acquired modular reference response exists and equals its prediction under the selected coordinate map.
- **srekun** — The last acquired modular reference response exists and differs from its prediction under the selected coordinate map.
- **srekash** — The selected affine coordinate map has both unit slope and zero offset.
- **srekesh** — The selected affine coordinate map is a nonidentity pure translation, with slope one and nonzero offset.
- **srekish** — The selected affine coordinate map has a slope other than one in the finite field.
- **alsrevan** — Shared reindexing premise: two acquired polynomial evaluation sequences use the same unknown affine coordinate map.
- **belsrevan** — Receiver-to-source coordinate direction: the declared interpretation of t as receiver coordinate and g(t) as source coordinate.
- **celsrevan** — Source-to-receiver inverse: affine map g inverse sending source coordinate s to a inverse times (s minus b), modulo seven.
- **delsrevan** — Receiver-indexed first response polynomial: q1(t) equals the source polynomial evaluated at g(t).
- **elsrevan** — Source-shifted companion polynomial: p2(s) is p1(s+1) with the displacement specified before reindexing.
- **felsrevan** — Receiver-indexed companion shift: q2(t) equals q1(t+a inverse) when both acquisitions share the affine map.
- **gelsrevan** — Shift conjugacy displacement: receiver increment a inverse corresponding to one unit of source increment.
- **helsrevan** — Slope displacement inversion: infer the map slope by taking the multiplicative inverse of a nonzero observed shift.
- **ilsrevan** — Offset cancellation in a shift contrast: the shared additive offset disappears when comparing g(t+d) and g(t).
- **jelsrevan** — Translation-rigid nonconstant polynomial function: no nonzero field translation preserves its entire seven-value vector.
- **kelsrevan** — Constant-response displacement degeneracy: every nonzero cyclic displacement fits a constant polynomial evaluation vector.
- **melsrevan** — Relative-map slope family: set of slopes consistent with a pair of complete response vectors and its unit-shift contract.
- **nelsrevan** — Relative-map offset freedom: every field offset remains feasible when only the same-map unit-shift relation is supplied.
- **pelsrevan** — Slope-conditioned map slice: seven affine maps having one specified nonzero slope.
- **qelsrevan** — Correct-map retention: generating affine coordinate map belongs to the admitted map family.
- **relsrevan** — Payload retention despite map exclusion: reconstructed source polynomial survives through another map although its generating map is absent.
- **alsrekav** — Modular reference law: externally stipulated function r(s) predicting a measured calibration response at a source coordinate.
- **belsrekav** — Reference sampling argument: receiver coordinate t at which a known reference function is queried.
- **celsrekav** — Linear coordinate witness: reference response equal to the source coordinate rather than an unknown polynomial value.
- **delsrekav** — Square-coordinate witness: modular reference response s squared, invariant under reflection about zero.
- **elsrekav** — Shifted square-coordinate witness: modular reference response (s−1) squared, invariant under reflection about one.
- **felsrekav** — Square reflection ambiguity: nonzero source coordinate s and its additive inverse give the same square witness.
- **gelsrekav** — Square zero exception: source coordinate zero is the only field value with square equal to zero.
- **helsrekav** — Paired square reference subtraction: difference s squared minus (s−1) squared equals 2s−1 in the field.
- **ilsrekav** — Paired-square coordinate solution: source coordinate equals the difference of the two squared references plus one, divided by two modulo seven.
- **jelsrekav** — One-tag slope-assisted calibration: one exact linear witness fixes offset when slope is already uniquely determined.
- **kelsrekav** — Two-tag slope-free calibration: linear witnesses at receiver coordinates zero and one fix offset and slope by subtraction without a companion.
- **melsrekav** — Reference-only error budget: permitted number of reference mismatches while requiring the companion relation exactly.
- **nelsrekav** — Companion-only rejection gate: discard a map if its shifted-pair relation fails regardless of the reference mismatch budget.
- **pelsrekav** — Reference equation residual: measured modular pilot value minus its predicted value at the mapped coordinate.
- **qelsrekav** — Reference-consistent offset intersection: offsets admitted simultaneously by all selected pilot constraints for one slope.
- **relsrekav** — Reference vacuity distinction: no acquired reference produces zero mismatch count but does not assert actual reference agreement.
- **alsreken** — Anchor-subset census: enumerate every subset of the seven evaluation coordinates as the tagged part of a mixed observation.
- **belsreken** — Subset mask identifier: sum of powers of two corresponding to selected tagged coordinate indices.
- **celsreken** — Tag-count design range: smallest and largest singleton-payload counts across all subsets of a fixed tag cardinality.
- **delsreken** — Tag-location sensitivity: two schedules with identical tag counts have unequal numbers of uniquely recoverable payloads.
- **elsreken** — Best singleton-yield schedule: tagged subset maximizing unique-payload count over the declared finite source census.
- **felsreken** — Worst singleton-yield schedule: tagged subset minimizing unique-payload count over the declared finite source census.
- **gelsreken** — Tag-budget guaranteed identifiability: every subset of the specified cardinality uniquely identifies every payload under exact complete data.
- **helsreken** — Anchor subset equivalence by affine action: one tagged subset can be transformed into the other by an invertible affine coordinate map.
- **ilsreken** — Mixed-signature ordered tag vector: values of selected coordinates listed in increasing coordinate index, not sorted by value.
- **jelsreken** — Mixed-signature complement histogram: multiplicities of values at precisely the coordinates outside the selected subset.
- **kelsreken** — Equal-budget yield spread: maximum minus minimum unique-payload count at one fixed tag cardinality.
- **melsreken** — Tag schedule census aggregate: summarize all tested subsets of one cardinality without extrapolating beyond the finite field.
- **nelsreken** — Map-to-payload projection: reconstruct canonical source coefficient vectors from the admitted affine maps and deduplicate them.
- **pelsreken** — Map-versus-payload ambiguity gap: difference between the number of admitted maps and the number of distinct reconstructed payloads.
- **qelsreken** — Inverse reindexing oracle: reconstruct source-ordered vectors under each proposed map and directly compare their unit-shift relation.
- **relsreken** — Relation-versus-reference diagnostic partition: categorize a candidate by exact companion compatibility and its reference mismatch count separately.
- **alsrekem** — No-reference paired-data control: acquire both originally related polynomials without a calibration witness.
- **belsrekem** — Single-polynomial map-ambiguity control: acquire only the reindexed first polynomial and no reference or companion.
- **celsrekem** — Single-reference substitution control: alter the acquired coordinate-zero linear witness by one modular unit.
- **delsrekem** — Two-reference partial corruption control: replace the coordinate-zero witness while leaving the coordinate-one witness unchanged.
- **elsrekem** — Coherently displaced reference control: render both linear witnesses using an affine map with the correct slope but offset incremented by one.
- **felsrekem** — Companion-only displaced acquisition control: render the shifted source polynomial using a map whose offset differs from the first map by one.
- **gelsrekem** — Pilot relation mismatch rescue ambiguity: two distinct maps remain when conflicting references each permit one mismatch under a fixed slope.
- **helsrekem** — Cross-calibration trust boundary: consistency of shared shift and pilot equations is conditional on the external reference law and actual acquisition association.
