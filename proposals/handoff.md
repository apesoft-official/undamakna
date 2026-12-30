# Can two sounds fill one silence?

[Draft dictionary](index.md) · [Definitions](handoff.tsv) · [Grammar](../GRAMMAR.md#two-signals-in-one-gap-draft) · [Test](../handoff.cjs) · [Results](handoff-results.json)

**30 December 2026 · Unnumbered proposal.** Twelve labels describe how two sounds cover a gap. A separate question asks whether they sound together. All thirteen are written drafts. The study assigns no pronunciations or transmission codes.

## One tick changes the answer

Two reference flashes A and C occupy [0,2) and [6,8). Listen only to the gap [2,6). The first tone B starts at 2. A second tone D ends at 6. A bracket includes the instant on the left, and a parenthesis excludes the one on the right.

| B | D | Draft expression | What happens inside the gap |
| --- | --- | --- | --- |
| [2,4) | [5,6) | `zothrim` | Silence from 4 to 5. |
| [2,4) | [4,6) | `kev zothnel nim zothpel` | One tone takes over exactly as the other ends. |
| [2,5) | [4,6) | `kev zothmar zothpel` | Both sound from 4 to 5. |

The [three-event study](gap.md) gives B the label `zethnesan` and D the label `zethvolum` in every row. Neither sound fills the gap alone. The separate descriptions leave three possible answers. Comparing B with D distinguishes them.

## How to read a claim

Fix A, B, C and D before interpreting the words. Each is a finite interval of positive duration. A must end strictly before C starts. B and D must each occupy a positive part of that gap. Either may begin first or extend outside it. Reject an invalid context before evaluating a negation.

Clip B and D to the gap. If there is silence, describe its location before, between or after the sounds. If there is no silence, ask which sounds suffice on their own. When both are needed, distinguish a boundary contact from a positive overlap. Exactly one of the twelve labels applies.

Ask **zothpel** separately. Two sounds meeting at a point have no shared duration. Three placement labels allow either answer to this question. For example, even when both edges remain silent, the two sounds might just meet or might overlap.

| B | D | Draft expression | Reading |
| --- | --- | --- | --- |
| [3,4) | [4,5) | `kev zothvas nim zothpel` | Both edges are silent. The tones meet. |
| [3,5) | [4,5) | `kev zothvas zothpel` | Both edges are silent. The tones overlap. |
| [1,7) | [3,4) | `kev zothkar nim zothkum` | B fills the gap. D covers only part. |
| [2,6) | [1,7) | `zothkum` | Either tone alone is enough. |

Read **nim** over one following claim, **kev** over two claims and **roz** as inclusive or over two claims. The expression `roz zothnel zothmar` means the sounds together fill the gap and both are needed. The form does not specify which came first.

## What was measured

Run `node handoff.cjs` from the repository root. The program considers all 36 positive intervals on ticks 0–8 in four ordered roles. Of 1,679,616 assignments, 63,726 satisfy the input conditions. Endpoint comparisons and a separate tick-by-tick occupancy check agree on all of them. Both sounds were necessary and sufficient in 3,960 cases. They met exactly in 2,640 and overlapped in 1,320.

For each input, the test records the placement and coverage flag from the [earlier study](gap.tsv) separately for B and D. It groups inputs by those answers, then adds different comparisons from the [pairwise inequalities](intervals.tsv). A group is ambiguous if its members yield more than one combination of a new placement and a shared-duration answer.

| Information added to the separate descriptions | Groups | Ambiguous groups | Inputs in ambiguous groups |
| --- | ---: | ---: | ---: |
| None | 196 | 31 | 8,634 |
| Are they separated? | 227 | 31 | 6,936 |
| Do they just meet? | 227 | 31 | 4,962 |
| Do they overlap? | 227 | 31 | 5,370 |
| Separated, touching or overlapping | 258 | 0 | 0 |
| Full ordered pairwise relation | 472 | 0 | 0 |

A three-way comparison sufficed on this grid. The first three examples show why a single yes/no answer cannot always suffice. They also show why a speaker might want a short description of the joint outcome even though existing measurements can determine it.

### Definitions and observations

The columns count ordered assignments with and without shared duration. The additional predicate **zothpel** is true in the first column.

| Placement | Definition | Shared | No shared duration |
| --- | --- | ---: | ---: |
| `zothkar` | B covers the whole gap and D covers only part of it. | 9900 | 0 |
| `zothkel` | D covers the whole gap and B covers only part of it. | 9900 | 0 |
| `zothkum` | B and D each cover the whole gap. | 29172 | 0 |
| `zothnel` | Together B and D cover the gap by meeting at one boundary, with neither spanning it alone. | 0 | 2640 |
| `zothmar` | Together B and D cover the gap with a positive overlap, with neither spanning it alone. | 1320 | 0 |
| `zothven` | Silence remains only before the first signal in the gap. | 3900 | 480 |
| `zothrim` | Silence remains only between the two signals in the gap. | 0 | 1320 |
| `zothsan` | Silence remains only after the last signal in the gap. | 3900 | 480 |
| `zothver` | Silence remains before and between the signals, but not after them. | 0 | 180 |
| `zothvas` | Silence remains before and after the signals, but not between them. | 264 | 72 |
| `zothris` | Silence remains between and after the signals, but not before them. | 0 | 180 |
| `zothvos` | Silence remains before, between and after the signals. | 0 | 18 |

## Limits

This is a guided finite simulation with supplied timings and definitions. It measures consistency and ambiguity on that grid. It does not establish how often the events occur, whether a listener can infer the meanings unaided or whether these labels are easy to hear. The spellings are indivisible proposals. Similar endings do not license additional words.
