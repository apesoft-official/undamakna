# Sweep 070 additions

[Dictionary index](../README.md) · [Source record](../research/Undamakna-070.md)

| Headword | Definition | Record |
|---|---|---|
| arvsvalnen | Observation erasure mask: bitset over ordered message positions marking observations whose source constraints are not applied in a hypothetical explanation. | 070 |
| avsvalnen | Erasure-bound exhaustion: all feasible explanations require exactly the maximum permitted discards. | 070 |
| avunsvalnen | Erasure-gap endpoint transition lower bound: between retained endpoints with only erased slots between them, unequal endpoint policies require at least one transition; equal endpoints require zero as a lower bound, not as proof of no transitions. | 070 |
| bervsvalnen | Erasure budget: integer upper bound on the number of observation positions discarded by an explanation. | 070 |
| bevsvalnen | Over-erasure-budget conflict: no explanation exists at the current erasure cap but a larger cap admits at least one under the same transition limit. | 070 |
| bevunsvalnen | Mask-source monotonicity test: verify that raising the erasure cap cannot remove sources from any retained-source projection when using the all-mask family. | 070 |
| cavsvalnen | Mask-first inference: enumerate budget-eligible erasure masks and compute compatible policy paths separately for each mask. | 070 |
| cevunsvalnen | Conditional-output coverage: count positions with singleton retained-source projections before filtering out optional erasure. | 070 |
| cirvsvalnen | Joint change-erasure feasible explanation: ordered policy path paired with an erasure mask such that retained source sets are nonempty and both independent budget limits are satisfied. | 070 |
| devsvalnen | Path-first erasure enumeration: enumerate bounded-switch policy paths and admit each discard mask containing that path's incompatible positions. | 070 |
| devunsvalnen | Unconditional-output coverage: count positions where a unique source is supported and all admitted explanations retain the observation. | 070 |
| dorvsvalnen | Erased-slot temporal continuity: an erased observation leaves its policy-path position and the adjacent-transition charges on both sides intact. | 070 |
| ervsvalnen | Mask-conditioned path count: number of distinct complete allowance-policy paths admissible when the erased positions are fixed to a specified mask. | 070 |
| evsvalnen | Mask-specific unrestricted state: at an erased slot every policy index is locally admissible, independent of the discarded observation. | 070 |
| fevsvalnen | Erasure-tagged source absence: a source identity is deliberately unspecified at a discarded observation, not proven absent in the underlying world. | 070 |
| forvsvalnen | Path-mask explanation multiplicity: cardinality of admissible ordered policy-path and erasure-mask pairs, counting repeated paths under different masks separately. | 070 |
| gavsvalnen | Erasure abstention overload: optional discards cover all positions, so a strict assertion rule withholds every source despite nonempty retained projections. | 070 |
| gervsvalnen | Equally sized mask class: collection of all erasure masks having a designated Hamming weight over message positions. | 070 |
| hevsvalnen | Minimum-discard decoder: restrict feasible explanations to masks of the smallest compatible erasure weight before evaluating source projections. | 070 |
| horvsvalnen | Minimum erasure weight: least number of erased observations among feasible explanations at a fixed transition cap. | 070 |
| irvsvalnen | Minimum-weight mask family: erasure masks of least feasible Hamming weight that admit at least one compatible complete path. | 070 |
| ivsvalnen | All-mask robust decoder: use every compatible mask within the allowed erasure cap, even if a lower-weight mask already explains the data. | 070 |
| jevsvalnen | Minimum-discard miss: a genuinely contaminated position is not discarded by any minimum-weight explanation because its waveform remains compatible. | 070 |
| jorvsvalnen | Erasure-cap mask family: each distinct mask within the designated discard budget that has a nonzero compatible path count. | 070 |
| kervsvalnen | Retention-possible set: complement of the forced-erasure intersection for a nonempty explanation family. | 070 |
| kevsvalnen | Valid waveform replacement: substitute an observation emitted by a different source identity while preserving the declared physical channel model. | 070 |
| levsvalnen | Replacement identity divergence: the intended pre-substitution source identity differs from the identity actually emitting the replacement waveform. | 070 |
| lorvsvalnen | Possible erasure union: bitwise union of masks of all admitted explanations, indicating each individually discardable position. | 070 |
| mervsvalnen | Forced erasure intersection: bitwise intersection of all admitted masks in a nonempty explanation family, identifying positions discarded in every one. | 070 |
| mevsvalnen | In-model substitution indistinguishability: a foreign valid observation can be equally explained by an uncorrupted transmission of its emitting identity. | 070 |
| nevsvalnen | Observation validity versus intent: physical compatibility of the received signal establishes neither the intended source nor whether it was substituted. | 070 |
| norvsvalnen | Necessary retention set: positions outside the possible-erasure union of a nonempty explanation family. | 070 |
| orvsvalnen | Optional erasure difference: positions in the possible-erasure union but not the forced-erasure intersection. | 070 |
| ovsvalnen | Contaminated-slot label: evaluation-only marker identifying an intentionally width-altered or replaced observation, withheld from the inference algorithm. | 070 |
| pevsvalnen | Clean-slot label: evaluation-only marker for a message whose observation was generated without deliberate contamination. | 070 |
| porvsvalnen | Mask family ambiguity: number of distinct admitted discard masks exceeds one, even when a unique source is supported conditional on retention. | 070 |
| qervsvalnen | Path-specific incompatible-slot mask: positions where a particular complete policy path supports no candidate source for the observed message. | 070 |
| qevsvalnen | Forced false erasure: a clean observation is discarded under every feasible explanation in a nonempty family. | 070 |
| revsvalnen | Possible false erasure: at least one admissible explanation discards a clean observation. | 070 |
| rorvsvalnen | Superset erasure condition: for a given policy path, a discard mask is valid exactly when it contains every incompatible slot and respects the erasure cap. | 070 |
| servsvalnen | Mask inclusion closure: if a fixed policy path is feasible under one erasure mask, any superset mask within budget still fits that path. | 070 |
| sevsvalnen | Forced contamination detection: a labeled contaminated slot is erased in all feasible explanations, conditional on nonempty inference. | 070 |
| svaldren | Zero-erasure feasibility predicate: under the two-transition cap at least one path fits every original message position without discarding an observation. | 070 |
| svalmin | Single-erasure feasibility predicate: under the two-transition cap at least one path fits the ordered batch after discarding at most one observation. | 070 |
| svalmur | Second-erasure rescue predicate: the batch has a two-erasure-cap explanation but no single-erasure-cap explanation under the same two-transition restriction. | 070 |
| svalpem | All-position discard possibility predicate: every message position separately can be erased under some feasible single-erasure explanation; unknown when none is feasible. | 070 |
| svalrel | Unconditional singleton predicate: in a nonempty single-erasure-cap explanation set, some position is necessarily retained and its supported source set contains exactly one identity; unknown for no feasible explanation. | 070 |
| svalsek | Single-erasure optional-discard predicate: at least one position is erased in some but retained in other feasible explanations under the single-erasure and two-transition caps; unknown for an empty set. | 070 |
| svalsol | One-erasure minimum predicate: the least feasible erasure count among explanations respecting the two-transition and one-erasure caps equals one; unknown when no such explanation exists. | 070 |
| svaltor | Single-erasure forced-discard predicate: among nonempty feasible explanations with at most one erasure, at least one position is erased in every explanation; unknown for an empty set. | 070 |
| tevsvalnen | Possible contamination detection: a labeled contaminated slot is discarded by at least one feasible explanation. | 070 |
| torvsvalnen | Erasure expansion capacity: the combinatorial number of masks within a declared cap containing a specified required-discard mask. | 070 |
| urvsvalnen | Mask-specific policy marginal: at one ordered slot the set of policy indices occurring in complete compatible paths constrained by one erasure mask. | 070 |
| uvsvalnen | Clean-source retention: the true clean identity appears in the retained-source projection, regardless of whether erasure remains possible. | 070 |
| vevsvalnen | Clean assertion loss: no unconditional unique assertion is made for a labeled clean observation. | 070 |
| vorvsvalnen | Retained-source projection: union of source candidates supported at one slot by feasible explanations that do not erase that slot. | 070 |
| wervsvalnen | Erasure-conditioned singleton: retained-source projection contains exactly one identity, without asserting that any explanation must retain the slot. | 070 |
| wevsvalnen | Contamination assertion error: a contaminated slot receives an unconditional unique assertion differing from the original intended identity. | 070 |
| xevsvalnen | Erasure-world retention: the declared budgets admit the actual generating policy path paired with exactly the actual contamination mask and all retained true identities. | 070 |
| xorvsvalnen | Erasure-safe single assertion: complete explanation family nonempty, slot retained in every explanation, and retained-source projection singleton. | 070 |
| yervsvalnen | Conditional assertion hazard: a retained-source singleton cannot justify an unconditional assertion when an admissible explanation erases that position. | 070 |
| yevsvalnen | Empty-family refusal: abstain on the whole batch when no path-mask explanation satisfies both declared caps, rather than treating every position as certainly erased. | 070 |
| zevsvalnen | Mixed-cap failure isolation: assess whether increasing only the erasure budget, rather than the transition budget, restores complete explanations. | 070 |
| zorvsvalnen | Erasure-induced global recovery: a strict zero-erasure decoder has no compatible path but a positive erasure cap restores nonempty complete explanations. | 070 |
