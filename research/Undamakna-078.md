# Undamakna 078 — Rank, redundant evaluations and coherent substitution

30 December 2026 · Apesoft Canada · computational research · successor to verified 077.

## Lexical ledger and continuity

4,820 inherited active words + 64 defined base words − zero retired = 4,884 active (4,756 base, 128 lexicalized compounds). 159 unnumbered timing drafts excluded at the starting revision. New spellings and exact normalized definitions checked against all inherited entries and all drafts: zero collisions. Specialized branch terms denote operations and mathematical distinctions, not proven universal meanings. Exact normalization is not proof that unrestricted meanings are disjoint. Division, zero, fractions, remainders, signed arithmetic, comparisons and undefined cases remain unchanged.

## Mathematical specification

Interpret four residues x over the seven-element field as coefficients of p(t)=x0+x1*t+x2*t^2+x3*t^3 modulo seven. The scalar probe rows (1,t,t^2,t^3) extend sweep 077. Six-point schedule uses t=0..5, seven-point schedule t=0..6. A nonzero difference polynomial of degree at most three has at most three distinct roots: each root factors out one linear factor, so four distinct roots would force the zero polynomial. Therefore any four distinct points determine the coefficient payload, and minimum distances are at least three and four respectively. The exhaustive enumeration attains these bounds, so they are exact. With hard singleton supports and s declared erasures, two different candidates each having at most e observed discrepancies would have full distance at most 2e+s. Consequently 2e+s<d guarantees uniqueness if a compatible candidate exists; existence of the generating payload needs its actual discrepancy count within the allowance. Seven points support one substitution plus one erasure (2+1<4); two substitutions plus one erasure exceed the guarantee.

Contrast four arbitrary rows, where a rank-four matrix is invertible but has no redundant scalar responses. Altering one response always produces a different uniquely consistent coefficient payload. Rank-adaptive selection considers four seeded random rows then the four ordered standard basis rows, retaining only rank-increasing proposals until four are accepted. Selection uses only coefficients, not observed output or hidden source truth. A complete basis is guaranteed because the fallback spans the domain. It cannot detect coherent substitution. Exact consistency at arbitrary singleton supports is tested against the coefficient and augmented rank formula. The polynomial code is a new use of the known linear-code reasoning in 072–077, not a discovery of coding theory.

Define strict and radius-one families by zero or at most one observed support miss. An erased position is absent, not an empty support. Set-valued supports may introduce ambiguity; the hard distance guarantee does not apply to them without additional assumptions. A four-witness interpolation oracle enumerates every four acquired positions and all support-residue selections, evaluates the Lagrange interpolant at every point and deduplicates acceptable coefficient vectors. It is complete if the miss allowance guarantees at least four matching observed coordinates. Other schedules use independent repeated-addition enumeration. Exact and radius-one families are nested; original retention is equivalent to its measured miss count being within the allowance. A singleton is original only conditional on that premise.

## Experiment design

Hard census: all 2,400 nonzero coefficient differences, both six- and seven-point evaluation weight spectra, 35 four-point subsets of the seven field points, and 12 constructed punctured-distance counterexamples using one difference of weight four. Those 12 controls enumerate all four choices of erased differing coordinate and the three choices of two substituted coordinates among the remaining three; they are not independent stochastic measurements. Every control selects the alternate uniquely at radius one, while the original has two observed misses.

Seed 78031: 40 distinct-within-pair original and alternate coefficient source pairs (no assertion of all-pair uniqueness), nine paired regimes, each rendering its own acquired scalar supports. Regimes: four random rows, four rank-adaptive rows, adaptive with one replaced response, six polynomial evaluations clean, six with one replacement, seven with one replacement and one erasure, seven with two replacements and one erasure, seven coherent alternate responses, seven with one extra decoy per response. Reused source pairs mean 360 regime rows are not 360 independent source observations. Simulated detector: seven indexed bins, six samples per bin, active gain [.55,.95), independent bounded additive noise [-.08,.08), known framing, mean threshold > .3. Record 2,000 simulated captures and 80 absent slots; raw means, supports and full candidate families plus source/seed are archived. No physical waveform capture. Unsampled raw intensities reproducible from the code.

## Results

Exhaustive spectra (weight:count): six-point {"3":120,"4":360,"5":972,"6":948}; seven-point {"4":210,"5":378,"6":1008,"7":804}. All 35 four-subset ranks equal four. All 12 deliberate out-of-premise controls return a wrong unique candidate. The adaptive selector discarded nine rank-neutral proposals across 40 source sets and attained rank four every time; random four rows attained rank four 34 times and rank three six times.

All 864,360 full candidate trials, 720 oracle family comparisons, 720 truth-retention checks, 320 exact rank/augmented-rank comparisons and 360 nesting comparisons completed with zero disagreements in their respective checks. No threshold extraction error and no false singleton under a valid truth-retention premise. This is guided known-code simulation; the oracle is an alternative numerical procedure, not an independent investigator.

Each regime's strict and radius-one decision counts, in order correct singleton / wrong singleton / empty / ambiguous:
- random4: strict 34 / 0 / 0 / 6; radius one 0 / 0 / 0 / 40.
- adaptive4: strict 40 / 0 / 0 / 0; radius one 0 / 0 / 0 / 40.
- adaptive4bad: strict 0 / 40 / 0 / 0; radius one 0 / 0 / 0 / 40.
- coded6clean: strict 40 / 0 / 0 / 0; radius one 40 / 0 / 0 / 0.
- coded6single: strict 0 / 0 / 40 / 0; radius one 40 / 0 / 0 / 0.
- coded7singleErase: strict 0 / 0 / 40 / 0; radius one 40 / 0 / 0 / 0.
- coded7doubleErase: strict 0 / 0 / 40 / 0; radius one 0 / 27 / 13 / 0.
- coded7substituted: strict 0 / 40 / 0 / 0; radius one 0 / 40 / 0 / 0.
- coded7soft: strict 28 / 0 / 0 / 12; radius one 0 / 0 / 0 / 40.

Six-point single-error and seven-point single-error-plus-erasure recover all 40 originals at radius one, unlike exact matching, which rejects all 40. Four full-rank rows with a single wrong response give 40 false exact singletons. Beyond the seven-point premise, two substitutions plus one erasure give 27 false singletons and 13 empty radius-one families. Coherent alternate source gives 40 false singletons even with seven correct-looking probes. Soft decoy supports give 28 correct exact singletons, 12 ambiguous, and all 40 ambiguous at radius one. The results establish a conditional algebraic guarantee and concrete failure cases, not physical noise rates or source authentication.

## Scoped grammar and worked example

Eight new candidate-local coded-probe predicates extend 077 to variable-length acquired sequences. Troqaf, troqem, troqir, troqol distinguish zero, one, two, and at least three misses. Troqun and troqash distinguish first and last acquired mismatch. Troqesh detects a match to a multi-residue support, troqish hard strict fit. Use the inherited pointwise prefix varkor, varkal, krevneg and outer zulvar/zulkav; return unknown if the family or acquisition context is empty. In the declared diagnostic family containing (1,0,0,0) and (0,0,0,1), with four ordered coordinate-unit rows and all exact zero responses, zulkav troqun and zulkav troqash are each true, but zulkav varkor troqun troqash is false because neither candidate misses both endpoints. Zulvar troqem is true. An observed false unique candidate may satisfy the strict-fit predicate, so this is evidence compatibility rather than truth.

Eight atoms, two binary operators, left-branching depths zero through two generate 8, 128 and 2,048 expressions respectively (16-fold per depth). Eight unary and sixteen contradiction/excluded-middle controls and two outer scopes give 4,416 distinct structures. Twenty-two contexts (four constructed; diagnostic and radius-one family for each of nine simulated regimes) give 97,152 evaluations with no discrepancies between bitset and direct pointwise evaluation, no round-trip failures; all eight malformed examples rejected. 147 different finite-suite truth profiles, not 4,416 separately established meanings. Deeper syntax is possible but untested.

The inherited prefix-free digit tree gains a reserved branch preserving all 4,820 old codewords. Known framing used to render and decode all 4,884 words and 64 distinct clauses: 46,952 digits on each simulated acoustic and optical representation, zero digit errors. No real speech, physical optical device or independent meaning recovery.

## Milestones, limitations and lore

9/10 engineering milestones (90%, unchanged, +0 percentage points). No regressions detected in the subset rerun. Independent blind recovery untested; no challenge assets or answer keys disclosed or investigators exposed. Exact hard bounds assume distinct evaluation points, correctly paired rows, field arithmetic, singleton support, declared erasures and a discrepancy count within the allowance. The simulation uses easy known-position sampling, no actual instrument. Full rank and redundant responses do not authenticate the source. Lirun and Mavi independently discover Undamakna and unify their respective worlds, then conflict ironically over protecting Earth. Universal convergence and optimality are fictional premises or research hypotheses. No unrelated game changes.

## Next experiment

Compare candidate erasure/contradiction certificates under unknown or mispaired evaluation indices: determine when row-to-response alignment can be inferred, and construct permutations that preserve an incorrect valid sequence. Keep the blind protocol sealed.

## Verified additions

- **troqaf** — Coded-probe strict-fit predicate: a candidate has zero response-support misses over every acquired position of a variable-length ordered scalar-probe sequence.
- **troqem** — Coded-probe single-miss predicate: a candidate has exactly one response-support miss over acquired ordered scalar-probe sequence.
- **troqir** — Coded-probe double-miss predicate: a candidate has exactly two response-support misses over acquired ordered scalar-probe sequence.
- **troqol** — Coded-probe excess-miss predicate: a candidate has at least three response-support misses over acquired ordered scalar-probe sequence.
- **troqun** — Coded-probe leading-observation miss predicate: the candidate disagrees with the first non-erased support in the ordered evaluation schedule.
- **troqash** — Coded-probe trailing-observation miss predicate: the candidate disagrees with the last non-erased support in the ordered evaluation schedule.
- **troqesh** — Coded-probe ambiguous-hit predicate: the candidate fits at least one acquired support containing multiple possible residues.
- **troqish** — Coded-probe hard strict-fit predicate: the candidate fits all acquired supports and each acquired support is a singleton.
- **atroqem** — Cubic residue coefficient payload: ordered four residues interpreted as constant, linear, quadratic and cubic coefficients over the seven-element field.
- **btroqem** — Cubic evaluation probe row: for coordinate t modulo seven use coefficients (1,t,t squared,t cubed), all reduced modulo seven.
- **ctroqem** — Cubic evaluation response: the polynomial value at the declared field element, interpreted as a scalar measured residue.
- **dtroqem** — Six-point evaluation schedule: evaluate the cubic residue payload at ordered field elements zero through five.
- **etroqem** — Seven-point evaluation schedule: evaluate the cubic residue payload at every element of the seven-element field.
- **ftroqem** — Cubic nonzero-difference root bound: a nonzero polynomial of degree at most three over a field has at most three distinct roots.
- **gtroqem** — Four-point evaluative injectivity: two coefficient payloads agreeing at four distinct field elements must be identical.
- **htroqem** — Six-evaluation minimum distance: minimum count of different scalar responses between distinct cubic payloads on the six-point schedule is three.
- **itroqem** — Seven-evaluation minimum distance: minimum count of different scalar responses between distinct cubic payloads on the complete seven-point schedule is four.
- **jtroqem** — Evaluation difference weight: count nonzero evaluated residues of one nonzero coefficient-difference polynomial on a declared schedule.
- **ktroqem** — Evaluation weight spectrum: for each possible difference weight count the nonzero coefficient vectors having that weight on the schedule.
- **ltroqem** — Four-row Vandermonde rank certificate: the coefficient rows for four distinct scalar evaluation points have rank four modulo seven.
- **mtroqem** — Rank-improving row admission: retain a candidate row only if adjoining it increases the rank of the already retained rows.
- **ntroqem** — Rank-neutral row rejection: omit a proposed coefficient row whose inclusion leaves the retained row rank unchanged, before requesting a response.
- **otroqem** — Basis fallback row: one standard coordinate unit row considered after the random pool to complete the probe rank if required.
- **ptroqem** — Four-row rank-adaptive schedule: choose four rank-increasing rows from the random pool followed by ordered basis fallback rows.
- **qtroqem** — Rank-adaptive discarded-row count: count proposals inspected and rejected before collecting four rank-increasing rows.
- **rtroqem** — Full-rank exact-response ambiguity elimination: an invertible four-row matrix maps every four-residue response vector to exactly one coefficient payload.
- **stroqem** — Full-rank silent-corruption counterexample: with four independent rows, replacing one exact scalar response produces a different unique payload without inconsistency.
- **ttroqem** — Cubic response redundancy: number of distinct evaluation points beyond the four required to determine a cubic payload.
- **utroqem** — Coded acquired-position count: schedule length minus explicitly erased evaluation positions.
- **vtroqem** — Coded support miss count: count acquired evaluation coordinates where the calculated residue is absent from the accepted support.
- **wtroqem** — Coded strict candidate family: all coefficient payloads with zero acquired-position support misses.
- **xtroqem** — Coded radius-one candidate family: all coefficient payloads with at most one acquired-position support miss.
- **ytroqem** — Coded radius nesting: every strict-family member is also a member of the radius-one family for identical observations.
- **ztroqem** — Coded radius-one truth premise: the generating coefficient payload incurs no more than one observed support miss.
- **altroqem** — Cubic error-erasure uniqueness bound: two distinct radius-e compatible hard payloads are excluded when twice e plus the declared erasure count is less than evaluation-code minimum distance.
- **bltroqem** — Six-point one-error correction: a hard six-point sequence with at most one substitution and no erasure has exactly one radius-one candidate if generated from a valid cubic payload.
- **cltroqem** — Seven-point error-erasure correction: a hard seven-point sequence with at most one substitution and one erasure retains its generating cubic payload as the unique radius-one candidate.
- **dltroqem** — Seven-point punctured distance: after a single known position is omitted, the remaining six distinct evaluation points have minimum difference weight three.
- **eltroqem** — Seven-point double-error erasure violation: one missing coordinate and two changed exact responses exceed the one-error correction premise.
- **fltroqem** — Nearest alternate punctured control: erase one differing coordinate and copy two of the three remaining differing residues from a designated minimum-distance alternate.
- **gltroqem** — Coded false unique decision: a compatible family has exactly one member and that member differs from the generating coefficient payload.
- **hltroqem** — Cubic consistency failure: the strict candidate family is empty for the observed evaluation supports.
- **iltroqem** — Cubic correctable discrepancy witness: strict family empty but radius-one family contains the original uniquely, determined using test-only source truth.
- **jltroqem** — Cubic coherent substitution: generate the entire response sequence using another valid cubic coefficient vector in place of the original.
- **kltroqem** — Cubic coherent-substitution indistinguishability: the complete substituted evaluation sequence equals a clean sequence from that alternate coefficient vector.
- **lltroqem** — Cubic Lagrange basis factor: at evaluation point x multiply ratios (x minus other point) divided by (selected point minus other point) over the three other selected points.
- **mltroqem** — Cubic interpolated target response: sum four witnessed residues weighted by their corresponding Lagrange basis factors at any target point.
- **nltroqem** — Four-witness support enumeration: choose four acquired evaluation coordinates and enumerate one residue from each accepted support.
- **oltroqem** — Interpolation candidate corroboration: evaluate an interpolant on every acquired coordinate and retain it only within the specified miss allowance.
- **pltroqem** — Interpolation oracle completeness premise: at least four acquired supports are correctly matched by every candidate meeting the miss allowance.
- **qltroqem** — Interpolation candidate deduplication: identify equal coefficient vectors produced by different four-witness selections without increasing candidate multiplicity.
- **rltroqem** — Cubic direct exhaustive oracle: enumerate the 2,401 possible coefficient vectors and calculate all scheduled support misses without using witness interpolation.
- **sltroqem** — Coded support ambiguity expansion: include one additional distinct accepted residue at every acquired evaluation coordinate while preserving its original response.
- **tltroqem** — Coded paired source comparison: reuse one generated coefficient source and alternate across schedule and response-corruption regimes while rendering each response anew.
- **ultroqem** — Coded hard-distance census: enumerate all nonzero cubic coefficient differences and count six-point and seven-point response weights.
- **vltroqem** — Four-point subset rank audit: enumerate all 35 four-element subsets of the seven field points and test their evaluation-matrix ranks.
- **wltroqem** — Coded wave absent-position ledger: count explicitly skipped scalar-response acquisitions separately from rendered wave captures.
- **xltroqem** — Coded wave support extraction audit: compare every threshold-decoded support mask with the rendered mask in a known-position simulation.
- **yltroqem** — Coded strict-versus-radius decision comparison: compare empty, singleton and ambiguous classifications for the same acquired sequence under allowances zero and one.
- **zltroqem** — Coded rank-consistency audit: compare exhaustive strict-family cardinality for singleton supports with the coefficient and augmented rank prediction.
- **artroqem** — Coded response trust boundary: rank and redundancy constrain compatible coefficient vectors but cannot establish which physical source generated an internally valid sequence.
- **brtroqem** — Rank-full response-only withholding rule: decline to assert a source identity even when the evaluation family is singleton and rank four, absent a justified source-association premise.
- **crtroqem** — Coded empty-context grammar outcome: if the declared candidate family or acquired observation sequence is empty, return unknown rather than a vacuous outer scope.
- **drtroqem** — Coded finite-suite profile equivalence: distinct scoped probe sentences have identical truth-value vectors on the declared test contexts, without proof of unrestricted semantic equivalence.
