# Sweep 069 additions

[Dictionary index](../README.md) · [Source record](../research/Undamakna-069.md)

| Headword | Definition | Record |
|---|---|---|
| arvpraznen | Ordered policy path: a finite sequence containing exactly one allowance-policy index for each ordered message position. | 069 |
| avpraznen | Suffix minimum-switch cost: least number of transitions after a specified starting policy in an observation-compatible suffix. | 069 |
| avunpraznen | Conservative source abstention: withhold a single identity assertion when its complete-path source marginal is empty or has multiple entries. | 069 |
| bervpraznen | Adjacent transition count: number of neighboring positions in an ordered policy path whose policy indices differ. | 069 |
| bevpraznen | Position splice cost: sum of minimal prefix and suffix transition counts meeting at one common position-policy assignment. | 069 |
| bevunpraznen | Transition-path truth retention: the actual generating policy sequence is among all compatible paths within the allowed transition cap and supports the generating source tuple. | 069 |
| cavpraznen | Edge splice cost: minimal prefix cost at a left policy plus its indicator of difference from the right policy plus the latter's minimal suffix cost. | 069 |
| cevunpraznen | Marginal-path distinction: membership of a true policy at each separate position does not by itself establish compatibility of their complete ordered path. | 069 |
| cirvpraznen | Constant-policy run: maximal consecutive nonempty interval of positions assigned the same policy index. | 069 |
| devpraznen | Exact-count forward state: number of compatible prefixes ending at a stated policy with a stated exact transition count. | 069 |
| devunpraznen | Model-outside waveform rejection: actual source has no supporting declared generating policy because observed pulse support violates the assumed channel family. | 069 |
| dorvpraznen | Change boundary index: one-based index of the message immediately before an adjacent policy transition. | 069 |
| ervpraznen | Run-count identity: in a nonempty path the number of maximal constant-policy runs equals one plus the adjacent transition count. | 069 |
| evpraznen | Infeasible-path sentinel: a designated nonfinite minimum cost used when no observation-compatible prefix or suffix exists. | 069 |
| fevpraznen | Path-count recurrence: sum of compatible predecessor path counts at the residual transition count after charging the current adjacent transition. | 069 |
| forvpraznen | Policy dwell length: number of message positions in one maximal constant-policy run. | 069 |
| gavpraznen | Transition-budget pruning: reject a partial policy path as soon as transitions already incurred exceed the allowed total. | 069 |
| gervpraznen | Minimum dwell admissibility: path constraint requiring every maximal constant-policy run to contain at least a stated positive number of messages. | 069 |
| hevpraznen | End-to-end policy feasibility: existence of a compatible path spanning all message positions, distinct from mere local viability at each position. | 069 |
| horvpraznen | Policy return transition: a transition into a policy used in an earlier nonadjacent run of the same ordered path. | 069 |
| irvpraznen | Change-cap feasible-path set: all observation-compatible ordered policy paths whose adjacent transition counts do not exceed a declared integer limit. | 069 |
| ivpraznen | Positionwise policy compatibility mask: bitset marking policies for which a single observation admits at least one source identity. | 069 |
| jevpraznen | Source-conditioned path constraint: restrict each position's viable policies to those supporting its designated source identity. | 069 |
| jorvpraznen | Exact-change stratum: feasible paths having exactly a specified number of adjacent policy transitions. | 069 |
| kervpraznen | Change-count histogram: indexed counts of feasible ordered policy paths according to their exact adjacent transition counts. | 069 |
| kevpraznen | Source-tuple minimum-change cost: least adjacent policy-transition count among complete paths supporting every entry of a specified ordered source tuple. | 069 |
| levpraznen | Source-tuple change stratum: source tuples whose minimum-change cost is exactly a stated integer. | 069 |
| lorvpraznen | Minimum-change level: smallest exact-change stratum with positive cardinality, undefined when every stratum is empty. | 069 |
| mervpraznen | Transition allowance slack: a permitted maximum adjacent-transition count minus a feasible path's actual transition count. | 069 |
| mevpraznen | Source-tuple cap count: number of distinct ordered source tuples for which some supporting policy path respects the declared transition cap. | 069 |
| nevpraznen | Path-first tuple enumeration: enumerate complete compatible policy paths then take the union of all ordered source tuples supported by them. | 069 |
| norvpraznen | Path-cap nesting test: for the same observations, verify inclusion of every lower-change feasible path in each higher-change feasible-path set. | 069 |
| orvpraznen | Path-cap admission increment: number of previously excluded compatible policy paths admitted by raising a transition limit by exactly one. | 069 |
| ovpraznen | Tuple-first feasibility enumeration: enumerate source tuples and independently find a minimum-change supporting policy sequence for each tuple. | 069 |
| pevpraznen | Bounded-path marginal correlation gap: product of source-position marginal cardinalities minus the number of distinct compatible source tuples under a transition cap. | 069 |
| porvpraznen | Transition-count saturation cap: for n positive message positions, the cap n minus one beyond which no additional paths can be admitted. | 069 |
| prazdren | Zero-change feasible-path predicate: at least one constant allowance policy supports every observation in the ordered batch. | 069 |
| prazmin | Two-change feasible-path predicate: at least one allowance-policy sequence with at most two adjacent policy transitions supports every observation. | 069 |
| prazmur | Bound-expansion source-growth predicate: at least one message admits a strictly larger source set under two transitions than under zero transitions. | 069 |
| prazpem | Central-boundary necessity predicate: between message positions three and four a policy transition occurs in every feasible path under the two-transition cap; unknown if no path exists. | 069 |
| prazrel | Positive minimal-transition predicate: the minimum feasible number of policy transitions is strictly positive; unknown if no path exists. | 069 |
| prazsek | Two-change optional-transition predicate: under the two-transition cap, at least one boundary changes in some but not all viable policy paths; unknown if no path exists. | 069 |
| prazsol | Two-change singleton-source predicate: with a nonempty two-transition feasible-path set, at least one message marginal contains exactly one source identity; unknown if no path exists. | 069 |
| praztor | Two-change necessary-transition predicate: under the two-transition cap, a feasible path exists and some boundary changes policy in every feasible path; unknown if no path exists. | 069 |
| qervpraznen | Policy-position marginal: viable policy indices at one message position after constraining the complete ordered path. | 069 |
| qevpraznen | Parsimony-only decoder: discard every feasible policy path except those attaining the smallest compatible adjacent-transition count. | 069 |
| revpraznen | Parsimony exclusion failure: a true identity omitted by minimum-transition inference despite being retained by a declared higher transition cap. | 069 |
| rorvpraznen | Source-position marginal: source identities at one ordered message position supported by at least one complete bounded-change policy path. | 069 |
| servpraznen | Path edge marginal: ordered pairs of policy indices occupying a designated pair of adjacent positions in at least one complete feasible path. | 069 |
| sevpraznen | Fixed-cap decoder: source inference using a transition cap fixed before seeing the evaluated batch rather than chosen from its minimum-change result. | 069 |
| tevpraznen | Unrestricted-change decoder: source inference permitting every position to choose any locally admissible policy, without linking adjacent choices. | 069 |
| torvpraznen | Possible-change boundary set: boundary indices at which at least one complete feasible policy path changes index. | 069 |
| urvpraznen | Forced-change boundary set: boundary indices at which every complete feasible policy path changes index, defined only for nonempty path sets. | 069 |
| uvpraznen | Independent decision with global conflict: a unique local identity in one message although no allowed complete path spans the entire batch. | 069 |
| vevpraznen | Calibrated transition cap: least tested cap meeting a predeclared source-retention criterion on labeled calibration batches. | 069 |
| vorvpraznen | Forbidden-change boundary set: boundary indices at which every complete feasible path preserves its policy index, defined only for nonempty path sets. | 069 |
| wervpraznen | Optional-change boundary set: indices permitting both a change and no change among complete feasible paths. | 069 |
| wevpraznen | Calibration-holdout disjointness: no observed message instance participates in both selection of a cap and evaluation of that selected cap. | 069 |
| xevpraznen | Change-cap extrapolation failure: a calibrated cap excludes true identities when the deployment sequence has transitions beyond the calibrated regime. | 069 |
| xorvpraznen | Policy edge witness: a complete compatible path exhibiting a specified ordered transition or nontransition at a specified boundary. | 069 |
| yervpraznen | Policy edge exclusion certificate: lower bound on transition count of any path containing a designated adjacent policy pair exceeds the allowed cap. | 069 |
| yevpraznen | Forced-boundary false alarm: a boundary declared necessarily changing by the decoder where the generating policy actually remains unchanged. | 069 |
| zevpraznen | Possible-boundary miss: a true change boundary absent even from the decoder's possible-change set. | 069 |
| zorvpraznen | Prefix minimum-switch cost: least number of transitions before and including a specified endpoint policy in an observation-compatible prefix. | 069 |
