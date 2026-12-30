# Undamakna 076 — Distinct observations, quorum and common-mode failure

30 December 2026 · Apesoft Canada · computational research · successor to verified 075.

## Lexical ledger and continuity

4,692 inherited active words + 64 defined base words − zero retired = 4,756 active (4,628 base, 128 lexicalized compounds). 135 unnumbered timing drafts remain excluded at the starting revision. Checked normalized headword and exact normalized definition against all inherited entries and all 135 drafts, no collisions. The scope of the new words is three report families and declared acquisition origins; not generic synonyms or independently proven universal meanings. Exact normalization is not proof that all possible meanings are disjoint. Existing division, zero, fractions, remainders, signed arithmetic, comparisons and undefined cases remain unchanged.

## Mathematical specification

Reuse four residues x in 0..6 and two check coordinates sum(x) mod 7 and sum((j+1)xj) mod 7. An acquired slot has a set of possible residues. An erased slot (null) places no constraint. Each report A,B,C yields a full candidate family F_i of payloads with at most one observed support miss. Its validity is conditional, as in 075. Report provenance is a declared origin identifier; copy relationships are given, not inferred. For any payload k, mask m_k gives its three membership bits, n_k counts those bits, and g_k counts distinct origins among supporting reports. Define four fusion families: union n>=1, labelled majority n>=2, distinct-origin quorum g>=2, unanimous n=3. Duplicates do not count as new origins. Distinct origin does not prove physical or statistical independence.

Proof: the generating payload is retained exactly when its actual mask meets the selected threshold. If the premise is met, every singleton coordinate projection is correct because the original belongs to the family. Majority equals the union of the three pairwise intersections; origin2 is a subset of majority, unanimous is a subset of majority, majority a subset of union. Unanimous is not necessarily a subset of origin2 when just one origin exists. Repeating an exact copy never enlarges any payload's distinct-origin set. Permuting labels together with origins leaves all four families unchanged. No selection rule recognizes truth in the absence of a justified retention premise.

## Test design

Hard controls: all 30 ordered pairs of distinct nonzero first-coordinate offsets from zero origin, forming alternative codewords with both checks recomputed. Six scenarios per offset pair: clean, one coherent alternate, two reports using the same alternate, two divergent alternates, all three using the same alternate, and a cloned coherent report. 180 labelled test rows, only 55 distinct received-support/provenance configurations (repeated hard controls explicitly not counted as independent observations). Each report exact six singleton supports, no erasures. With the minimum-distance-three code (072), every exact valid report yields a singleton F_i at radius one. The example with A=B=(1,0,0,0) and C=(0,0,0,0), origins [0,0,1], admits both under union, chooses the nonoriginal under majority, and is empty under origin quorum and unanimity. Giving A and B different declared origins without changing a single sample reverses the origin-quorum answer. All three exact reports carrying the same alternate are observationally indistinguishable from three honest copies of that alternate, absent further assumptions.

Fresh waves: fixed seed 76031, eight scenarios with 30 batches each. Each uses three labelled reports with one declared erased slot per actual acquisition. Seven indexed residue bins per slot and six intensity samples per bin; pulsed gain uniform [.55,.95), additive uniform noise [-.08,.08), threshold mean > .3. Each acquired position independently adds a decoy bin with chance .32. This is known framing, deliberately easy threshold classification. Clean and independent-single regimes use original payload, latter chooses one non-erased changed residue separately in each fresh acquisition. One-coherent uses one alternate valid codeword and two original reports. Two-common uses two identical alternates and one original; two-divergent two different alternatives and one original. All-common uses same alternate across all. Shared-loss changes the same two bins in each acquisition without changing its source codeword, subject to independently declared erasures. Cloned-coherent repeats exactly A as B (origin 0), with original C from origin 1. There are 240 fresh batches, 720 report labels, 690 actual acquisition origins (30 copied labels); 3,450 new known-position simulated captures and 690 absent opportunities; zero threshold extraction errors. Logs contain seven measured means per acquired position, declared rendered/extracted masks, and copy references. Six intensity samples per bin generated reproducibly by source; not separately retained as raw wave files. No physical acquisition or independent investigator.

## Results

Across 420 hard and fresh rows, independent prefix-residue recursion agrees with complete 2,401-codeword scanning for all 1,260 report computations (3,025,260 complete candidate trials, including rereads and declared hard repeats). All 1,680 independently constructed fusion-family comparisons, 1,680 truth-premise checks and 1,680 permutation comparisons agree. No wrong singleton coordinate under its corresponding truth-retention premise in any hard or fresh family. For all 60 copied hard/fresh rows, counterfactually giving A and B different origin tags changes the distinct-origin candidate set in 59. This isolates dependence on provenance rather than observations.

Hard results per group (30 rows each): clean all rules correct; one-coherent labelled and origin quorum 30 correct, union ambiguous, unanimous empty; two-common labelled and origin quorum 30 wrong; two-divergent all quorum/intersection empty; all-common all rules 30 wrong; cloned-coherent labelled majority 30 wrong, origin2 30 empty. Union is ambiguous in one-coherent, two-common, two-divergent and cloned-coherent. These are construction demonstrations, not measured failure probabilities.

Fresh results (correct singletons / wrong singletons / empty / ambiguous): union 0/0/0/240; labelled majority 50/41/16/133; origin2 51/40/41/108; unanimous 58/49/113/20. The labelled and origin quorum retained truth in 115/240 each (exactly when the premise held), the union in 207/240 and intersection 69/240. In one-coherent fresh group, majority and origin2 retained all 30 originals and selected 19 uniquely correct with no wrong singleton; unanimity retained just one, returning empty on the other 29. In two-common group majority returned 20 wrong singletons, no correct, and truth retained only five times. In all-common group majority returned 11 wrong singletons, unanimity 29 wrong. With cloned-coherent, naïve majority returned 3 wrong singleton and 27 ambiguous; origin quorum instead returned one correct, two wrong, 25 empty and two ambiguous. Thus deduplication helps detect some fake agreement but cannot guarantee correctness when both distinct origins admit an alternative under soft supports and the retention premise fails. Shared-loss led to 16 wrong unanimous singletons despite no explicit coherent codeword replacement. These are synthetic regime-specific outcomes, not estimates of real-world probability.

## Scoped grammar and worked examples

Extend the 075 outer family scope with eight candidate-local report-membership predicates. In declared union context, zulkav varkor vuzqem vuzmin means at least one same payload is admitted by both report A and B. In the hard two-divergent example A and B are different singleton alternate families; both zulkav vuzqem and zulkav vuzmin are true, but the conjunction under one existential scope is false. In the cloned hard majority example, zulvar vuzsol is true (every selected candidate has a supporting pair sharing an origin) while zulvar vuzpem is false (every selected candidate has two distinct supporting origins). On empty origin2 family both are unknown rather than vacuously true. This separates labelled agreement, independent-origin agreement, and actual truth.

Reuse classical pointwise prefix varkor, varkal, krevneg and outer zulvar/zulkav. No implicit mixing of candidate contexts. Eight atoms and two binary connectives generate 8,128,2048 unscoped left-branching forms at exact depths 0,1,2, multiplying by 16 per depth. With eight unary and sixteen contradiction/excluded-middle control forms, two outer scopes yield 4,416 unique tested structures. Bitset evaluator and independent direct Boolean candidate evaluator agree over eight contexts (five hard, three fresh), 35,328 evaluations, zero errors or round-trip failures, eight malformed inputs rejected. 33 distinct finite-suite truth profiles, not 4,416 distinct meanings. Deeper syntax is possible but untested. All 4,756 registered words and 64 distinct clauses encoded in the inherited prefix-free nine-digit wire alphabet; old codes unchanged and no prefix collisions. 44,400 digits per simulated acoustic and optical medium, zero errors. This is known-code decoding, not blind meaning recovery.

## Milestones and caveats

9/10 engineering milestones, 90%, unchanged (+0 percentage points). Independent blind recovery untested; no sealed answers/materials or investigators contacted. No regressions detected in the rerun subset; earlier milestones not exhaustively retested. Known framing, declared origins, support radius and modeled source changes are assumptions. Universal optimality and convergence remain research hypotheses or fictional premises. Preserve lore: unrelated Lirun and Mavi independently discover Undamakna and unify their planets, then conflict ironically over protecting Earth. No game development.

## Next experiment

Use independent challenge-response constraints from a separately generated observation rather than mere copies of a message. Compare randomized fresh constraints to reused constraints, and test common-mode substitution of both message and challenge. Do not equate consistency with authentication without a trust assumption. Keep independent blind protocol sealed.

## Verified additions

- **vuzqem** — Report-A membership predicate: current payload is in the radius-one family derived from designated report A.
- **vuzmin** — Report-B membership predicate: current payload is in the radius-one family derived from designated report B.
- **vuztor** — Report-C membership predicate: current payload is in the radius-one family derived from designated report C.
- **vuzsek** — Exactly-two-report membership predicate: current payload belongs to exactly two of the three labelled radius-one report families.
- **vuzpem** — Distinct-origin pair predicate: current payload is supported by at least two different declared acquisition origins.
- **vuzsol** — Repeated-origin pair predicate: current payload is supported by two labelled reports which share one declared acquisition origin.
- **vuzmur** — Unanimous report membership predicate: current payload is admitted by all three labelled report families.
- **vuzrel** — Single-report exclusivity predicate: current payload belongs to exactly one of three labelled report families.
- **avuzqem** — Three-report membership mask: three ordered bits indicating membership in the individual radius-one families A, B and C.
- **bvuzqem** — Report-support multiplicity: count the set bits of the three-report membership mask for a fixed candidate payload.
- **cvuzqem** — Acquisition-origin support multiplicity: count distinct declared acquisition-origin identifiers among reports admitting the same candidate.
- **dvuzqem** — Three-report union contract: admit any payload appearing in at least one of the three radius-one report families.
- **evuzqem** — Labelled majority contract: admit payloads appearing in at least two of the three labelled radius-one report families, whether or not origins differ.
- **fvuzqem** — Three-report intersection contract: admit only payloads appearing in all three individual radius-one report families.
- **gvuzqem** — Distinct-origin quorum contract: admit a payload only when at least two distinct declared origins have a report supporting it.
- **hvuzqem** — Union truth premise: the original payload is admitted by at least one report family, sufficient for retention by the report union.
- **ivuzqem** — Labelled quorum truth premise: the original payload is admitted by two or more labelled reports, sufficient for retention by the labelled majority family.
- **jvuzqem** — Origin quorum truth premise: two or more distinct declared acquisition origins admit the original payload, sufficient for retention by the distinct-origin family.
- **kvuzqem** — Intersection truth premise: every labelled report admits the original payload, necessary and sufficient for intersection retention.
- **lvuzqem** — Quorum premise shortfall: number of additional supporting labels required to bring a payload to the two-label admission threshold.
- **mvuzqem** — Origin quorum shortfall: number of additional distinct supporting origins required to bring a payload to the two-origin admission threshold.
- **nvuzqem** — Label-to-origin support contraction: labelled report count exceeds its count of distinct supporting origins for a fixed payload.
- **ovuzqem** — Clone-induced quorum admission: a payload enters labelled majority solely through duplicating one supporting acquisition origin.
- **pvuzqem** — Clone-induced false singleton: the labelled majority selects a unique nonoriginal payload, but removing the duplicate-support advantage does not select that same singleton.
- **qvuzqem** — Origin-aware abstention witness: distinct-origin quorum is empty when labelled majority returns a singleton due to a copied report.
- **rvuzqem** — Two-against-one rejection witness: two reports admit the original while one admits solely a coherently altered valid codeword, excluding the latter from labelled majority.
- **svuzqem** — Two-against-one wrong consensus: two reports admit only the same alternate codeword and one admits only the original, producing a uniquely wrong majority.
- **tvuzqem** — Divergent-alternate conflict: three reports each admit a different singleton payload, giving empty labelled majority and intersection.
- **uvuzqem** — Common-mode exact agreement trap: all three reports admit only the same nonoriginal valid codeword, making every fusion family the same wrong singleton.
- **vvuzqem** — Report duplication invariance: adding another exact copy of an acquisition changes no distinct-origin membership set.
- **wvuzqem** — Report label permutation covariance: permuting A, B and C permutes membership bits while preserving all symmetric fusion families if origin labels travel with reports.
- **xvuzqem** — Pair-supported candidate family: intersection of two specified individual report families before considering the third.
- **yvuzqem** — Majority union identity: union of the three pairwise family intersections equals the labelled majority candidate family.
- **zvuzqem** — Triple-intersection inclusion audit: verify every unanimously admitted payload also belongs to labelled majority and the report union.
- **avunvuzqem** — Origin-quorum inclusion audit: verify every payload admitted by two distinct origins is also admitted by two labelled reports.
- **bvunvuzqem** — Honest-report count: number of individual radius-one report families containing the generating payload, evaluated with withheld source truth for testing only.
- **cvunvuzqem** — Honest-origin count: number of distinct declared origins having at least one report family containing the generating payload, evaluated only against known generator truth.
- **dvunvuzqem** — Unavailable independent-origin quorum: the declared number of origins is smaller than the required two-origin threshold.
- **evunvuzqem** — Origin-tag trust assumption: metadata linking copies to their acquisition origins is externally supplied and not inferred from waveform agreement.
- **fvunvuzqem** — Physical-independence gap: different declared origins alone do not establish statistically independent errors or physically separate transmitters.
- **gvunvuzqem** — Correlated-source substitution: multiple generated reports carry the same altered complete valid codeword chosen once for the batch.
- **hvunvuzqem** — Divergent-source substitution: multiple generated reports carry different altered complete valid codewords, each distinct from the original.
- **ivunvuzqem** — Shared-bin loss intervention: replace the same two original residue bins in every acquisition report without changing its source payload.
- **jvunvuzqem** — Independent decoy realization: extraneous pulse bins sampled separately at each fresh acquired position, conditional on its emitted residue.
- **kvunvuzqem** — Declared repeat origin: two report labels point to the exact same stored acquisition instead of triggering a second measurement.
- **lvunvuzqem** — Distinct-capture accounting: count a physical-slot simulation once per acquisition origin even when it is referenced by multiple report labels.
- **mvunvuzqem** — Copied-report accounting: count report labels that refer to an already acquired origin, excluding them from new wave-capture totals.
- **nvunvuzqem** — Independent-erasure selection: choose each fresh report's absent coordinate by a separate random draw.
- **ovunvuzqem** — Quorum-conditional coordinate assertion: assert a coordinate only when its projection across the selected nonempty quorum family is a singleton.
- **pvunvuzqem** — Quorum-bound false assertion: a singleton coordinate from a quorum family differs from the original after its corresponding truth-retention premise fails.
- **qvunvuzqem** — Quorum truth audit: compare actual original membership in each fused family with its exact threshold predicate on individual memberships.
- **rvunvuzqem** — Fusion selective coverage: fraction of batches with exactly one candidate in a specified fused family.
- **svunvuzqem** — Fusion abstention conflict: a selected fusion family is empty and therefore emits neither payload nor coordinate assertions.
- **tvunvuzqem** — Fusion abstention ambiguity: a selected fusion family has multiple payloads, so a single whole-payload decision is withheld even if some coordinates are forced.
- **uvunvuzqem** — Fused correct-singleton gain: a fusion rule returns the original as its sole payload while every individual family is nonsingleton.
- **vvunvuzqem** — Fused false-singleton gain: a fusion rule selects one wrong payload while every individual family is nonsingleton.
- **wvunvuzqem** — Candidate-support histogram: counts of admissible payloads by zero, one, two or three supporting report labels.
- **xvunvuzqem** — Origin-support histogram: counts of candidate payloads by number of distinct declaring origins that admit them.
- **yvunvuzqem** — Quorum-lattice comparison: compare union, labelled majority, distinct-origin quorum and unanimous families on the identical observations without new captures.
- **zvunvuzqem** — Report-distance reconstruction audit: independently compute each candidate's support misses from prefix modular residues before counting report memberships.
- **avarnvuzqem** — Common-mode nonidentifiability example: a noiseless original alternate codeword and a noiseless coordinated replacement by that codeword have identical received reports.
- **bvarnvuzqem** — Pair-witness scoped disjunction: at least one admissible candidate satisfies one complete pairwise report-membership conjunction.
- **cvarnvuzqem** — Separate-report existential split: each of two reports has some admissible candidate but their pairwise intersection is empty.
- **dvarnvuzqem** — Origin-metadata counterfactual: hold all wave supports fixed while changing only the declared origin labels, then compare the distinct-origin quorum.
