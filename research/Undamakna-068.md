# Undamakna 068 — Unknown corruption policy and shared-world inference

30 December 2026 · Apesoft Canada · Verified computational research. Continues 067; no new blind milestone credit.

## Ledger and scope
4,180 inherited active headwords; 64 newly defined base headwords; zero retired; 4,244 active (4,116 base, 128 lexicalized compounds). No aliases, normalized spelling or exact normalized gloss collisions against the inherited registry or the 37 draft labels. These are provisional technical definitions, not proof of human-independent semantic uniqueness; generated expressions do not count as words. The arithmetic foundation retains division, fractions, zero, remainder, signed arithmetic, comparison and undefined cases from earlier sweeps. No arithmetic redefinition. New terms concern mathematical inference under channel uncertainty.

## Model and experiment
Use the eight-source normalized calibration catalogue, four capture settings, pulse width alphabet {2,3,4}, independent calibration parameters per capture and aggregate candidate-specific deletion/insertion counts inherited from 067. Each source i has a set of policy-assigned cap pairs b_p(i). An observation is compatible with source i under policy p iff a complete cost frontier for i has a member coordinatewise within b_p(i). In a pairwise design the hidden policy may differ between competing hypothetical worlds. A shared policy is legitimate across messages within one world only if the acquisition premise warrants it.
 
Let F(C,i,j) be the complete inherited common-observation cost frontier for schedule C and source pair i,j. Same-policy ambiguity exists iff some p permits a vector in F under (b_p(i),b_p(j)); cross-policy ambiguity allows p,q independently. Replace the two sets of caps by coordinatewise maxima to obtain a further relaxation. Thus same-policy ambiguity implies cross-policy ambiguity implies envelope ambiguity; separation goes in the reverse direction. For total caps t_i,t_j also require d_i+e_i<=t_i and d_j+e_j<=t_j with each component <=2. The smallest rectangle enclosing each integer triangle has cap min(2,t) in both coordinates. All constraints are integer and exact within the inherited model.
 
Evaluated 126 schedules (including zero), 28 unordered rivals, five declared families (three original policies and their reversals grouped in pairs, all six, all nine uniform rectangles). 455,112 ordered cross-policy judgments; 1709 schedule/pair/family rows lose a same-policy-only separation, 764 lose a cross-policy separation under the envelope. Zero inclusion errors; 18 inherited coverage rows reproduced, 0 errors. All five families have minimum five across all three scopes and 21 minimum schedules; this equality is catalogue-specific and does not erase the pair-level differences.
 
For 25 ordered total-cap pairs in 0..4, 88200 pairs tested; 5971 exact separations lost with the rectangular hull, zero inclusion errors. Exact and relaxed minimum lengths match in all 25 profiles (range one to five). No proof for other shapes, budgets or calibration laws.
 
### Concrete common signal witness
For source 0 vs 3, two occurrences of capture setting index 3, clean/double or reverse policy family, the shared assignments [0,0,2,2] and [2,2,0,0] cannot admit a joint cost. Different policies permit [2,2,2,2]. Recomputed nondominated costs [[2,2,2,0],[1,2,2,1],[0,2,2,2]]. Selected witness [2,2,2,0]: in the two captures common onset sets are [20,170,180,185,470,621] and [20,170,470,621]; width two. These supports reconstruct both source hypotheses under different policies, not under the same one. The stored exact calibration certificates reproduce both ideal lists. Witness audit: {"oracleMaps":0,"oracleEmissionAssignments":0,"oracleOutputKeys":0,"oraclePairs":0,"oracleMismatch":0,"localCalls":4,"localSteps":382,"stateVisits":75043,"matchingTransitions":323241,"witnessChecks":24,"witnessErrors":0,"calibrationWitnessChecks":0,"calibrationWitnessErrors":0}. The result is an explicit counterexample to the interpretation that a policy unknown to the receiver can be assumed identical across competing possible worlds.
 
## Simulated observations
Exact support-completion algorithm computes per-source observation-conditioned nondominated edit costs; small independent exhaustive oracle enumerated 28788 emission assignments, retained 23288, produced 783 distinct support keys across six maps; 4698 frontier comparisons, 42282 cap tests and 2167 witness checks, all zero discrepancies. The small oracle is finite, not a proof of the full continuous receiver.
 
In batch tests three message instances share one latent policy, with 2, 3 or 4 repeated captures at setting index 3; a slack-budget regime at three captures. Each message's candidate-policy incidence is computed from its observation. Restrict each message to policies simultaneously supporting at least one identity for every message; preserve joint source tuples rather than equating their count to the product of separate marginals. An explicit independent tuple enumeration oracle checked 384 batches (including adversarial regimes); 0 mismatches. Known-policy, independent unknown-policy, shared unknown-policy, rectangular envelope tracked separately. Full logs include onset lists, widths, exact rational calibration parameters, emissions, frontiers and survivor lists.
 
Across four in-model regimes, 864 message instances and 2592 simulated pulse captures: independent unknown-policy unique correct 689, pooled 726, known policy 794; true identity retained in all 864, no false unique. Full-cap 2-capture pooled 103/216 vs independent 84/216; 3-capture 206/216 vs 194/216; 4-capture 216/216 vs 215/216. Slack three-capture pooled 201/216 vs 196/216. In mixed-policy counterexamples with 144 messages, pooling produced 63 conflicts and 3 false unique results; independent decoding retained all 144. With out-of-model widths, pooled 138/144 conflicts and only 6 true identities retained; independently 91 conflicts and 53 retained. The detector is not a guarantee under misspecification; an apparent unique answer is not proof. Acquired support segments are simulated, not sensor recordings. There were 4 additional explicit reconstructed traces, both candidate sources retained in both rival-world renderings; no same-policy joint support.
 
## Formal compositional grammar
Eight new scoped predicates take stated design context, either family/schedule or permitted sum-cap pair. Inapplicable/unavailable scope evaluates unknown, not false. Prefix varkor (and), varkal (or), krevneg (not) retain strong Kleene three-valued occurrence semantics. Do not use this evaluator as correlated-world supervaluation: a repeated unknown atom does not magically become independently observed. New scope rules distinguish cross-world policy choice, shared-world policy inference, and sum-cap constraints.
 
Worked: **varkor zundren zunmin** = same-policy and cross-policy full separation; in a family/schedule context where only some pairs separate it is false. **varkor zunmur krevneg zuntor** = triangle minimum at most three AND not envelope full separation; triangle context lacks the latter scope so the result is unknown. **varkor zunsek zunpem** = both relaxation losses occur, testable by two distinct pair witnesses in the same declared context, not necessarily one shared pair. NOT never promotes unknown to true.
 
For a restricted left-growing family of well-typed formulas, choose one of 8 atoms, then append any atom under AND or OR: 8*16^d syntactic possibilities at depth d. Tested d=0..3: 8,128,2048,32768 plus 8 unary negations = 34,960 distinct structures, no parse/serial failures. 656 recorded contexts collapsed to 11 distinct input truth vectors; 384,560 evaluations, zero oracle discrepancies, 168 distinct observed truth profiles, not 34,960 unique meanings. Eight malformed inputs rejected. General grammar can construct many more expressions; untested combinations not credited.
 
## Wave and representation regression
All 4,244 active entries have distinct prefix-free codes; 4,180 prior codes unchanged. Sweep 068 branch uses slots [76,64,64,80,72,i] with base-nine pairs over digits 9..17. Simulated acoustic phase/gain/noise using 64 samples per slot, optical nine-channel noisy readings. 37592 digits per medium, zero digit errors, 4,244/4,244 word round trips and 64/64 sampled grammar statements per medium (296 grammar word tokens). Code-to-word mapping supplied, not spontaneous language comprehension. No hardware, speech-pronunciation or independent investigator claims. No new physical tests.
 
## Definitions
- **zundren** — Same-policy full-separation predicate: every unordered source pair is incompatible with a shared member of the stated allowance-policy family in both rival worlds.
- **zunmin** — Cross-policy full-separation predicate: every unordered source pair is incompatible even when the two rival worlds may select different members of the stated allowance-policy family.
- **zuntor** — Envelope full-separation predicate: all rival pairs remain incompatible after independently maximizing each candidate's deletion and insertion allowances over the policy family.
- **zunsek** — Hidden-policy separation-loss predicate: at least one pair incompatible under every shared policy becomes compatible when rival worlds can select distinct policies.
- **zunpem** — Envelope separation-loss predicate: at least one pair incompatible under all rival policy choices becomes compatible under their coordinatewise budget envelope.
- **zunsol** — Zero cross-policy coverage predicate: no rival pair is incompatible under every ordered selection of two policies from the declared family.
- **zunmur** — Three-capture triangle optimum predicate: with sum-bounded edits per identity, a fully separating nonempty schedule of at most three captures exists.
- **zunrel** — Triangle relaxation gap predicate: for some tested schedule, more source pairs are excluded by sum-bounded edit allowances than by their rectangular hull.
- **arvzunen** — Policy family: a specified nonempty set of functions from source identities to aggregate edit allowance pairs.
- **bervzunen** — World-indexed policy selection: independently choosing an allowed budget-labeling function for each counterfactual source hypothesis.
- **cirvzunen** — Shared-world policy selection: all messages in one candidate world use one common member of the allowed family.
- **dorvzunen** — Policy-support set: members of the family under which a stated source identity can explain the complete observed capture sequence.
- **ervzunen** — Joint source-policy survivor: ordered pair of source identity and policy that jointly fits a specified observation.
- **forvzunen** — Policy marginal: set of policy indices appearing in at least one observation-compatible source-policy pair.
- **gervzunen** — Source marginal: projection of a source-policy survivor relation onto its source-identity coordinate.
- **horvzunen** — Policy fiber size: number of compatible source identities for one fixed policy after a stated observation.
- **irvzunen** — Source fiber size: number of compatible policies for one fixed source identity after a stated observation.
- **jorvzunen** — Policy-confounded source pair: two rival identities compatible with the same observations only through disjoint nonempty policy-support sets.
- **kervzunen** — Policy-exclusive observation: observation compatible with at least one source under exactly one allowed policy.
- **lorvzunen** — Source-exclusive observation: observation compatible with exactly one source despite multiple possible policy explanations.
- **mervzunen** — Joint-exclusive observation: observation with exactly one surviving ordered source-policy pair.
- **norvzunen** — Family-wide emptiness: no source-policy pair in the stated family can account for the observed sequence.
- **orvzunen** — Same-policy rival diagonal: ordered policy choices constrained to have identical first and second policy indices.
- **porvzunen** — Off-diagonal rival policy cell: ordered pair of unequal policy indices assigned to competing source hypotheses.
- **qervzunen** — Rival policy matrix: binary matrix indexed by ordered policy choices, marking whether each admits a common observation of the fixed rival identities.
- **rorvzunen** — Policy matrix diagonal count: number of feasible common-observation entries lying on the diagonal of that matrix.
- **servzunen** — Policy matrix off-diagonal count: number of feasible common-observation entries whose two policy indices differ.
- **torvzunen** — Cross-only rival cell witness: feasible off-diagonal cell of a rival policy matrix having an entirely infeasible diagonal.
- **urvzunen** — Candidate budget-image set: distinct allowance pairs assigned to one identity by at least one member of a policy family.
- **vorvzunen** — Unrealized envelope pair: coordinatewise maximum of a candidate's budget-image set that is absent from that image set.
- **wervzunen** — Envelope-only compatibility witness: common observation admitted under the two candidate envelopes but under no actual ordered assignment of allowed policies.
- **xorvzunen** — Budget-image incomparability: two allowance pairs in the image of one candidate, each exceeding the other in one coordinate.
- **yervzunen** — Policy-product duplication: two distinct ordered policy choices induce identical rival allowance quadruples.
- **zorvzunen** — Diagonal budget quotient: set of distinct ordered rival allowance quadruples attained by choosing one same policy for both sources.
- **avzunen** — Cross budget quotient: set of distinct ordered rival allowance quadruples attained by independently choosing each source's policy.
- **bevzunen** — Diagonal quotient deficit: number of cross-budget quotient elements absent from the diagonal budget quotient.
- **cavzunen** — Family restriction certificate: verify that every remaining policy was in the original family before removing unneeded policies.
- **devzunen** — Family monotone coverage test: check that expanding the policy family cannot increase the number of robustly excluded pairs for fixed observations or schedule.
- **evzunen** — Total-edit cap: upper bound on the sum of deletion and insertion counts across all captures for one candidate.
- **fevzunen** — Integer triangular allowance: set of nonnegative integer deletion and insertion pairs with each component at most two and total at most a declared bound.
- **gavzunen** — Triangular allowance boundary: integer pairs in the triangular allowance attaining its declared sum cap.
- **hevzunen** — Triangle rectangular hull: smallest axis-aligned nonnegative integer budget box containing an integer triangular allowance.
- **ivzunen** — Hull excess cell: deletion-insertion pair inside the rectangular hull but outside the corresponding triangular allowance.
- **jevzunen** — Sum-cap residual: total allowed edits minus the aggregate deletion plus insertion count of a candidate witness.
- **kevzunen** — Joint triangular rival filter: require each rival's respective edit-count pair to satisfy its own triangular allowance.
- **levzunen** — Triangular relaxation-only rival: candidate pair with a common-observation cost in the two rectangular hulls but none in the exact triangles.
- **mevzunen** — Triangle lattice size: count of allowable integer deletion-insertion pairs for a stated component and total cap.
- **nevzunen** — Triangular optimum parity: exact triangular and hull-relaxed design models attain the same least separating length for a specified ordered sum-cap pair.
- **ovzunen** — Shared-policy batch: finite sequence of distinct message instances constrained to one common latent policy while allowing separate source identities.
- **pevzunen** — Independent-policy batch relaxation: let each message instance independently choose a fitting policy from the declared family.
- **qevzunen** — Batch policy intersection: intersect nonempty policy marginals from individual messages to obtain those simultaneously compatible with the whole batch.
- **revzunen** — Pooled source projection: retain a message's identity only if a supporting policy is in the batch policy intersection.
- **sevzunen** — Pooling rejection increment: number of independently retained per-message source candidates removed by imposing the batch's shared policy.
- **tevzunen** — Batch tuple survivor: ordered list of one source identity per message for which at least one same policy supports every entry.
- **uvzunen** — Tuple-policy incidence: relation associating surviving source tuples with the exact policies supporting all their components.
- **vevzunen** — Projection-product excess: tuple count obtained by independently multiplying pooled source-marginal sizes minus the actual shared-policy tuple count.
- **wevzunen** — Cross-message incompatibility witness: independently possible identities at distinct messages whose supporting policy sets have empty intersection.
- **xevzunen** — Mixed-policy violation: a batch generated by different policies at different messages despite a decoder assuming a single batch-wide policy.
- **yevzunen** — Batch-wide policy misspecification exclusion: a real source tuple omitted because no allowed common policy supports all its observations.
- **zevzunen** — Policy-neutral batch message: message observation whose policy marginal includes the entire declared family.
- **avunzunen** — Per-message policy necessity: policy index appearing in every feasible batch explanation of a specified message identity.
- **beunzunen** — Onset-support completion: choose a set of possibly overlapping allowed-width pulses whose sample mask matches the specified binary observation.
- **ceunzunen** — Observation-conditioned edit frontier: nondominated aggregate deletion-insertion costs for a fixed candidate matched to one observed capture sequence.
- **deunzunen** — Out-width contradiction: a binary pulse support not representable by the declared width alphabet and admitted gaps, regardless of source-onset edits.

## Reproduce and audit
Run `node research/Undamakna-068-Run.js` from repository root; deterministic seeds, standard Node, no network. Design log encodes each row's pair details in inherited lexicographic pair order: [same-policy bitset, cross-policy hexadecimal bitset at position 9*p+q (0-based), envelope ambiguity boolean as integer]. Family membership and ordered policy arrays are in Results. Triangle log records exact/relaxed separation counts and pair gaps. Eight Wave-Log files retain every batch. The runner checks exact equality with results and logs. Dependencies are 063 Calibration and its 059/060 Core imports, 067 Results, 067 Design-Log and Dictionary. The numbered manifest hashes both new and required inherited files. Prior failures remain in numbered records.
 
## Milestones and next
9/10, 90%, change 0 percentage points; no regression in passed milestone evidence; milestone 10 independent blind recovery remains untested and no sealed materials or investigators were exposed. The fixed checklist is unchanged. This is engineering completion percentage, not probability of universal decipherability. In the lore, Lirun and Mavi independently discover Undamakna and aspire to planetary unity but fight over Earth's protection; universal convergence or optimality is fictional or an unproven hypothesis. Next: test bounded piecewise policy changes and calibrated abstention on known-code batches, comparing exact change-point tuple survival with independent-policy and fixed-policy baselines. Do not alter the blind protocol.