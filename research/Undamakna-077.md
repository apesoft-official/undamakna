# Undamakna 077 — Fresh modular probes and the trust boundary

30 December 2026 · Apesoft Canada · computational research · successor to verified 076.

## Lexical ledger and continuity

4,756 inherited active words + 64 defined base words − zero retired = 4,820 active (4,692 base, 128 lexicalized compounds). 147 unnumbered timing drafts excluded at the starting revision. New spellings and normalized exact definitions checked against all inherited entries and all drafts: zero collisions. Specialized mathematical terms are not claimed to have independently recovered meanings. Exact normalization does not prove semantic disjointness. Existing division, zero, fractions, remainders, undefined cases, signed arithmetic and comparisons unchanged.

## Mathematical specification

The payload x is a four-vector over the seven-element field. The 076 two-check prime code and radius-one support family are retained. In addition to message evidence, separately acquire the scalar response r = a·x mod 7 for each of three supplied coefficient rows a. The known detector provides a support set S_j of possible responses. Keep a candidate q in the inherited family F only when each a_j·q belongs to S_j. This is a consistency filter, not an authentication method. Row values and framing are supplied, not discovered. In a physical implementation the response would require independently justified association with the intended signal source.

For a fixed nonzero difference d = y−x, equal exact responses occur exactly when a·d=0. Pick any nonzero coordinate of d. For every combination of the other three coefficients, the inverse of that coordinate gives exactly one matching pivot coefficient. Thus 343 of 2,401 rows collide and 2,058 separate. One uniform row drawn after the alternate is fixed has collision probability 1/7. Two and three independently uniform rows have 1/49 and 1/343 respectively; three copies or nonzero multiples of a single row have 1/7, not 1/343. These are conditional mathematical probabilities, not measured security or decipherability. A difference chosen after observing the three rows can always lie in their nullspace: rank is at most three on four coordinates. Rank r with consistent exact responses gives 7^(4−r) payloads before message constraints; if augmented rank exceeds r the exact-response fiber is empty. No response-only singleton from three exact rows is possible.

The filtered family is a subset of F. It contains the original if and only if the original belongs to F and fits all three supports. Under that premise singleton selection is correct. Relaxing any support cannot shrink the filtered family. Empty support annihilates a required intersection; full support is neutral. The original may be excluded before probing or by a wrong response. Counterexample: when both message candidates are possible, responding from the alternate makes its responses perfectly consistent with an alternative origin.

## Experiment design

Exhaustively evaluate 2,400 nonzero difference vectors against 2,401 coefficient rows. Then generate 40 paired source configurations with seed 77031. Each x and distinct y is encoded by the original 076 six-coordinate code. Render one report of each, with a random erased slot per report and decoy probability .25 per acquired slot. Each support bin is simulated by six intensity samples, active gain uniformly [.55,.95), additive noise uniform [-.08,.08), threshold mean > .3. All 80 base acquisitions (five measured slots each, 400 simulated captures and 80 absent slots) are reused across eight regimes, rather than counted eight times.

For each pair generate three fresh pseudorandom coefficient rows. The eight regimes reuse the paired base evidence: fresh trusted responses, repeated first row, first row plus nonzero multiples 2 and 3, rows constructed orthogonal to the known difference, all responses from the alternate, first response replaced by a distinct residue, three true responses each with one decoy residue, and original responses against the alternate report family alone. All response supports independently rendered using the same known detector: 320 paired regime trials, 960 response-wave captures, 1,360 actual simulated captures total. The 320 trials share only 40 generated source pairs; these are not 320 independent message observations. Raw sample means and rendered/decoded masks archived; raw sample values reproducible from the seed. No actual acoustic/optical hardware, no physical measurements, no investigator.

## Results

Exhaustive 5,762,400 dot-product comparisons: every nonzero difference has exactly 343 orthogonal rows, zero errors. All 80 independently generated base-family comparisons agree (192,080 exhaustive candidate trials), all 320 repeated-addition response-filter checks and 320 retention-premise checks agree. All 280 exact response-fiber cardinality checks agree with rank/augmented rank. Zero threshold extraction errors and no false singleton under the true-retention premise. All seven paired invariants passed for all 40 pairs: relaxed supports preserve fresh candidates; scaled and repeated responses admit identical candidates; fresh is contained in repeated; both specified candidates survive orthogonal probes; zero row returns zero; empty support admits none; full support is neutral.

The eight regimes report unique correct / wrong unique / empty / ambiguous:
- fresh: 39 / 0 / 0 / 1. Alternate survives 0 of 40; original retained 40 of 40.
- reused: 12 / 0 / 0 / 28. Alternate survives 7 of 40; original retained 40 of 40.
- scaled: 12 / 0 / 0 / 28. Alternate survives 7 of 40; original retained 40 of 40.
- orthogonal: 0 / 0 / 0 / 40. Alternate survives 40 of 40; original retained 40 of 40.
- substituted: 0 / 40 / 0 / 0. Alternate survives 40 of 40; original retained 0 of 40.
- corrupted: 0 / 3 / 37 / 0. Alternate survives 1 of 40; original retained 0 of 40.
- soft: 28 / 0 / 0 / 12. Alternate survives 1 of 40; original retained 40 of 40.
- excluded: 1 / 0 / 39 / 0. Alternate survives 0 of 40; original retained 1 of 40.

Fresh trusted observations uniquely resolve 39 of 40, versus 12 of 40 on repeated or scaled probes. Three fresh rows retain at least 7 payloads without message constraints, and up to 49 in this suite. Orthogonal rows leave both specified candidates in every case even when rank is three. Substituted responses choose the wrong candidate uniquely in all 40 examples. Corrupting one scalar response yields 3 false unique and 37 empty. The alternate-only base-family control still admits the original once due to soft supports; original responses cannot restore the original in the other 39. Soft response decoys reduce unique correct to 28. This quantifies failure of consistency-based trust as well as improvement from fresh observations. It is not a measured probability of real-world failure.

## Scoped grammar and worked example

Eight candidate-local prime-probe predicates extend the 076 family-scope grammar. In a declared base-family context, qezvaf, qezvem and qezvir indicate fit to probes one through three. qezvash means the candidate fits all three. For F consisting of (1,0,0,0) and (0,1,0,0), with first three standard basis rows and exact all-zero response supports, zulkav qezvaf and zulkav qezvem are both true but zulkav varkor qezvaf qezvem is false. Each of the two individual statements has a witness, but not the same witness. In an empty family, every outer-scoped claim is unknown, not vacuously true. In the filtered family, qezvash is tautologically satisfied on each remaining candidate but this does not authenticate the source.

Reuse pointwise prefix varkor, varkal, krevneg and outer zulvar/zulkav. Eight atoms and two binary operators give 8, 128 and 2,048 left-branching expressions at exact depths zero, one and two, scaling by 16 per layer. With eight unary and sixteen contradiction/excluded-middle controls, two scopes generate 4,416 distinct tested syntax structures. Twenty contexts: four constructed and base/filtered contexts for eight simulated regimes. Independent direct Boolean and bitset evaluation agree on 88,320 evaluations, all parse/reprint exactly, eight malformed clauses rejected. There are 38 distinct finite-suite truth profiles, not 4,416 independent meanings. Deeper syntax remains untested.

Extend the inherited prefix-free digit tree with a reserved branch, preserve all 4,756 old codewords, and encode all 4,820 active words plus 64 distinct clauses. Both known-framing sampled acoustic and optical simulations independently decoded 45,584 digits without errors; all words and clauses recovered. This is known-code transport, not pronunciation or independent meaning recovery.

## Milestones, limitations and lore

9/10 engineering milestones, 90%, unchanged (+0 percentage points). Independent blind recovery untested; no sealed answers or materials transmitted, no investigators exposed. No regressions in the rerun subset; earlier checkpoints were not exhaustively retested. The exact probability formulas assume independently uniform rows and an alternate fixed in advance, correct response-to-row alignment and trusted original-response generation. The actual seeded simulations use known framing and deliberately easy support extraction. They do not test cryptographic authentication, adversarial physical conditions or universal convergence. Preserve lore: the unrelated Lirun and Mavi independently discover Undamakna and unify their planets, then conflict ironically over protecting Earth. Universal optimality and convergence are hypotheses or fictional premises; no game changes.

## Next experiment

Increase row count to four or more and test rank-adaptive selection and withholding decisions under inconsistent or jointly substituted responses. Distinguish full rank from trust and from physical provenance; retain sealed blind protocol.

## Verified additions

- **qezvaf** — First prime-probe fit predicate: a payload's dot product with row one over the seven-element field belongs to measured response support one.
- **qezvem** — Second prime-probe fit predicate: a payload's dot product with row two over the seven-element field belongs to measured response support two.
- **qezvir** — Third prime-probe fit predicate: a payload's dot product with row three over the seven-element field belongs to measured response support three.
- **qezvol** — Exactly-one prime-probe fit predicate: the payload satisfies precisely one of the three measured modular response supports.
- **qezvun** — Exactly-two prime-probe fit predicate: the payload satisfies precisely two of the three measured modular response supports.
- **qezvash** — Triple prime-probe fit predicate: the payload satisfies all three measured modular response supports.
- **qezvesh** — Zero prime-probe fit predicate: the payload satisfies none of the three measured modular response supports.
- **qezvish** — Isolated first-probe discrepancy predicate: the payload fails response support one but satisfies response supports two and three.
- **aqezvok** — Prime-probe coefficient row: four explicitly ordered residues modulo seven defining a homogeneous scalar response on the four-residue payload.
- **bqezvok** — Prime-probe scalar response: sum of four coordinatewise coefficient-payload products reduced to its least nonnegative residue modulo seven.
- **cqezvok** — Prime-probe response support: seven-bit set of scalar response residues admitted by the known-position detector for one coefficient row.
- **dqezvok** — Prime-probe acceptance signature: ordered three-bit vector recording membership of the three calculated residues in their respective measured supports.
- **eqezvok** — Prime-probe response miss count: number of zero bits in the ordered three-probe acceptance signature.
- **fqezvok** — Prime-probe filtered family: intersection of the inherited message candidate family with the three response-support constraints.
- **gqezvok** — Prime-probe unconstrained-message fiber: all four-residue payloads satisfying the three response supports before intersecting message evidence.
- **hqezvok** — Prime-probe truth-retention premise: the generating payload belongs to the inherited family and satisfies all three response supports.
- **iqezvok** — Prime-probe response-only truth premise: the generating payload satisfies the three response supports regardless of membership in the inherited message family.
- **jqezvok** — Prime-probe base-exclusion barrier: filtering cannot restore a payload already absent from the inherited message family.
- **kqezvok** — Prime-probe conditional singleton theorem: if the truth-retention premise holds and the filtered family has cardinality one, its element is the generating payload.
- **lqezvok** — Prime-probe empty intersection report: no payload simultaneously satisfies the inherited candidate membership and all measured response supports.
- **mqezvok** — Prime-probe response-only ambiguity report: the unconstrained-message fiber contains multiple payloads even if the filtered family is singleton.
- **nqezvok** — Prime-probe reduction cardinality: inherited family cardinality minus filtered family cardinality.
- **oqezvok** — Prime-probe candidate survival fraction: filtered cardinality divided by positive inherited family cardinality, undefined for an empty inherited family.
- **pqezvok** — Prime-probe relative difference vector: coordinatewise alternate payload minus generating payload modulo seven.
- **qqezvok** — Prime-probe collision condition: a coefficient row has vanishing modular dot product with a specified nonzero payload difference.
- **rqezvok** — Prime-probe distinguishing condition: a coefficient row has nonzero modular dot product with a specified nonzero payload difference.
- **sqezvok** — Prime-probe orthogonal-row count: cardinality 343 of coefficient rows satisfying the collision condition for any fixed nonzero four-residue difference.
- **tqezvok** — Prime-probe separating-row count: cardinality 2058 of coefficient rows with nonzero response difference for a fixed nonzero four-residue difference.
- **uqezvok** — Prime-probe zero-row degeneracy: the four coefficients are all zero, making every payload yield scalar response zero.
- **vqezvok** — Prime-probe nonzero-pivot coordinate: a coordinate selected from a nonzero difference to solve its single linear orthogonality equation.
- **wqezvok** — Prime-probe orthogonality completion: choose three coefficients freely and solve the fourth via the inverse of the nonzero difference pivot.
- **xqezvok** — Prime-probe fixed-alternate survival law: one uniform coefficient row, drawn after a nonzero difference is fixed, matches both exact correct responses with probability one seventh.
- **yqezvok** — Prime-probe two-draw survival law: two mutually independent uniform coefficient rows drawn after a nonzero difference is fixed both collide with probability one forty-ninth.
- **zqezvok** — Prime-probe three-draw survival law: three mutually independent uniform coefficient rows drawn after a nonzero difference is fixed all collide with probability one three-hundred-forty-third.
- **alqezvok** — Prime-probe repeated-row experiment: acquire three response measurements of one identical coefficient row, without claiming three independent algebraic constraints.
- **blqezvok** — Prime-probe proportional-row experiment: query a row and its nonzero scalar multiples two and three modulo seven.
- **clqezvok** — Prime-probe fixed-alternate repeat survival law: exact responses to any number of copies or nonzero scalar multiples of one uniform row collide with probability one seventh.
- **dlqezvok** — Prime-probe adaptive collision selection: construct each coefficient row in the orthogonal subspace of an already chosen nonzero payload difference.
- **elqezvok** — Prime-probe post-query ambiguity selection: choose a nonzero difference from the null space of the observed coefficient matrix after the rows are known.
- **flqezvok** — Prime-probe row rank: dimension of the span of the three coefficient rows over the seven-element field.
- **glqezvok** — Prime-probe augmented rank: rank over the seven-element field of the three coefficient rows with one exact response column appended.
- **hlqezvok** — Prime-probe exact inconsistency criterion: augmented rank exceeds coefficient rank, hence no payload satisfies all three exact responses.
- **ilqezvok** — Prime-probe exact fiber size: 7 raised to the exponent (4 minus coefficient rank) when augmented rank equals coefficient rank, otherwise zero.
- **jlqezvok** — Prime-probe full-rank shortfall: a three-row coefficient matrix on four coordinates has rank at most three, so consistent exact probe evidence alone cannot yield a singleton.
- **klqezvok** — Prime-probe scaled-response coherence: the two exact responses to a row and its nonzero multiple are related by the same scalar modulo seven.
- **llqezvok** — Prime-probe repeated-response disagreement: at least two exact results of identical coefficient rows carry different residues.
- **mlqezvok** — Prime-probe support relaxation: replace one singleton response support by a superset while retaining every other constraint.
- **nlqezvok** — Prime-probe relaxation monotonicity: expanding one or more response supports cannot remove a previously admitted filtered candidate.
- **olqezvok** — Prime-probe full-support neutrality: support containing all seven residues imposes no constraint on a payload for its matched row.
- **plqezvok** — Prime-probe empty-support annihilation: an empty support for any required response makes the filtered family empty.
- **qlqezvok** — Prime-probe wrong-source response: scalar response generated from a designated alternate rather than the generating payload, for the same coefficient row.
- **rlqezvok** — Prime-probe common-source substitution counterexample: all response residues generated from the alternate while the inherited candidate family admits both original and alternate.
- **slqezvok** — Prime-probe first-response replacement control: change the first exact scalar response to a different residue while leaving the second and third correct.
- **tlqezvok** — Prime-probe paired-decoy support control: add one distinct decoy residue to each correct scalar response without removing the correct residue.
- **ulqezvok** — Prime-probe base-withheld control: use the alternate report's family alone while separately acquiring original-payload responses.
- **vlqezvok** — Prime-probe paired-regime comparison: hold the source pair and both measured message reports fixed while changing only the challenge strategy or response condition.
- **wlqezvok** — Prime-probe base-wave acquisition count: count non-erased measured codeword slots of the two separately rendered message reports once per source pair.
- **xlqezvok** — Prime-probe response-wave acquisition count: count each separately rendered scalar-response support across tested regimes, excluding reused base reports.
- **ylqezvok** — Prime-probe absent-base-slot count: count declared unacquired message coordinates, separately from measured base-wave acquisitions.
- **zlqezvok** — Prime-probe response detector error: measured seven-bit scalar-response support differs from its rendered support mask.
- **arqezvok** — Prime-probe exhaustive difference audit: enumerate all 2400 nonzero differences against every one of the 2401 coefficient rows and count zero dot products.
- **brqezvok** — Prime-probe repeated-addition oracle: evaluate scalar residues by adding each payload coordinate its coefficient number of times, then test support membership.
- **crqezvok** — Prime-probe rank enumeration audit: compare exact response-only fiber cardinality from exhaustive search with the coefficient and augmented rank formula.
- **drqezvok** — Prime-probe trust boundary: exact response compatibility is evidence about the responding payload only; distinguishing the intended sender requires an additional justified premise.
