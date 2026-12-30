# Undamakna 081 — Grouped reference correction under bounded correlated faults

30 December 2026 · Apesoft Canada · guided computational research · successor to verified 080.

## Ledger and continuity

5,012 inherited active words + 64 new defined base words − zero retired = 5,076 active (4,948 base and 128 lexicalized compounds). 176 separate timing drafts excluded. Exact spelling and normalized definition collision checks against the cumulative lexicon and drafts; no aliases or generated expressions counted. The definitions are specialized mathematical concepts, not a claim of 64 independently recovered meanings. Existing division, zero, fractions, remainders, signed arithmetic, comparisons and undefined cases are unchanged. The cumulative dictionary preserves every earlier code and classification.

## Mathematical specification

Continuing 080, a complete nonconstant cubic response and its exact shared unit-shift companion determine a nonzero affine slope a in F7. At fixed a, the remaining seven candidates g(t)=at+b differ in offset b. A reference group may contain several readings susceptible to one correlated failure. The strong three-group design is: (linear at t=0, linear at t=1); (square at t=0, shifted square at t=0); (square at t=0, square at t=1). Shifted square is (s−1)². The first group determines b; subtracting the second group's readings gives 2b−1; subtracting the third group's readings gives 2ab+a². Each is injective at known nonzero a. Thus the three-symbol group code has pairwise group Hamming distance three. The weak design replaces the last group by only square at zero, which can confuse b and −b.

For each reference reading, transmit a seven-bit support set of possible residues, using known bins. A candidate incurs one scalar miss per unsupported reading and one group miss if any reading in that acquired group is unsupported. A declared erased group is ignored, not treated as a zero. Require exact companion compatibility. Compare strict scalar radius zero, scalar radius one, and group radius one. The latter tolerates a coherent group substitution rather than just one scalar discrepancy. For hard singleton readings, two candidates cannot both be within e groups of an observation if 2e+s<d, where s is the declared number of group erasures and d the minimum group distance: after erasing s groups, their disagreement cannot exceed the sum of their two distances, at most 2e. This guarantee assumes accurate framing, correct slope, known reference functions and group membership, the stated corruption bound, and hard supports. Soft supports can fit two disagreeing predictions with zero misses; retention does not imply uniqueness. A payload family is a deduplicated projection of the map family, not an authenticity assertion.

## Exhaustive guided controls

Across six slopes and 126 unordered offset pairs, the strong design had distance three in all 126; weak had 18 pairs at distance two and 108 at distance three. For each design, enumerate 756 ordered coherent single-group substitutions. Strong group radius one uniquely recovers all 756; scalar radius one gives 144 correct singletons and 612 empty families. Weak group radius one yields 684 correct singletons and 72 ambiguous; scalar radius one yields 324 correct, 36 wrong and 396 empty. With one substituted group and another erased group, all 1,512 cases in each design retain truth but remain ambiguous. Pairwise union support masks admitted both candidate maps strictly in all 126 cases for each design. Weak counterexample: a=1, b=1 versus b=6 have identical square at zero; substitute the first reference group with the alternate, leaving the other groups genuine: both maps fit at group radius one. The code distance is a property of the declared grouping; physical independence is not established.

## Executed simulated waves

40 distinct nonconstant source payloads crossed with 11 paired regimes (440 rows); 8,560 seven-bin scalar support captures, including 693 multiresidue captures, zero extraction errors. Each bin uses six samples, gain in [.55,.95), bounded uniform noise in [−.08,.08), known framing, threshold ≥.3. Seed 81081; means and support masks saved, raw samples reproducible. Nominal signal errors and group substitutions were injected before acquisition. Alternative inverse-reindex oracle agrees on all 18,480 candidate profiles.

Group-radius-one payload decisions, correct singleton / wrong singleton / empty / ambiguous:
- clean: 40 / 0 / 0 / 0
- oneGroup: 40 / 0 / 0 / 0
- twoGroups: 0 / 40 / 0 / 0
- allGroups: 0 / 40 / 0 / 0
- faultErasure: 0 / 0 / 0 / 40
- cleanSoft: 36 / 0 / 0 / 4
- faultSoft: 37 / 0 / 0 / 3
- weakOne: 33 / 0 / 0 / 7
- weakClean: 40 / 0 / 0 / 0
- erasure: 40 / 0 / 0 / 0
- pairedSoft: 0 / 0 / 0 / 40

With one substitution, scalar-radius-one recovers only 9 of 40, rejects the remaining 31; group radius one recovers 40. Two substituted groups and all substituted groups each yield 40 wrong unique payloads with group radius one, outside the guarantee. One substituted and one erased group retains truth but leaves all 40 ambiguous. Soft clean and soft faulty scenarios leave four and three ambiguous respectively. Union masks intentionally support both maps, even strictly. These are paired simulations, not independent physical measurements or blind meaning recovery.

## Grammar and worked example

Eight group-evidence atoms (brankuv, brankem, brankir, brankol, brankun, brankash, brankesh, brankish) use existing prefix operators varkor (AND), varkal (OR), krevneg (NOT) and outer scope zulvar (all candidates), zulkav (some candidate). Absent group evidence or empty family returns unknown at outer scope. Erased groups are omitted when identifying first and last acquired groups. Scope requires one shared map for conjunction, rather than combining incompatible witnesses.

Take q1(t)=t and q2(t)=t+1, with diagnostic candidate offsets 0 and 1 at unit slope. Let group 1 contain a linear t=0 observation of 0, group 2 erased, group 3 a linear t=0 observation of 1. **Zulkav brankol** (some map fits first acquired group) and **zulkav brankun** (some map fits last acquired group) are individually true; **zulkav varkor brankol brankun** is false. **Zulvar brankem** is true because each map misses one group, and **zulvar brankish** is true because one group is erased. These contrast distinct witnesses with a joint witness.

Eight atoms, two binary connectives and eight right operands give 16-fold left-branching growth at each depth, 8, 128, 2,048 expressions at depths 0–2. Add eight unary and sixteen complement controls, then two outer scopes: 4,416 different syntactic structures, 26 evidence contexts, 114,816 direct vs bitset evaluations, zero mismatches and zero parse round-trip failures, eight malformed inputs rejected. 144 distinct finite-suite truth profiles, not 4,416 independent meanings. Generated phrases are not vocabulary entries.

## Cross-medium code checks

New branch [76,64,64,80,80,80,80,80,80,80,i] for i=0..63, pairs mapping to digits 9..17. All 5,012 old codes unchanged; 5,076 prefix-free codewords. Known-code simulated acoustic sine/cosine detector and optical intensity classifier each recovered all 51,884 digits, 5,076 headwords and 64 statements (348 grammar tokens), zero errors. Acoustic and optical tests are separate from the modular support simulation. No physical test, independent interpreter, or new speech/script rules.

## Fixed milestones and next experiment

9/10, 90%, unchanged from 080. Milestone 10 independent blind meaning recovery remains untested; sealed investigator materials and keys untouched and excluded. No universal decipherability, optimality or convergence proved. In fictional lore, the unrelated Lirun and Mavi independently discover Undamakna, unify their planets and ironically fight over protecting Earth.

Next: optimize the number of scalar references per group at fixed hard group-distance bound, compare weak and mixed groups under soft supports and uncertain group membership. Test whether the lower-cost design can distinguish true ambiguity from corrupted group association without presuming independence.

Reproduce with node research/Undamakna-081-Run.js. The previous dictionary is a required dependency, and the numbered logs and results are preserved.

## New defined words

- **brankuv** — At least one modular reference group is acquired and every acquired group is compatible with the selected coordinate map.
- **brankem** — Exactly one acquired modular reference group contains at least one unsupported predicted residue for the selected map.
- **brankir** — At least two acquired modular reference groups contain unsupported predicted residues for the selected map.
- **brankol** — The first nonerased modular reference group exists and every prediction in that group belongs to its measured support.
- **brankun** — The last nonerased modular reference group exists and every prediction in that group belongs to its measured support.
- **brankash** — Some acquired modular reference group contains both a supported and an unsupported prediction for the same map.
- **brankesh** — Some acquired nonempty modular reference group has no supported prediction for the selected map.
- **brankish** — Exactly one declared modular reference group is explicitly erased rather than acquired.
- **albraven** — Reference correlation unit: nominated group of scalar measurements charged as a single fault domain in a coordinate calibration model.
- **belbraven** — Group-indexed reference signature: ordered list of scalar outputs predicted for each reference correlation unit at a nominated affine map.
- **celbraven** — Conditional offset code: map each possible offset to its entire group-indexed reference signature at one fixed slope.
- **delbraven** — Scalar reference Hamming discrepancy: count unsupported individual predicted residues across acquired groups.
- **elbraven** — Reference-domain Hamming discrepancy: count acquired groups containing one or more unsupported predictions irrespective of their scalar count.
- **felbraven** — Within-group scalar multiplicity: number of acquired scalar positions belonging to a specified nonerased group.
- **gelbraven** — Group discrepancy indicator: one when a present reference group has any unsupported prediction and zero otherwise.
- **helbraven** — Within-group mismatch indicator vector: ordered Boolean mask of all unsupported predictions in a particular acquired group.
- **ilbraven** — Cross-domain discrepancy indicator vector: ordered indicators over nonerased groups, retaining group identities.
- **jelbraven** — Group erasure mask: set of declared reference groups with no received scalar positions at all.
- **kelbraven** — Group-to-scalar discrepancy bound: group mismatch count cannot exceed scalar mismatch count for nonempty groups.
- **melbraven** — Uniform domain-size discrepancy bound: scalar mismatch count is at most the maximum acquired group size times group mismatch count.
- **nelbraven** — Group-budget relaxation: permit any scalar discrepancies within up to a prescribed number of correlation units.
- **pelbraven** — Reading-budget restriction: require at most a prescribed number of scalar discrepancies irrespective of their group distribution.
- **qelbraven** — Budget-family inclusion at equal radius: any map satisfying scalar discrepancy at most e satisfies group discrepancy at most e.
- **relbraven** — Group-fault premise: at most e acquired reference groups are faulty and every other acquired support contains its generating prediction.
- **albraken** — Injective group map: at fixed slope, distinct offsets generate distinct complete hard signatures within one reference group.
- **belbraken** — Noninjective group pair: two different offsets generate identical hard signatures in a nominated reference group.
- **celbraken** — Group signature distance: count group indices at which two hard reference signature vectors differ in any scalar coordinate.
- **delbraken** — Minimum grouped reference distance: minimum group signature distance over all distinct offsets at a chosen slope.
- **elbraken** — Slope-uniform grouped distance: minimum of the fixed-slope grouped reference distances over all six allowed slopes.
- **felbraken** — Pairwise grouped distance spectrum: frequency of each group distance over the declared unordered offset pairs and slopes.
- **gelbraken** — Three-unit injective design: three calibration groups each separately identify the offset at the given slope.
- **helbraken** — Weak third-group design: linear pair and shifted-square pair remain injective while the third group contains only the zero-coordinate square.
- **ilbraken** — Same-law two-coordinate square contrast: difference of square evaluations at t=1 and t=0 equals twice a times b plus a squared.
- **jelbraken** — Same-law square offset inversion: recover b by subtracting a squared from the two-coordinate square difference and dividing by twice nonzero a in F7.
- **kelbraken** — Grouped correction radius guarantee: hard group distance d admits at most one candidate within e group discrepancies after s whole-group erasures if 2e+s is below d.
- **melbraken** — Group fault plus erasure boundary: one erroneous group and one absent group lie outside guaranteed unique correction for distance three.
- **nelbraken** — Grouped source retention theorem: the generating map remains admitted whenever the actual unsupported-group count is within the declared cap and slope relation holds.
- **pelbraken** — Distance-two correction counterexample: one group error can make two offsets equally compatible when their signatures differ in precisely two groups.
- **qelbraken** — Hard equal-budget divergence: two policies using the same numerical radius admit different map families because one counts readings and the other groups.
- **relbraken** — Group-distance proof witness: pair of distinct offsets and their differing group index set, certifying an upper bound on minimum grouped distance.
- **albravem** — Residue support mask: seven-bit representation of a measured set of admissible scalar response values.
- **belbravem** — Reference support membership predicate: a predicted residue is compatible when its bit is active in the measured support mask.
- **celbravem** — Singleton reference support: measured admissible set containing precisely one residue.
- **delbravem** — Multiresidue reference support: measured admissible set containing at least two different residues.
- **elbravem** — Paired-signature union support: each reference position permits the residues predicted by either of two selected maps.
- **felbravem** — Soft common-fit witness: two different candidate maps both satisfy all acquired set-valued pilot supports.
- **gelbravem** — Soft ambiguity despite hard distance: distinct hard signatures can both fit a common support vector even when all groups are injective.
- **helbravem** — Support widening relation: every residue admitted before widening remains admitted at the same scalar position afterward.
- **ilbravem** — Group-radius monotonicity under widening: enlarging corresponding support sets cannot remove any admitted map when the companion relation and erasures are unchanged.
- **jelbravem** — Unreported group distinction: an erased group is absent, not a group whose measured support is empty at every position.
- **kelbravem** — Partial within-group fit: some but not all scalar predictions of a candidate in one acquired unit lie in measured supports.
- **melbravem** — Complete within-group rejection: every scalar prediction of a candidate in a specified nonempty acquired unit is unsupported.
- **nelbravem** — Group-compatible offset family: candidate offsets satisfying the companion relation and the chosen limit on incompatible groups.
- **pelbravem** — Per-reading-compatible offset family: candidate offsets satisfying the companion relation and the chosen limit on unsupported scalar responses.
- **qelbravem** — Group-radius ambiguity preservation: retain multiple map candidates rather than break a tie using unstipulated scalar penalties.
- **relbravem** — Soft extraction error: detected residue support mask differs from the rendered set of active residue bins.
- **albravun** — Single-domain coherent substitution control: generate all measurements within one reference group using an alternate offset while other groups use the generating offset.
- **belbravun** — Two-domain coherent substitution control: generate two distinct reference groups using the same alternate offset.
- **celbravun** — Complete common-mode reference displacement control: every reference correlation unit follows the same alternate offset while the data follow the generating map.
- **delbravun** — Domain-fault and omission control: replace one reference group by an alternate signature and erase a different reference group.
- **elbravun** — Random support decoy control: add a uniformly selected different residue to each rendered acquired reference support.
- **felbravun** — Weak-design single-domain corruption control: inject an alternate offset into one of the two injective units of the weak third-group design.
- **gelbravun** — Grouped oracle diagnostic comparison: compare receiver-index profiles against independently inverse-reindexed source-coordinate evaluations and per-group support membership.
- **helbravun** — Correlated-reference authenticity limit: agreement of any number of units cannot establish generating-source association when their shared error policy is unconstrained.
