# Undamakna 073 — Mixed erasure and substitution, and the cost of invalid observations

30 December 2026 · Apesoft Canada · computational research · successor to verified 072.

## Ledger

4,500 inherited active headwords, 64 new defined base words, zero retirements, 4,564 active (4,436 base and 128 lexicalized compounds). Checked normalized spelling and gloss uniqueness against all 4,500 inherited definitions and 99 unregistered drafts. No spelling or exact normalized-gloss collision; operational distinctions are scoped to the six-coordinate mathematical model. No spelling aliases, drafts or generated phrases credited. Existing division, zero, negative quantities, reduced fractions, remainders, undefined cases and comparisons remain intact. The general error-and-erasure bound already exists as elshar; it is not a new word. This increment specifies and tests the bound and related distinct scoped concepts, not a reinvention of it.

## Formal model and proof

Use the 072 four-data and two-check code. For payload x=(x0,x1,x2,x3) over q residues, code(x)=(x0,x1,x2,x3,sum(xj) mod q,sum((j+1)xj) mod q). q7 has minimum Hamming distance 3, q8 distance 2. Assume known coordinate identity, order, alphabet, declared missing locations and exact hard received values except for at most t substitutions. Removing e coordinates reduces any pair distance by at most e. If two full codewords can explain the same retained vector within t substitutions each, triangle inequality gives original distance at most 2t+e. Hence if 2t+e<d, where d is the original minimum distance, at most one original payload is compatible. Existence additionally requires the transmitted codeword and true corruptions satisfy the assumptions. The guarantee is sufficient, not necessary for a particular received word. It is not authentication, not a probability and not semantic decipherment.

With q7, every four retained positions identify a unique full payload; exactly three retained positions give seven possible payloads per attainable vector. The rank statement follows because every four-coordinate projection is injective on a four-dimensional field space, so its rows are independent; any subset of three rows is independent. q8's nonunit differences can leave a nontrivial invisible kernel. Every projected image fiber of this additive code has the same cardinality as its kernel because translations identify any nonempty fiber with that kernel, including over the ring.

## Exact hard-symbol experiment

Enumerate all 42 masks of 0–3 erasures, all offsets with 0–2 nonzero substitutions on retained positions of the zero codeword, and decode at caps 0 and 1 by reverse projected index, compared with a full scan of all codewords. Translation equivariance extends zero-origin outcomes to any payload. The exact experiment evaluated 18,156 q7 and 24,318 q8 mask/offset/cap combinations; zero oracle differences. Additionally exhaustively tested every origin for in-bound patterns with actual substitution count equal to the decoder cap: 139,258 q7 cases, 28,672 q8 cases, no errors. This includes q7 2,401 clean, 86,436 one-substitution, 14,406 one-erasure, and 36,015 two-erasure cases at the appropriate caps; q8 4,096 clean and 24,576 one-erasure cases. Clean inputs decoded at excess radius were tested separately at zero origin; not conflated with the full-origin tally.

For q7 mask classes by e=0,1,2,3: projected minimum difference weights are 3,2,1,0; kernel cardinalities 1,1,1,7 for each mask in its class. q8: one erasure gives five masks with floor 1 and one with floor 2; all have kernel size one. Of fifteen two-erasure masks, eleven have unique erasure-only recovery, three have two-payload fibers and one has four. Among twenty three-erasure masks, nineteen have eight-payload fibers, one has sixteen. Exact mask-specific spectra and witnesses are in Results.json.

Boundary counterexample: q7 erase coordinate 0 of all-zero codeword, receive remaining values (1,0,0,0,0) where coordinate 1 changed. Radius-one family has five payloads, including original zero and (3,1,3,0). All 180 q7 one-erasure/one-substitution offsets at cap one were ambiguous; all 210 q8 corresponding offsets also ambiguous. Understating the error cap to zero with two q7 erasures and one substitution produces a wrong singleton in all 360 zero-origin offsets. Two q7 erasures with zero substitutions have a unique correct payload at cap zero for all fifteen masks, but all fifteen are ambiguous if an extra substitution is permitted. This is a concrete cost of overly broad allowances. Three q7 erasures cannot yield a unique full payload even without substitution, although some individual coordinates can be known. Full offset results include refusal, ambiguity and false uniqueness, not only successes.

## Paired simulated pulse-support experiment

Seed 73031. Use 160 new batches, twenty each of clean, one-error, erase1data, erase2mixed, erase2checks, mixed, erase3, observed-invalid. Payload and emitted data labels lie in 0..6. Each batch has four common data positions plus two separately acquired check positions per modulus. Simulate only observed slots: of 1,280 physical-slot opportunities, 270 skipped due to known erasure; 1,010 acquired symbol observations including twenty deliberately invalid ones. Each acquisition has two or three pulse captures. Actually rendered 2,530 captures; threshold extraction agrees with the exact support oracle for every capture, valid emitted identities always retained. Invalid case renders a one-sample pulse per capture, below the calibrated allowed widths 2..4, so support is empty. This is observed invalid evidence, not an omitted acquisition.

In the mixed regime exactly one data symbol is substituted and another data or check coordinate erased. We keep check values bound to the original payload; coherent replacement remains an unresolved intent problem from 072. q7 drops label seven from its support set; q8 retains it. Branch check observations are generated independently, so modulus and acquisition noise are confounded. Apply four candidate rules: strict (zero observed misses), total1 (at most one), total2 (at most two), emptyAsMissing (incorrectly collapses empty observed sets into null then applies zero remaining mismatch allowance). A null contributes no constraint; observed empty contributes one mismatch for every possible payload. Support sets are not probabilities. Record complete families and projections of all six coordinates, including erased checks. Full scan vs independent residue recursion agree on 1,280 comparisons (4,158,080 full-scan candidate trials); all 960 nested-family tests pass.

With one erased data and no substitution, strict q7 and q8 each retain all twenty original payloads and uniquely recover ten of twenty missing data coordinates. At total1 q7 recovers eight and q8 zero, although every original is retained; this is a guided soft-support comparison, not an advantage proof. With one data and one check missing, both strict branches retain all twenty originals and uniquely recover twenty of forty erased positions. With both checks missing, strict q7 uniquely recovers eighteen of forty missing check coordinates and q8 seventeen. In all 60 two-/one-erasure clean batches per branch all original payloads survive under strict. The two-erasure regimes return zero unique erased positions under radius one. With one substituted data and one erasure: strict q7 retains only four original payloads, gives three wrong whole-payload singletons and eight false unique data coordinates; q8 retains four with four false unique data positions. Radius one retains all twenty originals in both; neither yields any unique erased coordinate, q7 gives zero and q8 seven unique correct data positions. Three erased positions: strict has no unique payload in either branch; all twenty originals retained, and 24 of 80 data coordinates per branch are uniquely correct, none of 60 erased positions.

Observed-invalid: strict refuses all twenty; total1 retains all twenty originals, uniquely recovers thirteen q7 and twelve q8 full payloads. Collapsing the one observed empty support to missing at cap zero gives exactly the same candidate family as total1 in these cases, concealing the spent mismatch allowance. It is not legitimate to subsequently allow a free extra error. Total2 reduces unique full-payload recovery to five q7 and zero q8. Example: source (1,5,4,0), acquired empty support at data index one, q7 remaining masks [19,0,24,1,26,36]; strict has zero candidates; total1 and emptyAsMissing each have seven. No physical channel claims are justified.

## New grammar and composition

The eight scoped predicates are zelqem, zelmin, zeltor, zelsek, zelpem, zelsol, zelmur, zelrel. Inherit ordered binary varkor (and), varkal (or) and unary krevneg (negation) with three-valued evaluation. Each predicate refers to the supplied observed-support context, not hidden generating values. For an absent context all predicates are unknown. Worked example: varkor zelqem zelsek means an observation is declared missing and every missing coordinate has a unique strict reconstruction. In erase1data batch 1 source (0,0,0,6), data position index one is missing, q7 support masks [1,null,1,64,64,8], strict has only (0,0,0,6). True. In clean batch no erasure, the first predicate is false, second unknown, conjunction false. In absent context krevneg zeltor remains unknown.

The restricted productive syntax takes an expression and joins another atom using either binary connective, multiplying forms by sixteen per depth. Counts at depths 0–3: 8,128,2,048,32,768; plus eight unary expressions yields 34,960 uniquely parsed expressions. Evaluated 314,640 times across nine distinct truth vectors from 161 contexts; 83 distinct finite observed truth profiles. These are not 34,960 unique universal meanings. All eight malformed inputs rejected, no parser roundtrip or evaluator differences. Strong Kleene semantics preserve unknown rather than assert negatives without evidence; the truth oracle independently propagates possibilities per subexpression, not a possible-world correlation oracle.

## Cross-medium regression

All 4,564 active dictionary codes unique, prefix-free and inherited codes unchanged. New branch header indices [76,64,64,80,77] and per-word index, each encoded as an offset base-nine digit pair. Guided simulation recovered 41,432 digits per acoustic and optical path, zero digit errors, 4,564 words and 64 grammatical statements (296 grammar word tokens) per medium. Independent meaning, speech intelligibility, physical transmission, blind discovery of code synchronization and protocol optimality not tested. Wave simulation assumes known windows and calibrated pulse sources.

## Reproduction and next experiment

Run node Undamakna-073-Run.js with manifest dependencies in this directory. Eight wave and eight inference JSONL logs contain twenty batches per file, in regime order. Results records every hard mask spectrum, all pattern-count classes, witnesses, grammar and wire results. All computations deterministic; no external services needed. The fixed milestone list remains unchanged: 9/10 (90%, +0 percentage points). Independent blind evaluation untested; do not transmit any sealed material. No claims of universal decipherability. No physical experiments.

Next: compare weighted/ranked measurement evidence with unweighted support sets using the same punctured code. Declare cost calibration and retain rival interpretations, test whether a uniqueness preference under unequal reliability can introduce false answers even when the full set contains truth. Keep the blind challenge separate. Fiction only: Lirun and Mavi independently discover Undamakna, unify their respective homeworlds, and tragically conflict over protecting Earth. Mathematical convergence and optimality remain hypotheses, not proven premises about reality.

## Usable lexicon: 64 base additions

- **zelqem** — Declared-missing coordinate predicate: at least one of the six ordered modulo-seven coordinates has no observation, explicitly represented by a null marker.
- **zelmin** — Punctured zero-mismatch feasibility predicate: at least one modulo-seven codeword meets every non-erased support, including observed empty supports.
- **zeltor** — Erased-data singleton predicate: at least one erased payload position has a singleton projection in the nonempty zero-mismatch family; unknown without erased payload positions or candidates.
- **zelsek** — Complete missing-position recovery predicate: every explicitly erased coordinate has a singleton projection in the nonempty zero-mismatch family; unknown without erasures or candidates.
- **zelpem** — Punctured radius-one feasibility predicate: at least one modulo-seven payload misses no more than one observed support after dropping declared missing coordinates.
- **zelsol** — Observed-invalid support predicate: at least one non-erased coordinate has an empty compatible residue set, even though its signal was acquired.
- **zelmur** — Observed-invalid rescue predicate: observed empty support occurs, strict feasibility fails, and the radius-one family is nonempty.
- **zelrel** — Empty-collapse expansion predicate: treating each observed empty support as an uncharged erasure strictly increases the zero-mismatch candidate family.
- **arvzelqem** — Punctured modular check image: set of distinct retained-coordinate vectors generated by all four-residue payloads after a specified mask of erased positions.
- **bervzelqem** — Invisible payload kernel: all payload differences whose full modular codeword vanishes at every non-erased coordinate.
- **cirvzelqem** — Punctured projection fiber: all original payloads generating one specified retained-coordinate code vector exactly.
- **dorvzelqem** — Uniform fiber cardinality: for a linear modular projection, every nonempty fiber has the same size as the invisible payload kernel.
- **ervzelqem** — Punctured image cardinality quotient: number of full payloads divided by invisible kernel cardinality, giving the number of distinct projected code vectors.
- **forvzelqem** — Projected nonzero-difference spectrum: histogram of retained-coordinate Hamming weights over every nonzero original payload difference, including differences projected to zero.
- **gervzelqem** — Zero-weight concealed difference: distinct payloads become identical on every retained coordinate, serving as a counterexample to erasure-only reconstruction.
- **horvzelqem** — Positive projected distance floor: least retained weight among nonzero original payload differences when none collapses to zero.
- **irvzelqem** — Puncture-induced distance loss: reduction of original minimum code distance after removing designated coordinate positions.
- **jorvzelqem** — Erasure-only injectivity test: verify that the invisible payload kernel contains only the zero payload.
- **kervzelqem** — Prime four-coordinate information set: any four of the six coordinates of the declared modulo-seven code determine all four data residues.
- **lorvzelqem** — Noninformation-set witness: a particular retained coordinate selection with at least two full payloads sharing all its exact readouts.
- **mervzelqem** — Erased check completion: reconstruct a missing transmitted checksum from the supported complete payloads, retaining all possible check residues.
- **norvzelqem** — Mixed-role puncture: a declared erasure selection containing at least one data coordinate and at least one check coordinate.
- **orvzelqem** — All-check puncture: removal of both check coordinates leaves data as the only constraints and cannot correct any further arbitrary substitution.
- **porvzelqem** — Retained-check count: two minus the number of missing checksum coordinates, distinct from total remaining coordinates.
- **qervzelqem** — Punctured received-space dimension: number of non-erased residue positions in a hard-symbol record.
- **rorvzelqem** — Null-preserving support vector: ordered six-entry representation distinguishing missing marker, observed empty set and observed nonempty residue sets.
- **servzelqem** — Observed-empty contradiction cost: every complete codeword incurs one mismatch at an observed coordinate admitting no compatible residue.
- **torvzelqem** — Missing-coordinate zero mismatch cost: an explicitly unavailable coordinate contributes zero to mismatch for every hypothesized value, without asserting its value.
- **urvzelqem** — Punctured hard-radius neighborhood: retained-coordinate hard vectors within a stated Hamming distance of one full payload's projected vector.
- **vorvzelqem** — Punctured reverse payload index: map exact retained-coordinate vectors to their full payload fibers, not to just one representative.
- **wervzelqem** — Radius-one projected-index expansion: union of the exact projection fiber and all one-coordinate replacement fibers of the retained hard vector.
- **xorvzelqem** — Punctured radius collision: a retained vector lies in the admitted neighborhoods of distinct full payloads despite distinct original complete codewords.
- **yervzelqem** — Mixed-bound slack: minimum original distance minus twice the admitted substitution count minus the observed erasure count.
- **zorvzelqem** — Strict mixed-bound margin: positive mixed-bound slack, guaranteeing unique full-payload decoding if every retained hard value fits the stated error allowance.
- **avzelqem** — Mixed-bound equality witness: two codewords whose differences can be divided into erased positions and disjoint substitutions within both decoding radii.
- **bevzelqem** — Mixed-bound overrun: negative slack under the actual hard substitution and erasure counts, so the distance guarantee does not apply.
- **cavzelqem** — Projected triangle inequality certificate: any two candidate projected codewords each within radius t of the same retained vector are at distance at most 2t.
- **devzelqem** — Erasure-removal distance inequality: deleting e coordinates can reduce a pair of full codewords' Hamming distance by at most e.
- **evzelqem** — Mixed-bound sufficient-not-necessary distinction: an individual retained vector may still have a singleton candidate even when the global distance inequality is not strict.
- **fevzelqem** — Zero-origin punctured offset orbit: subtract the original retained codeword from an observation to produce a retained error pattern relative to the zero payload.
- **gavzelqem** — Punctured translation equivariance: shifting retained data by a projected codeword shifts every compatible full payload by its corresponding data vector modulo q.
- **hevzelqem** — Erasure-aware full-origin verification: explicitly run the hard decoder for each origin under each in-bound retained offset rather than relying only on translation proof.
- **ivzelqem** — Retained offset enumeration: traverse exactly t distinct non-erased positions and assign each a nonzero modular difference.
- **jevzelqem** — Erasure-mask offset multiplicity: count the product of mask choices, retained substitution-position choices and nonzero residue assignments, without counting origins.
- **kevzelqem** — Mixed exact-pattern risk denominator: number of tested erased masks and exactly t retained offset vectors at one declared alphabet and decode radius.
- **levzelqem** — Punctured transmitted-symbol uncertainty: candidate projection at an erased check or data coordinate, not the uncertainty of the remaining observation.
- **mevzelqem** — Erased-coordinate unique recovery count: number of explicitly missing data or check positions whose candidate projection equals the true singleton.
- **nevzelqem** — Erased-coordinate false uniqueness count: number of explicitly missing positions whose singleton projection differs from the withheld generating value.
- **ovzelqem** — Erased-coordinate ambiguity count: number of missing positions with at least two residue alternatives in complete feasible codewords.
- **pevzelqem** — Erased-coordinate conflict count: number of missing positions lacking any compatible residue because the entire payload family is empty.
- **qevzelqem** — Observed-invalid synthetic counterexample: an acquired one-sample pulse below the declared minimum admitted width produces no source identities rather than a missing-slot marker.
- **revzelqem** — Invalid-as-missing recoding: deliberately replace a measured empty support with a null marker, thereby removing a required mismatch cost.
- **sevzelqem** — Invalid-collapse hidden expenditure: mismatch budget that would have been consumed by an observed empty support but is not charged after recoding.
- **tevzelqem** — Empty-collapse feasible-set difference: payloads admitted after zero-cost invalid recoding but excluded when the observed empty set remains a constraint.
- **uvzelqem** — Missing-slot capture omission: do not render or count a pulse capture for a declared erased transmitted coordinate.
- **vevzelqem** — Acquired-invalid capture accounting: count the physically simulated trace and its threshold extraction even when its compatible residue set is empty.
- **wevzelqem** — Punctured soft minimum mismatch: smallest observed support-miss count over all full payloads with a given declared missing mask.
- **xevzelqem** — Soft-versus-hard uniqueness gap: singleton hard-code guarantees do not imply singleton soft candidate sets when retained coordinates themselves contain multiple admissible residues.
- **yevzelqem** — Punctured support expansion monotonicity: changing a nonempty retained support to a superset cannot eliminate a complete candidate at fixed mismatch radius.
- **zevzelqem** — Punctured radius expansion monotonicity: increasing the observed mismatch cap under an unchanged missing mask cannot delete full candidate payloads.
- **avunzelqem** — Erasure-position oracle agreement: compare full codeword enumeration and incremental residue-check recursion including the reconstructed missing-coordinate projections.
- **bevunzelqem** — Mixed-condition original-retention guarantee: membership of the true payload when observed supports omit its retained symbol at no more positions than the mismatch cap, independent of missing count.
- **cevunzelqem** — Punctured check-identity assumption: decoder knows which of six coordinates each acquired support refers to; neither omission nor replacement teaches the position identities.
- **devunzelqem** — Three-coordinate prime underdetermination: retaining exactly three coordinates of the six-coordinate four-dimensional prime code leaves seven exact original payloads for every attainable retained vector.
