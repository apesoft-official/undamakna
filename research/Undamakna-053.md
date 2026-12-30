# Undamakna 053 — Correlated receiver clocks and measured sparse-period ambiguity
Apesoft Canada experimental language research · 29 December 2026

## Ledger and continuity

3,220 inherited active entries from verified 052 (3,028 from 001–048, 64 in each of 050–052), plus 64 new provisional defined base terms, zero retired: 3,284 active, comprising 3,156 base and 128 lexicalized compounds. The 64 unregistered proposals from 049 remain excluded. Reconstructed the entire 052 active dictionary and verified its previous SHA-256. All new forms and normalized glosses differ from the inherited entries and one another; every active signal code is prefix-free. Manual conceptual comparison targets prior calibration, harmonic ambiguity, source-cut and period-support terms, without claiming complete semantic nonduplication or cross-human-language novelty. Mathematical audit leaves inherited exact rational division (div), zero (nul), Euclidean remainder (rem), fraction (fra), undefined (vekra), signed inverse (neg), and strict comparisons (les, gorin) untouched. The new mathematics is positive interval division under equality constraints, clock-partition refinement, and quantified joint feasibility.

## Identifiability advance

Sweep 052 reconstructed exact calibrated period unions independently for each labelled observation and intersected them to test whether a common nominal period is possible. That rule is exact only if the admissible calibration factors can vary independently. Multiple pilots recorded by the same physical receiver clock must instead share a single unknown positive multiplier. Source identity and receiver-clock identity are different: two different transmitters can be measured by the same receiver clock, or one transmitter can be measured by two receiver clocks.

Define T > 0 as nominal period, I_i as the finite union of closed positive local observed-period intervals for pilot i, and g(i) as its known receiver-clock group. Let C_g=[a_g,b_g] denote the positive group scale interval. Each resolved pilot requires T*s_g in I_i, with the same s_g in C_g for every member of its group. If L_g is the exact intersection of resolved I_i for that group, the feasible T values are the union of [l/b_g,h/a_g] for each component [l,h] in L_g. Intersect the group quotients and the declared positive nominal domain. This is necessary and sufficient under the finite-union, constant multiplicative scale model: choose a component containing T*s_g; equivalently the interval [l/T,h/T] meets C_g. Group factors may then be chosen independently. Closed endpoint equality is admissible.

Unknown observations impose no local exclusion. If a known intersection contradicts, exclude even in the presence of unresolved members; otherwise incomplete evidence remains unresolved, not positive physical source identity. All-unresolved groups are vacuous in the supplied domain. Invalid calibration or group metadata returns unresolved with an explicit reason rather than a physical exclusion. This is deterministic possible-set reasoning, not a statistical posterior.

A quantitative counterexample: two exact local periods 30 and 33, scale range [1,1.1]. Independent receiver variables s1=1 and s2=1.1 admit a shared nominal period 30. A shared scale would need to be two values at once; no nominal period fits. This disproves the competing interpretation that intersecting projected supports is exact regardless of scale correlation. Similarly, a boundary local overlap [10,11] intersect [11,12] is exactly the point 11, not empty.

## Partition uncertainty and mathematical tests

Under fixed compatible per-group calibration bounds, refining a clock partition only removes equality constraints, so the feasible set cannot shrink. If the partition is itself uncertain, report possibility as union over admissible valid partition models and necessity as intersection over those models. Neither is probability or proof of actual truth. A nominal value surviving only some models is partition-dependent. If fully independent clocks are allowed with unchanged bounds, their support contains all stricter models; imposing the common-clock model without evidence would be unsafe.

The tests use three finite local-period supports with each of seven nonempty subsets of {2,4,6} and one unresolved state, all 512 ordered combinations; all five partitions of three labels, three calibration ranges, and 24 positive half-integer proposed nominal periods. Independent conditional-scale oracle enumerates support components at each T and checks group scale bounds directly. After an initial 15 mismatches traced to the oracle neglecting T=1/2 outside the nominal domain [1,300] (all-unresolved case), the domain-corrected rerun achieved 184,320/184,320 oracle checks, zero mismatches; 7,680/7,680 status checks. No false refinement shrinkage on the grid; 4,530 candidate tests were admitted only by independence relaxation. This grid comparison is not exhaustive of continuous inputs; the interval identity above supplies the model-level derivation.

For the finite uncertain-partition family, tested all 31 nonempty subsets of the five partitions across 512 support combinations and 12 integer nominal candidates, under identical [1/2,3/2] bounds. 190,464 possibility/necessity comparisons against separately computed pointwise Boolean quantifiers passed, with 16,938 partition-dependent candidate cases. All 98,304 cases including the independent partition satisfied the dominance rule. Empty partition family is invalid. Arbitrary unequal group-specific bounds are not covered by this family monotonicity test; merge only with compatible individually justified bounds.

## Sparse sampled-wave phantom clique

The previous sweep's nontrivial phantom clique was only a stipulated finite set construction. This sweep constructs detected timing observations from sampled pulses. Use an eleven-original-event ordinal-span bound, at least three retained onsets, zero or one optional discarded observed edge, and exact positive local period reconstruction. Three sparse trains are:
- A: 0, 60, 120, 180, 240, 300 sample indices.
- B: 0, 90, 180, 270.
- C: 0, 180, 360.

At zero jitter and exact scale, A supports {30,60}; B supports {18,22.5,30,45,90}; C supports {36,45,60,90,180}. All pairs overlap: A/B at 30, A/C at 60, B/C at 45 or 90. The triple intersection is empty. Generator nominal periods are 30,30,60 with retained ordinal steps 2,3,3. Missing events explain the harmonic aliases; no alphabet is used to compute these time-support sets, but the ordinal, calibration, noise and pulse model are supplied. This is a signal-grounded counterexample to pairwise-only compatibility.

Wave stress: for square and shaped synthetic pulse envelopes, four scenarios (shared/independent receiver clocks, narrow/wide valid calibration bounds), 120 batches of three traces per scenario/medium, total 960 batches and 2,880 sampled traces. A quarter of batches use a true common nominal 30 period, others use the sparse counterexample's physical periods 30,30,60. Random scale 0.93–1.07; narrow bound centered on true scale ±0.005, wide bound [0.9,1.1]; unknown phase; gain 0.28–1; bounded onset integer jitter ±2 samples with quantization; additive sample noise ±0.04; optional one inserted separated false onset; supplied local jitter bound five. Local range [8,220], minimum retained events 3, maximum ordinal count 11. Onset threshold 0.1. Actual original events can be heavily deleted in these sparse fixtures; these are not the same density as 052.

All 2,880 detected onset lists exactly matched injected lists (1,392 extra onsets), and all 2,880 generating nominal periods survived individually. All 960 true A/B common-period checks and 240 true triple controls retained period 30. All 960 batches admitted every pair; of 720 noncommon batches, joint support excluded 355 phantom cliques and still admitted 365 (50.69%), a documented limitation. Among correct shared-clock models, 235 joint exclusions occurred; 132 of those remained possible after the independent-clock relaxation. In the two broad independent-clock scenarios only 6 of 180 negative-control batches were excluded, showing how broad independent calibration allows harmonic ambiguities. These are dependent synthetic trials; not claims of real-world accuracy, source-count recovery, or universal robustness.

Misspecification control: 200 pairs of full 11-event sampled pulse trains share nominal period 30 but have receiver scales 0.9 and 1.1. Detected all 400 traces exactly. Correct independent calibration retains the true period in all 200; incorrectly constraining them to share a clock falsely excludes all 200. The strict model must therefore be used only when equality of receiver scales is independently justified. The two waveform shapes are simulations of pulse envelopes, not physical recordings or proof of cross-species interpretation.

## Grammar and wave transport

Eight new executable typed predicates are the first eight dictionary entries below. Prefix varkor, varkal and krevneg retain strong Kleene conjunction/disjunction/negation (0 false, 1 true, 2 unresolved). Membership here means candidate compatibility with stated evidence, not independently established physical truth. Each context supplies typed local supports, receiver grouping, scale interval, nominal candidate, candidate group scale and optionally domain. The two partition-family predicates use the common-clock versus all-independent hypothesis pair with equal compatible bounds in the fixtures. Unresolved data and invalid assignments are distinguished from a contradiction.

Worked example: varkor kralvex krevneg kraltun means “the shared calibration model excludes something still admitted by independent calibration, and the selected period does not survive every declared partition model.” True for exact local periods 30 and 33 with [1,1.1] scale uncertainty and candidate nominal 30.

At exact left-nested depth d, 8 atoms and two ordered binary operators with one additional atom per layer yield 8*16^d distinct syntax strings. Generated counts for d=0,1,2 are 8,128,2048; plus eight unary negations gives 2,192 actually tested syntax trees, not vocabulary. All parse/serialize exactly; 19,728 evaluations over nine explicit fixtures agree with the separate possible-truth-set evaluator; 71 distinct observed truth profiles are not proven unique meanings. Eight malformed strings rejected. Sixty-four sampled distinct statements (310 tokens) were transmitted with the full lexicon in known-grid aligned synthetic acoustic and optical digit carriers. Both decode all 3,284 words, all 64 statements and every one of 26,606 digits per medium; no digit errors. The 6,568 lexical word transmissions are separate from 128 statement transmissions. All prior code assignments unchanged, append branch [76,64,64,74,zero-based new-word ordinal]. The known-code wave simulation assumes symbol boundaries and digit frequencies; the receiver has the dictionary, not an independent decipherment challenge. Only the eight new atoms have executable contextual semantics; the other 56 are defined specialized research vocabulary, not individually learned from signals.

## Fixed milestones and next study

Engineering milestone score 90%, unchanged (9/10). No milestone awarded. Independently re-executed 052 timing test, matching its full previous exact result object (2,400 traces and 512 finite support checks). This is one regression test, not a replay of every earlier Python experiment. Milestone 10 remains open: independent blind meaning recovery and replication have not occurred. Sealed challenge materials and private answer keys are not included or transmitted; no independent investigator contacted or exposed. All current results are simulated, with informed models or known codebooks. No proof of universal convergence or universal decipherability. The fictional Lirun and Mavi independently discover Undamakna, pursue planetary unity, and paradoxically fight over how to protect Earth.

Next experiment: reduce overly broad calibration ambiguity by extracting receiver-scale equality evidence from independently marked timebase reference events; test partial and uncertain correlation, possible drift within one shared clock, false equality, and robust grouped bounds under bounded affine time warps. Preserve the blind protocol. The public-ready incremental files and cumulative active lexicon are prepared separately from the private master; actual public publication must wait for the verified authorized destination.

## New dictionary, registration order

- **kralzem** — Selected nominal-period candidate lies in the joint receiver-clock-group support computed by intersecting local intervals before scale conversion.
- **kralvex** — Selected complete clock-group model has empty joint nominal-period support while independent per-pilot calibration relaxation has nonempty support.
- **kraltun** — A selected nominal-period candidate survives every member of a declared finite family of possible receiver clock partitions.
- **kraldor** — A selected nominal-period candidate survives at least one member but not every member of a declared finite family of clock partitions.
- **kralhev** — A selected verified shared multiplier is compatible with all resolved local periods at the proposed positive nominal period.
- **kralmiv** — A selected unresolved pilot imposes no local-period restriction on the grouped calculation and the other resolved pilots remain mutually compatible.
- **kralpav** — The selected shared-clock group's resolved local support intersection is nonempty but its quotient does not meet the declared nominal-period domain.
- **kralzan** — A selected zero-width common local-period witness remains feasible at the exact closed calibration boundary.
- **alcravik** — Receiver-clock equivalence partition, assignment of pilot labels to groups whose receiver time-scale multipliers are constrained to be identical.
- **belcravik** — Shared receiver multiplier, one positive scale variable applied to the local periods of every pilot within a particular clock-equivalence group.
- **celcravik** — Clock-equivalence distinction, two signals may originate from different transmitters while being timestamped by one receiver clock.
- **delcravik** — Shared-clock intersection-before-normalization rule, intersect local period unions within a clock group before dividing by that group's calibration interval.
- **elcravik** — Independent-clock projection relaxation, replace each common receiver scale variable with a separate variable having the same individual bounds.
- **felcravik** — Correlation-loss false admission, a nominal candidate feasible after independent projection but infeasible when the given shared receiver variable is enforced.
- **gelcravik** — Cross-group nominal meet, intersection of normalized period supports from distinct clock groups after solving each group's common local period.
- **helcravik** — Clock-partition refinement, split one or more existing receiver-scale groups without merging any previously separate ones.
- **alcrenik** — Clock-partition coarsening, impose equal receiver multipliers across previously separate groups while retaining their original compatible bound constraints.
- **belcrenik** — Fixed-calibration refinement monotonicity, every feasible nominal period under common-scale constraints remains feasible under their removal with all individual scale bounds fixed.
- **celcrenik** — Strict refinement enlargement witness, a period belongs to the refined clock partition's support but not to the original coarser partition's support.
- **delcrenik** — Partition-family possibility support, union of feasible nominal-period sets over all admissible receiver-clock partitions.
- **elcrenik** — Partition-family necessity support, intersection of feasible nominal-period sets over all admissible receiver-clock partitions.
- **felcrenik** — Partition-dependent nominal period, point in the partition-family possibility support but outside its necessity support.
- **gelcrenik** — Partition-independent exclusion, a period ruled out under each admissible valid clock partition.
- **helcrenik** — All-singleton partition dominance, if completely independent clocks are permissible and bounds unchanged the union over clock-partition hypotheses equals the independent-clock support.
- **algrevik** — Local clock product constraint, a positive nominal period multiplied by a receiver scale equals the compatible observed sample-period value.
- **belgrevik** — Group-scale conditional feasible set, all shared multiplier values compatible with the specified nominal period and every resolved local support in that group.
- **celgrevik** — Conditional scale-component quotient, divide one local-period interval's endpoints by a fixed positive nominal-period point to obtain a permitted receiver-scale interval.
- **delgrevik** — Component-tuple scale witness, one common scale interval obtained by choosing one local support component from each resolved member then intersecting their conditional scale ranges.
- **elgrevik** — Group-calibration bound violation, a candidate group scale lies outside the independently specified lower and upper multiplier limits.
- **felgrevik** — Nominal-domain clipping after grouped quotient, remove periods outside the declared positive nominal-period search range after shared scale feasibility is projected.
- **gelgrevik** — All-unresolved group vacuity, a group with no resolved pilot places no timing restriction on the nominal period within the declared domain.
- **helgrevik** — Invalid calibration contract refusal, nonpositive or reversed scale bounds or invalid group assignments produce unresolved inference rather than a physical impossibility verdict.
- **aldrevim** — Sparse periodic witness, detected onsets produced by a proper subset of the original equally spaced ordinal events with known maximum ordinal span.
- **beldrevim** — Normalized sparse ordinal spacing, difference between successive retained original integer event indices after shifting the first retained index to zero.
- **celdrevim** — Sparse harmonic divisor support, feasible local periods obtained by dividing the exact retained equal spacing by permitted positive ordinal gaps.
- **deldrevim** — Ordinal-span divisor ceiling, largest constant positive retained ordinal gap with product of that gap and one less than retained-event count not exceeding the supplied original span.
- **eldrevim** — Sparse timing triple fixture, six onsets spaced sixty samples, four spaced ninety samples and three spaced one hundred eighty samples under the specified eleven-event bound.
- **feldrevim** — Pair-specific harmonic explanation, a common period for one pair of sparse pilots that need not equal the common period for another pair.
- **geldrevim** — Sparse witness shared-period obstruction, the exact empty intersection among three detected sparse pulse trains despite their distinct pairwise harmonic explanations.
- **heldrevim** — Physical fixture versus abstract support distinction, reconstructed period unions from sampled pulses are evidentially different from manually stipulated sets of candidate periods.
- **alvelzik** — Matched-period witness positive control, generate all selected sparse pilots at one nominal period while retaining different permitted ordinal patterns.
- **belvelzik** — Mismatched-period witness negative control, generate a set in which at least one selected pilot has a different nominal period while permitting its pairwise alias overlaps.
- **celvelzik** — Correct-clock joint truth retention, simulated true nominal period belongs to the joint group support under the actual receiver clock partition and valid calibration bounds.
- **delvelzik** — Clock-misspecification false exclusion, a valid common nominal period is rejected only because distinct receiver scale variables were incorrectly constrained equal.
- **elvelzik** — Clock-group stress contraction count, number of simulated batches ruled out by a correct shared-clock model that were not ruled out by the independent per-pilot relaxation.
- **felvelzik** — Noncommon-period residual admission count, count of negative-control batches with a nonempty joint support even though their generating nominal periods were not equal.
- **gelvelzik** — Pair-level positive truth retention, count of positive-control label pairs whose compatible support contains their generator's common nominal period.
- **helvelzik** — Cross-medium sparse-pulse consistency check, reproduce grouped timing conclusions on two separately simulated pulse-envelope media without claiming physical capture.
- **alzerkim** — Calibration-width ablation, compare narrow independently justified multiplier intervals against wider valid intervals without changing the underlying equality-constraint rule.
- **belzerkim** — Common-scale wide-bound immunity to relative mismatch, a disjoint local-period intersection remains disjoint regardless of how wide the same positive group's scale bounds become.
- **celzerkim** — Independent-scale wide-bound alias enlargement, allowing larger separate receiver-scale intervals can admit nominal periods previously excluded under narrow separate bounds.
- **delzerkim** — Known-clock equality evidence requirement, receiver metadata or independent measurement must justify grouping clocks before a stricter shared-scale exclusion may be trusted.
- **elzerkim** — Clock-group assignment sensitivity, change in nominal feasibility induced by replacing the stated receiver-scale equivalence partition with another candidate partition.
- **felzerkim** — Unknown clock-partition conservative relaxation, retain a nominal period when at least one permitted valid clock assignment can support it rather than assuming the strictest partition.
- **gelzerkim** — Group-local exact-endpoint witness, zero-width local intersection formed when closed support boundaries of members coincide.
- **helzerkim** — Simulated clock-correlation counterexample, local periods thirty and thirty-three each fit nominal thirty with scales one and eleven tenths respectively yet no single shared scale works.
- **alnervik** — Per-period calibration-oracle comparison, test grouped projection membership at an explicit nominal point using separately computed conditional receiver-scale feasibility.
- **belnervik** — Oracle nominal-domain discrepancy, mismatch caused when one test includes points outside the specified positive nominal search region and the other excludes them.
- **celnervik** — Group-validity truth classification, status true for compatible fully resolved groups, false for known conflict, unresolved for compatible incomplete evidence or invalid contract.
- **delnervik** — Grouped period candidate witness reconstruction, retain chosen clock-group local support values and compatible scale witnesses for a claimed nominal period.
- **elnervik** — Shared-clock conditional field typing, distinguish local sample periods, nominal time periods, dimensionless receiver multipliers and clock partition identifiers.
- **felnervik** — Calibration equality versus oscillator equality, equality of receiver scale parameters does not itself establish equality of physical source periods.
- **gelnervik** — Sparse-trace ambiguity failure mode, multiple ordinal assignments yield different viable periods when too many original events are unobserved.
- **helnervik** — Clock-link provenance state, whether a claimed receiver-scale equality has verified, disproven or unresolved independent evidence.