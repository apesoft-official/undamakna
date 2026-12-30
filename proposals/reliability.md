# Can we count on the same sound?

[Draft dictionary](index.md) · [Definitions](reliability.tsv) · [Grammar](../GRAMMAR.md#uncertain-coverage-draft) · [Test](../reliability.cjs) · [Results](reliability-results.json)

**30 December 2026 · Unnumbered written proposal.** Twelve draft predicates ask what can or must happen when the timing of two sounds is uncertain. None has an assigned pronunciation or transmission code.

## Two possible performances

The gap between two flashes lasts from tick 1 up to tick 6. B and D are different sounds. A recording leaves two possible timings. Keep the sound names fixed even when the order changes.

| Timing | B | D | Which sound covers the whole gap alone? |
| --- | --- | --- | --- |
| First | [1,6) | [2,4) | B |
| Second | [2,4) | [1,6) | D |

You can be sure that one sound covers the gap alone. You cannot pick a sound that will cover it in both timings. To express both facts, say **`kev zovmasol nim roz zovmakar zovmakel`**.

- `zovmasol` asks whether every timing has at least one sufficient sound.
- `roz zovmakar zovmakel` asks whether B works in every timing or D works in every timing. Either or both would suffice.
- `nim` negates that entire second claim. The leading `kev` joins the two claims.

The same example supports **`kev kev zovlakar zovlakel nim zovlakum`**. B can fill the gap alone. D can too. There is no single timing here in which each sound could do it alone.

## Twelve questions

Start with a nonempty set of allowed timings. Every timing must satisfy the [two-sound study](handoff.md). The reference events leave a positive gap and each sound occupies some positive duration within it. Clip the sounds to that gap. Keep the same alternatives for every clause. An empty set or an invalid timing is outside this grammar, even under negation.

| Claim in one timing | At least one timing | Every timing |
| --- | --- | --- |
| No silence remains when both sounds play. | `zovlavak` | `zovmavak` |
| No silence remains and both sounds are needed. | `zovlaren` | `zovmaren` |
| At least one sound suffices alone. | `zovlasol` | `zovmasol` |
| B suffices alone. | `zovlakar` | `zovmakar` |
| D suffices alone. | `zovlakel` | `zovmakel` |
| Each sound suffices alone in the same timing. | `zovlakum` | `zovmakum` |

These are fixed spellings. Similar endings help readers compare rows but do not establish a productive rule for forming words.

### Two more examples

**Redundant sounds.** Both B and D last from tick 1 to tick 6, with no other possible timing. The statement `kev zovmakar zovmakel` holds. So does `zovmakum`. Removing either sound still leaves full coverage.

**A necessary handoff.** In one timing B plays over [1,3) and D over [3,6). In another B lasts until tick 4 while D still starts at 3. In both timings the gap is filled and neither sound suffices by itself. The expression `kev zovmavak nim zovlasol` has the same truth value as `zovmaren` throughout the test.

## Evidence and limits

From the root run `node reliability.cjs`. The check enumerates the 225 ordered pairs of positive intervals on a five-tick gap. It recovers all 15 combinations of placement and shared duration in the earlier study. It checks each interval pair by reading one tick at a time and verifies that timings with the same combination agree about the six questions. Each combination then represents one alternative. Duplicate alternatives cannot change these yes/no answers.

| Measured property | Count |
| --- | ---: |
| Nonempty sets of alternatives | 32,767 |
| Distinct answer patterns using only possible and certain full coverage | 3 |
| Distinct answer patterns using all twelve predicates | 22 |
| Sets where at least one sound always suffices alone | 7 |
| Of those seven, sets where the sufficient sound can change and neither is guaranteed | 2 |
| Sets where B and D can each suffice but never both in one timing | 4,096 |
| Sets requiring both sounds in every timing | 3 |

The two changing cases contain the B-only and D-only outcomes, with or without the outcome where both suffice individually. The 4,096 count also allows alternatives in which neither sound suffices. These are different questions.

The executable compares 393,204 predicate evaluations and 131,068 compound evaluations with direct checks over the alternatives. It checks spelling, definitions, two-word splits, twelve distinct truth patterns, three examples and eleven malformed inputs. The 22 answer patterns leave many different timing sets indistinguishable. Counting each set once gives no estimate of how common a case is in a real recording. This guided enumeration uses known meanings and timings. Blind understanding, pronunciation and listener preferences remain untested.
