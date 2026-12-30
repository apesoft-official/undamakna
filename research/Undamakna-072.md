# Undamakna 072 — Prime-field check recovery and unknown error location

30 December 2026 · Apesoft Canada · computational research · successor to verified 071.

## Ledger and scope

4,436 inherited active headwords + 64 new operationally defined base words − zero retirements = 4,500 active (4,372 base, 128 lexicalized compounds). No normalized spelling or gloss collisions with the inherited active register or 87 unregistered draft labels. Operational definitions distinguish conditional evidence, finite-field arithmetic, difference spectra, decoding radius, and competing check assumptions; existing broad arithmetic concepts are not counted again. Earlier division, fraction, zero, remainder, undefined, signed and comparison rules remain unchanged. No generated expression is a new word. Independent semantic novelty outside these definitions is not established.

## Mathematical model and proof

Use four data residues x0..x3, followed by two check residues: c0=sum(xj) mod q; c1=sum((j+1)*xj) mod q. Compare q=7 (field) and q=8 (ring) at the same 4+2 coordinate count and rate 2/3. Every nonzero field element has an inverse. A single nonzero changed data coordinate causes both checks to change (distinct nonzero weights 1..4). For two changed data coordinates with deltas a,b, both checks can vanish only if a+b=0 and ia+jb=0. Then (i−j)a=0, impossible for distinct weights in the field. Three or more data changes already have weight ≥3. Distance 3 is attained by data (0,0,0,1) plus checks (1,4). Thus the minimum Hamming distance is exactly 3; disjoint radius-one balls guarantee correction of one arbitrary hard symbol substitution given a valid originating codeword, known order and alphabet. In contrast, q8 has distance 2: (0,0,0,2,2,0) differs at two positions from zero. One received tuple between these codewords is equally compatible. This is a counterexample to universal one-error correction modulo eight. The code does not authenticate intent.

Modulo-seven equation a*x=b has 6 no-solution, 42 unique and 1 multiple-solution cases over 49 pairs. Modulo-eight has 21,32,11 over 64 pairs. The weighted check identifies one-data location uniquely in 24/24 field cases versus 24/28 ring cases. Difference spectra (weights 0 through 6, excluding zero): q7 [0,0,0,120,360,972,948]; q8 [0,0,6,124,537,1596,1832].

Exhaustive hard recovery: q7 all 2,401 clean codewords and 86,436 arbitrary one-substitution events uniquely recovered. q8 all 4,096 clean and 135,168/172,032 one-substitution events uniquely recovered; 36,864 ambiguous. Zero wrong unique answers within the stipulated radius. Independent reverse-neighborhood oracle versus syndrome decoder agreed over 88,837 q7 and 155,648 q8 received vectors. These are exact symbolic tests, not acoustic observations. Out of model, from the zero codeword q7 has 540 distinct two-error offsets: 360 falsely unique and 180 rejected; q8 has 735: 366 falsely unique, 330 no candidate, 39 ambiguous. The additive code translates these offset outcomes to every origin. Example q7 received (1,2,0,0,0,0) is decoded as data (1,2,0,4) rather than zero. The unique answer is not necessarily true when the radius assumption fails.

## Guided wave demonstrations

Seed 72031, 100 batches: 20 per regime (clean, one-data, two-cancel8, coherent, check-only). Common truth and emitted data labels lie in 0..6; separately acquired check coordinates for each q. Four shared data observations + four branch-specific check observations per batch = 800 symbol observations; 2,000 simulated pulse captures, all extracted supports equal the exact capture oracle. Existing calibration and six allowance policies retained. q7 filters residue 7 from supports, q8 includes it. The two-change regime deliberately uses +4 mod8 at data positions two apart, avoiding label 7; q8 can cancel both check changes, q7 cannot for two nonzero changes. Coherent regime recomputes checks on the replacement tuple, rather than preserving original intent. Check-only perturbs a check rather than data. Independent check waveforms, alphabet sizes and candidate universe differ: not a pure causal comparison of modulus alone.

For a tuple x, count data support misses d and check support misses c. Local has d=0 and ignores checks; strict d+c=0; data1 d≤1,c=0; total1 d+c≤1; split1 d≤1,c≤1; total2 d+c≤2. Empty family means no answer; singleton projection permits a conditional coordinate assertion. Observed supports are sets, not a posterior. The exact scan and independent prefix recursion agreed across 1,200 branch-family comparisons and 3,898,200 candidate trials; 1,000 nested-family comparisons agreed. Tiny exhaustive support test: 81 inputs, 486 cases, separately logged. No independent receiver recovered these rules.

Clean: strict uniquely correct 59/80 q7 coordinates and 57/80 q8; local 46 each; total1 41 and 42. Single-data: local retained originals in 2/20 batches and 39 correct unique,13 false unique coordinates each. Total1 retains all 20 originals for both; 38/80 correct unique including 8 of 20 changed coordinates each; zero false. Data1 has 39 q7 and 40 q8 correct unique including 9 and 10 changed respectively. Prime algebra's hard-code guarantee does not translate into a measured total1 advantage on these soft supports. Check-only: total1 retains all originals, 37 q7 and 38 q8 unique correct, zero false. Strict/data1 retains zero q7 versus two q8; data1 makes 2 q7 and 7 q8 wrong unique assertions. Total1 therefore matters when error location is unknown.

Two-cancel8: total1 retains originals in only 4/20 for each; q7 makes 18 false unique assertions (16 changed, two unchanged), q8 makes 19 (all changed). Total2 retains every original but supplies zero unique coordinates. Coherent replacement: total1 retains 2/20 q7, zero q8; 11 and 9 false unique respectively. These are premise failures, not physical channel error rates. No proof of optimality, universal convergence, authentic intention or independent semantic recovery.

## Compositional grammar

The eight new scope predicates are fendren, fenmin, fentor, fensek, fenpem, fensol, fenmur, fenrel. Existing ordered binary varkor/varkal and unary krevneg combine entire prefix clauses; unknown propagates under the inherited truth semantics. See definitions and source. Worked example: varkor fenmin fentor means total-one feasibility and strict-to-total-one rescue under the prime branch. In one-data batch 3, source (1,6,6,1), replacement (1,6,0,1), singleton check supports (0,0) yield no strict candidate but total-one uniquely yields the source: true. Clean batch 0 gives false; absent context gives unknown. The negation of fentor in an absent context remains unknown.

Exhaustively generated 8,128,2048,32768 syntax forms at depths 0..3 respectively (16-fold growth per depth along the unary/binary construction); 34,960 unique syntax forms, 524,400 evaluations over 15 distinct truth vectors drawn from 101 contexts; 164 distinct finite truth profiles, not 34,960 unique universal meanings. Eight malformed inputs rejected; no round-trip or evaluation errors. The eight predicates are not free independent facts; the truth vectors are finite observed cases.

## Cross-medium known-code regression

All 4,500 active words and inherited codes preserved. New branch header indices [76,64,64,80,76] followed by the word index; each index maps to two base-nine offset digits. All codes prefix-free. Each of acoustic and optical simulated paths recovered 40,664 digits with zero digit errors, all 4,500 headwords and 64 grammar statements (296 word tokens). Actual physical transmission, speech intelligibility and unaided semantic interpretation not tested.

## Reproduce

Run node Undamakna-072-Run.js from this directory with manifest dependencies. The runner regenerates and compares numerical results, every raw batch log and all inference logs plus dictionary and statements. UTF-8 JSON and JSONL. Each Wave-Log-01 through 05 contains 20 simulated batches; paired Inference-Log files record candidate count and projections. Result JSON preserves every regime and budget including failures.

## Fixed milestones and next

Milestones 1–9 remain credited from preceding evidence; 10 open (90%, +0 percentage points). This is engineering checklist completion, not odds of universal decipherability. Sealed challenge remains private, no materials sent; independent blind evaluation untested, not replaced by enumeration or guided decoding. Fiction: Lirun and Mavi independently discover Undamakna, unite their own worlds, and tragically conflict over protecting Earth. Universal convergence and optimality are fictional premises or research hypotheses.

Next: test mixed erasure/substitution recovery under the distance-three bound 2t+e<3. Distinguish no observation (erasure) from observed incompatible support; vary whether erased coordinates are checks or payload. Test every hard combination in bound and outside it, then paired soft waveform examples. Report refusal, false uniqueness and candidate growth. Do not change blind protocol.

## New lexicon (64 base headwords)

- **fendren** — Prime-check strict feasibility predicate: at least one four-residue modulo-seven payload matches every measured data and check support.
- **fenmin** — Prime-check total-one feasibility predicate: at least one modulo-seven payload misses at most one support across all six transmitted coordinates.
- **fentor** — Prime-check total-one rescue predicate: strict modulo-seven feasibility fails but total-one feasibility holds.
- **fensek** — Prime-check total-one singleton predicate: exactly one complete modulo-seven payload meets the total-one mismatch allowance; unknown if no payload meets it.
- **fenpem** — Check-coordinate rescue predicate: the modulo-seven data-only-mismatch radius-one family is empty while the total-one family is nonempty.
- **fensol** — Paired prime projection advantage predicate: at least one data-coordinate projection of the nonempty modulo-seven total-one family is singleton where the paired modulo-eight total-one projection has multiple elements; unknown if either family is empty.
- **fenmur** — Prime total-two strict expansion predicate: the nonempty modulo-seven total-one family is strictly smaller than the total-two family.
- **fenrel** — Check-miss candidate addition predicate: the nonempty modulo-seven total-one family contains a tuple excluded by the data-only radius-one family.
- **arvfenqen** — Common comparison payload alphabet: source labels zero through six shared by the two modular experimental branches, explicitly excluding label seven from generating data.
- **bervfenqen** — Eighth-source exclusion mask: clear the bit for physical source identity seven from an eight-source waveform support when interpreting a modulo-seven coordinate.
- **cirvfenqen** — Paired data capture reuse: one measured data waveform support is supplied unchanged as physical evidence to both modulus branches before their respective alphabet restrictions.
- **dorvfenqen** — Separate check capture pairing: two distinct check observations are generated for each modulus from the same original data payload, without pretending their channel noise realizations are equal.
- **ervfenqen** — Prime-code check embedding: append sum and ordinal-weighted sum reduced modulo seven to four ordered source residues in zero through six.
- **forvfenqen** — Prime hard-check residual pair: subtract the two received check coordinates from the computed modulo-seven checks of the four received data symbols.
- **gervfenqen** — Sum residual zero line: set of check residual pairs with first component zero modulo seven, distinguishing a possible weighted-check-only change from a single data replacement.
- **horvfenqen** — Weighted residual zero line: set of check residual pairs with second component zero modulo seven, distinguishing a possible unweighted-check-only change from a single data replacement.
- **irvfenqen** — Data error column family: four ordered two-component vectors (1,j) with j in one through four for the chosen prime check residual map.
- **jorvfenqen** — Check error column family: ordered residual vectors (-1,0) and (0,-1) corresponding to replacement of the transmitted check coordinates.
- **kervfenqen** — Error-column direction: equivalence class of a nonzero residual vector under multiplication by nonzero modulo-seven field scalars.
- **lorvfenqen** — Unused residual direction: a nonzero residual direction not occupied by any of the six declared data or check error columns.
- **mervfenqen** — Prime direction separation: no two of the six declared error columns are nonzero scalar multiples modulo seven.
- **norvfenqen** — Residual slope location index: ratio of second residual to nonzero first residual in the prime field, locating data error column j only when the ratio is in one through four.
- **orvfenqen** — Residual horizontal correction: nonzero first residual and zero second residual identify the unweighted-check coordinate under the one-hard-error premise.
- **porvfenqen** — Residual vertical correction: zero first residual and nonzero second residual identify the weighted-check coordinate under the one-hard-error premise.
- **qervfenqen** — Prime residual magnitude inversion: recover the symbol error delta from a nonzero coefficient of its identified column by unique modulo-seven division.
- **rorvfenqen** — Single-error residual dictionary: map each pair of check residuals to the complete set of six-coordinate zero-or-one replacement patterns producing it.
- **servfenqen** — Residual dictionary collision class: one residual pair associated with at least two distinct zero-or-one replacement patterns.
- **torvfenqen** — Residual dictionary unused pair: a pair with no zero-or-one replacement pattern in the declared hard-symbol alphabet.
- **urvfenqen** — Residual-index hard repair: subtract every candidate residual-dictionary error pattern from a received hard symbol vector and return the resulting valid payloads.
- **vorvfenqen** — Hard-neighbour reverse index: map each exact codeword and each one-coordinate replacement neighbour to all payloads that produce that received six-symbol vector.
- **wervfenqen** — Hard oracle received-vector domain: union of all radius-one neighbourhoods of the declared set of valid codewords, counted without duplicate received vectors.
- **xorvfenqen** — Hard error-event multiplicity: count original codeword and nonzero single-coordinate replacement pairs, even when distinct pairs land on an identical received vector.
- **yervfenqen** — Clean hard-event uniqueness count: count original complete six-symbol codewords for which the radius-one received-vector candidate family has exactly their own payload.
- **zorvfenqen** — Corrupted hard-event uniqueness count: count nonzero single-replacement events whose radius-one candidate family contains only their original payload.
- **avfenqen** — Ambiguous hard-error event count: count nonzero one-coordinate replacement events whose received vector has two or more original candidates under the one-error model.
- **bevfenqen** — Complete hard-neighbour equivalence test: compare residual-dictionary repairs with reverse-index payload lists at every received vector in the union domain.
- **cavfenqen** — Prime one-error neighbourhood disjointness: every radius-one hard-symbol neighbourhood of a distinct modulo-seven codeword is disjoint from every other such neighbourhood.
- **devfenqen** — One-error received-space occupancy: number of distinct vectors reachable by zero or one hard substitution divided by all q-to-the-six possible six-symbol vectors.
- **evfenqen** — Prime hard two-error stress orbit: concatenate exactly two nonzero error values in distinct positions of the zero codeword, using linear translation to test every offset pattern.
- **fevfenqen** — Two-error residual misclassification count: count two-coordinate error offsets whose residual dictionary nonemptily returns exactly one incorrect payload.
- **gavfenqen** — Two-error residual refusal count: count two-coordinate error offsets lying outside all radius-one hard codeword neighbourhoods.
- **hevfenqen** — Two-error residual ambiguity count: count two-coordinate error offsets lying in more than one radius-one hard neighbourhood.
- **ivfenqen** — Triangle-distance miscorrection witness: received vector exactly two replacements from its original codeword and exactly one from a different valid codeword.
- **jevfenqen** — Prime distance-three weight witness: a nonzero modulo-seven four-residue payload whose six-coordinate code has exactly three nonzero positions.
- **kevfenqen** — Prime minimum-weight lower bound: one changed data coordinate changes both check coordinates, two changed data coordinates cannot cancel both, and three changed data coordinates already contribute three.
- **levfenqen** — Paired hard-distance contrast: compare the least nonzero codeword weights of the same two-check construction over seven and eight residues.
- **mevfenqen** — Total support-mismatch budget: upper bound on the combined count of data and check coordinates where a hypothesized codeword misses its measured support.
- **nevfenqen** — Total-one candidate family: all complete payloads that miss at most one of the six measured coordinate supports, with no preferred error location.
- **ovfenqen** — Total-two candidate family: all complete payloads that miss at most two of the six measured coordinate supports, including two data or two check misses.
- **pevfenqen** — Split-one candidate family: all payloads with at most one data-support miss and at most one check-support miss, allowing two total only in different groups.
- **qevfenqen** — Check-only-radius rescue: original payload is retained under the total-one model but excluded under the data-only radius-one model because a check must be treated as discrepant.
- **revfenqen** — Prime set-valued hard distinction: singleton physical support permits a hard symbol, whereas multiple compatible identities require a set-valued support regardless of code distance.
- **sevfenqen** — Prime source alphabet contraction effect: ambiguity can shrink because label seven is excluded, independently of additional modular check separation.
- **tevfenqen** — Modulo-eight cancellation contrast: add four modulo eight at two data positions two apart while keeping both emitted labels in zero through six, then recompute modulo-seven and modulo-eight checks separately.
- **uvfenqen** — Prime cancellation break: the paired two-change modulo-eight neutral offset need not be neutral for modulo-seven checks because residue reductions differ.
- **vevfenqen** — Coherent check rebinding: emit checks calculated from the replacement data separately for each modulus, so that the replacement rather than original is a valid codeword.
- **wevfenqen** — Paired coordinate recovery contrast: compare counts of uniquely correct data projections on the same data instances but separately generated modulus-specific checks.
- **xevfenqen** — Paired modulus-confounding warning: an observed recovery difference jointly reflects alphabet contraction, checksum maps and independently sampled check acquisitions.
- **yevfenqen** — Prime hard guarantee scope: exactly segmented six-symbol codeword degraded by at most one arbitrary hard substitution with all remaining symbols exact.
- **zevfenqen** — Prime support guarantee scope: original is retained when at most one measured coordinate support omits its true codeword symbol, without guaranteeing singleton projection.
- **avunfenqen** — Nested constrained budget chain: strict family is contained in data-only-one, then total-one, then split-one, then total-two under the same measured supports and modulus.
- **bevunfenqen** — Prime-check rate in bits: four base-seven payload symbols encode 4 log2(7) bits in six base-seven transmitted symbols, distinct from a six-symbol binary code.
- **cevunfenqen** — Paired capture accounting: count each reused data acquisition once physically in the simulation and each modulus-specific check acquisition separately, rather than double-counting shared captures.
- **devunfenqen** — Two-error translation coverage: checking every nonzero two-coordinate offset from the zero codeword gives the corresponding error-pattern outcome for any original codeword in this additive code.
