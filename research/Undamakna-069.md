# Undamakna 069 — Bounded piecewise policy inference and cautious decisions

30 December 2026 · Apesoft Canada · computational research, successor to 068.

## Ledger
4,244 inherited active headwords; 64 new defined base words, zero retirements, 4,308 active (4,180 base, 128 lexicalized compounds). Exact normalized spelling/gloss uniqueness verified against all inherited entries and 49 separately unregistered draft labels. Definitions document technical distinctions, not universal semantic uniqueness. Generated expressions are not words. Existing arithmetic (division, zero, fractions, remainder, comparisons, signed arithmetic and undefined cases) remains unchanged; this sweep extends mathematical inference.

## Model
Inherit six allowance policies from 068, eight source identities, four calibrated settings, aggregate per-candidate deletion and insertion budget at most two each, pulse widths {2,3,4}, independent calibration per capture and bounded observations. Setting index 3, fresh two- or three-capture messages. For message j, A[j,p] is the set of identities compatible with policy p computed from exact binary-support edit frontiers. A path of policies p[0]...p[n-1] is feasible when every A[j,p[j]] is nonempty and its adjacent change count is <= K. No probability is implied by path counts.

Let F[j,p] be the minimum compatible prefix change count ending at p, B[j,p] the minimum suffix count starting at p. F[0,p]=0 for locally compatible p and infinity otherwise. For compatible p, F[j,p]=min_q(F[j-1,q]+[q!=p]); B uses the reverse recurrence. A position policy is viable iff F[j,p]+B[j,p]<=K; an edge p->q iff F[j,p]+[p!=q]+B[j+1,q]<=K. This follows by joining compatible prefix and suffix paths at their common policy or edge; assumes no further cross-position constraints. A boundary is forced if every viable edge changes policy, possible if at least one does, optional if both kinds occur. With no feasible paths forced/optional predicates are unknown. Exact path counts follow D[j,p,k]=sum_q D[j-1,q,k-[q!=p]] for feasible p; source-position marginals union A[j,p] over viable policies. Membership in separate marginals need not imply a compatible tuple.

Decision rule: assert an identity only when its complete-path marginal is singleton; otherwise abstain. K=0 fixed-policy; K=n-1 admits all changes, still requiring global consistency. Local independent decoding handles each observation separately even if others are incompatible. Parsimony retains paths only at the minimum compatible change count. Select conservative cap using smallest K with full true-source marginal retention on labeled in-model calibration batches (stable, exactly one and exactly two changes); then holdout evaluation. Empirical choice, not calibrated probability or generalization guarantee.

## Fresh simulated signal tests
Seed 69031; 120 six-message batches, 24 per regime (stable, one change, two changes, three changes, out-of-model width), first 12 calibration, last 12 holdout. Random distinct boundaries, a new policy differing from prior. Three-change and width regimes excluded from cap selection. 720 fresh message instances, 1,800 simulated pulse captures; 1,800/1,800 intended support masks recovered by thresholded rendering (random positive amplitude, bounded additive noise). Includes deliberately out-of-model widths 1 or 5, which can be measured yet incompatible with the assumed alphabet. No hardware or physical optical recordings.

Independent policy-path oracle enumerated 334,112 complete locally compatible paths across 120 batches; 720 bound outputs compared with forward/backward DP, zero disagreements. Exhaustive 3-policy/3-position mask suite: 512 inputs, 1,536 cap cases, 1,728 feasible paths, no differences. 34,560 policy-source incidence checks against exact frontiers, 3,600 monotonicity checks, zero errors. First eight eligible batches per regime (independent marginal product <=4096): tuple-first and path-first exact enumerators agree over 7,004 candidate source tuples, 40 batches, all six caps. Sum of projection product excess is 7,947 incompatible tuple possibilities across cases/caps, not unique meanings.

## Holdout and falsifying cases
Calibration selected K=2: K=0 retained 165/216 true source identities, K=1 214/216, K=2 216/216. On 216 in-model holdout messages (36 batches), K=2 retained all 216 identities, 134 unique correct, 82 ambiguous, zero false unique. Independent local decoding also returned 134 unique correct, so no observed improvement in source uniqueness. Bounded complete paths fell from 140,336 to 6,388 and actual generating paths retained in all 36 batches. Parsimony retained 213/216 true identities and made one false unique decision; constant-policy inference retained 129/216 and made one false unique decision. K=2 forced only one of 36 actual change boundaries, zero false forced boundaries; 35 not forced but all were possible. This is substantial uncertainty about where changes occurred.

Three-change holdout: K=2 retained all 72 source identities but zero of 12 actual generating paths (they exceed the cap); one true boundary absent even as possible. Thus marginal source accuracy does not establish joint physical inference. Out-width holdout: K=2 retained 36/72 true identities, 36 conflicts, 18 unique correct and zero false unique; local decoding retained 66/72, 6 conflicts, 42 unique correct. One false forced change. An unmodeled message can contaminate batch decisions; local fallback can be useful if scope and premise are clear. These are finite stress tests.

Concrete fixed-policy counterexample: {"mode":"one-change","t":3,"phase":"calibration","path":[1,1,1,1,4,4],"truth":[4,5,2,4,0,3],"fixed":[[],[],[],[],[],[]],"robust":[[4],[5],[0,1,2],[4],[0],[3]],"minimum":1}.
Parsimony counterexample: {"mode":"one-change","t":10,"phase":"calibration","truth":[2,2,5,2,1,3],"path":[3,3,3,5,5,5],"minimum":0,"minSources":[[2],[2],[2],[2],[2,6],[4]],"robust":[[2,5],[2,5],[2,3,5],[2],[1,2,3,6],[3,4,5]]}.
Tuple correlation counterexample: {"mode":"stable","t":0,"phase":"calibration","tuples":{"counts":[100,140,144,144,144,144],"tested":144,"projectionProducts":[100,144,144,144,144,144],"excess":[0,4,0,0,0,0]}}.
Raw emitted onsets, widths, exact rational clock values, observed support and edit lists in matching Wave-Log parts allow replay.

## Grammar
Eight new typed atoms use the ordered batch's declared two-change cap unless explicitly testing zero change or minimum. Inherited prefix varkor (AND), varkal (OR), krevneg (NOT), strong Kleene three-valued occurrence semantics. **varkor prazmin prazrel** means a path exists with at most two changes and the minimum feasible change count is positive. In a batch with no constant solution and a two-change solution this evaluates true. **krevneg praztor** evaluates unknown without admitted paths or observation context. Unknown is not promoted to truth; this is not correlated-world supervaluation.

Restricted well-typed formula family: select one of eight atoms, append any atom using AND or OR at each depth. 8*16^d syntactic possibilities; tested 8,128,2048,32768 at depths 0..3 plus 8 unary = 34,960 distinct structures, zero parse/serial failures. 121 contexts collapsed to 12 distinct truth vectors; 419,520 evaluations against truth-set oracle, zero discrepancies, 113 observed truth profiles (not 34,960 meanings). Eight malformed inputs rejected. 64 sampled statements used in wave regression; arbitrary combinations not presumed meaningful.

## Known-code cross-medium test
4,308 distinct prefix-free word codes, 4,244 older codes unchanged. New branch [76,64,64,80,73,i], base-nine pair digits 9..17. 38,360 digits per medium, zero digit errors, 4,308/4,308 word round trips and 64/64 statements (296 tokens) per simulated acoustic and optical medium. Supplied codebook, not independent meaning induction.

## New dictionary entries
- **prazdren** — Zero-change feasible-path predicate: at least one constant allowance policy supports every observation in the ordered batch.
- **prazmin** — Two-change feasible-path predicate: at least one allowance-policy sequence with at most two adjacent policy transitions supports every observation.
- **praztor** — Two-change necessary-transition predicate: under the two-transition cap, a feasible path exists and some boundary changes policy in every feasible path; unknown if no path exists.
- **prazsek** — Two-change optional-transition predicate: under the two-transition cap, at least one boundary changes in some but not all viable policy paths; unknown if no path exists.
- **prazpem** — Central-boundary necessity predicate: between message positions three and four a policy transition occurs in every feasible path under the two-transition cap; unknown if no path exists.
- **prazsol** — Two-change singleton-source predicate: with a nonempty two-transition feasible-path set, at least one message marginal contains exactly one source identity; unknown if no path exists.
- **prazmur** — Bound-expansion source-growth predicate: at least one message admits a strictly larger source set under two transitions than under zero transitions.
- **prazrel** — Positive minimal-transition predicate: the minimum feasible number of policy transitions is strictly positive; unknown if no path exists.
- **arvpraznen** — Ordered policy path: a finite sequence containing exactly one allowance-policy index for each ordered message position.
- **bervpraznen** — Adjacent transition count: number of neighboring positions in an ordered policy path whose policy indices differ.
- **cirvpraznen** — Constant-policy run: maximal consecutive nonempty interval of positions assigned the same policy index.
- **dorvpraznen** — Change boundary index: one-based index of the message immediately before an adjacent policy transition.
- **ervpraznen** — Run-count identity: in a nonempty path the number of maximal constant-policy runs equals one plus the adjacent transition count.
- **forvpraznen** — Policy dwell length: number of message positions in one maximal constant-policy run.
- **gervpraznen** — Minimum dwell admissibility: path constraint requiring every maximal constant-policy run to contain at least a stated positive number of messages.
- **horvpraznen** — Policy return transition: a transition into a policy used in an earlier nonadjacent run of the same ordered path.
- **irvpraznen** — Change-cap feasible-path set: all observation-compatible ordered policy paths whose adjacent transition counts do not exceed a declared integer limit.
- **jorvpraznen** — Exact-change stratum: feasible paths having exactly a specified number of adjacent policy transitions.
- **kervpraznen** — Change-count histogram: indexed counts of feasible ordered policy paths according to their exact adjacent transition counts.
- **lorvpraznen** — Minimum-change level: smallest exact-change stratum with positive cardinality, undefined when every stratum is empty.
- **mervpraznen** — Transition allowance slack: a permitted maximum adjacent-transition count minus a feasible path's actual transition count.
- **norvpraznen** — Path-cap nesting test: for the same observations, verify inclusion of every lower-change feasible path in each higher-change feasible-path set.
- **orvpraznen** — Path-cap admission increment: number of previously excluded compatible policy paths admitted by raising a transition limit by exactly one.
- **porvpraznen** — Transition-count saturation cap: for n positive message positions, the cap n minus one beyond which no additional paths can be admitted.
- **qervpraznen** — Policy-position marginal: viable policy indices at one message position after constraining the complete ordered path.
- **rorvpraznen** — Source-position marginal: source identities at one ordered message position supported by at least one complete bounded-change policy path.
- **servpraznen** — Path edge marginal: ordered pairs of policy indices occupying a designated pair of adjacent positions in at least one complete feasible path.
- **torvpraznen** — Possible-change boundary set: boundary indices at which at least one complete feasible policy path changes index.
- **urvpraznen** — Forced-change boundary set: boundary indices at which every complete feasible policy path changes index, defined only for nonempty path sets.
- **vorvpraznen** — Forbidden-change boundary set: boundary indices at which every complete feasible path preserves its policy index, defined only for nonempty path sets.
- **wervpraznen** — Optional-change boundary set: indices permitting both a change and no change among complete feasible paths.
- **xorvpraznen** — Policy edge witness: a complete compatible path exhibiting a specified ordered transition or nontransition at a specified boundary.
- **yervpraznen** — Policy edge exclusion certificate: lower bound on transition count of any path containing a designated adjacent policy pair exceeds the allowed cap.
- **zorvpraznen** — Prefix minimum-switch cost: least number of transitions before and including a specified endpoint policy in an observation-compatible prefix.
- **avpraznen** — Suffix minimum-switch cost: least number of transitions after a specified starting policy in an observation-compatible suffix.
- **bevpraznen** — Position splice cost: sum of minimal prefix and suffix transition counts meeting at one common position-policy assignment.
- **cavpraznen** — Edge splice cost: minimal prefix cost at a left policy plus its indicator of difference from the right policy plus the latter's minimal suffix cost.
- **devpraznen** — Exact-count forward state: number of compatible prefixes ending at a stated policy with a stated exact transition count.
- **evpraznen** — Infeasible-path sentinel: a designated nonfinite minimum cost used when no observation-compatible prefix or suffix exists.
- **fevpraznen** — Path-count recurrence: sum of compatible predecessor path counts at the residual transition count after charging the current adjacent transition.
- **gavpraznen** — Transition-budget pruning: reject a partial policy path as soon as transitions already incurred exceed the allowed total.
- **hevpraznen** — End-to-end policy feasibility: existence of a compatible path spanning all message positions, distinct from mere local viability at each position.
- **ivpraznen** — Positionwise policy compatibility mask: bitset marking policies for which a single observation admits at least one source identity.
- **jevpraznen** — Source-conditioned path constraint: restrict each position's viable policies to those supporting its designated source identity.
- **kevpraznen** — Source-tuple minimum-change cost: least adjacent policy-transition count among complete paths supporting every entry of a specified ordered source tuple.
- **levpraznen** — Source-tuple change stratum: source tuples whose minimum-change cost is exactly a stated integer.
- **mevpraznen** — Source-tuple cap count: number of distinct ordered source tuples for which some supporting policy path respects the declared transition cap.
- **nevpraznen** — Path-first tuple enumeration: enumerate complete compatible policy paths then take the union of all ordered source tuples supported by them.
- **ovpraznen** — Tuple-first feasibility enumeration: enumerate source tuples and independently find a minimum-change supporting policy sequence for each tuple.
- **pevpraznen** — Bounded-path marginal correlation gap: product of source-position marginal cardinalities minus the number of distinct compatible source tuples under a transition cap.
- **qevpraznen** — Parsimony-only decoder: discard every feasible policy path except those attaining the smallest compatible adjacent-transition count.
- **revpraznen** — Parsimony exclusion failure: a true identity omitted by minimum-transition inference despite being retained by a declared higher transition cap.
- **sevpraznen** — Fixed-cap decoder: source inference using a transition cap fixed before seeing the evaluated batch rather than chosen from its minimum-change result.
- **tevpraznen** — Unrestricted-change decoder: source inference permitting every position to choose any locally admissible policy, without linking adjacent choices.
- **uvpraznen** — Independent decision with global conflict: a unique local identity in one message although no allowed complete path spans the entire batch.
- **vevpraznen** — Calibrated transition cap: least tested cap meeting a predeclared source-retention criterion on labeled calibration batches.
- **wevpraznen** — Calibration-holdout disjointness: no observed message instance participates in both selection of a cap and evaluation of that selected cap.
- **xevpraznen** — Change-cap extrapolation failure: a calibrated cap excludes true identities when the deployment sequence has transitions beyond the calibrated regime.
- **yevpraznen** — Forced-boundary false alarm: a boundary declared necessarily changing by the decoder where the generating policy actually remains unchanged.
- **zevpraznen** — Possible-boundary miss: a true change boundary absent even from the decoder's possible-change set.
- **avunpraznen** — Conservative source abstention: withhold a single identity assertion when its complete-path source marginal is empty or has multiple entries.
- **bevunpraznen** — Transition-path truth retention: the actual generating policy sequence is among all compatible paths within the allowed transition cap and supports the generating source tuple.
- **cevunpraznen** — Marginal-path distinction: membership of a true policy at each separate position does not by itself establish compatibility of their complete ordered path.
- **devunpraznen** — Model-outside waveform rejection: actual source has no supporting declared generating policy because observed pulse support violates the assumed channel family.

## Reproduce
Run `node research/Undamakna-069-Run.js` in the repository with standard Node, no dependency install/network. Regenerates all results and raw logs exactly. Six Wave-Log files retain every guided synthetic batch; six Inference-Log files encode bounded outputs in ascending K=0..5 as [path count, six policy bitmasks, six source bitmasks, five hexadecimal edge masks, possible boundary indices, forced boundary indices], edge bit index 6*p+q (zero-based), boundaries one-based. Includes exact histogram, labels, and tuple tests. Manifest hashes numbered files and inherited required dependencies. No prior numbered record overwritten.

## Fixed milestones and next
90% (nine of ten), change zero percentage points. No regression observed in tested code/logic; no independent blinded receiver team, no sealed assets or key transmitted. Engineering completion only, not a probability. Lirun and Mavi independently encountering Undamakna and striving for planetary unity yet fighting over how to protect Earth remain fictional lore; universal convergence and optimality are hypotheses. Next: isolate invalid messages through a bounded erasure/contamination model without true labels; compare global-drop inference with local fallback, measure false unique decisions and false erasure, preserve the blind protocol.