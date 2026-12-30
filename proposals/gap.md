# Does the tone fill the silence?

[Definitions](gap.tsv) · [Grammar](../GRAMMAR.md#three-measured-events-draft) · [Test](../gap.cjs) · [Results](gap-results.json)

**30 December 2026 · Unnumbered written proposal.** Twelve labels describe the placement of a middle signal. A thirteenth predicate asks whether it spans the whole gap. All 13 are provisional and have no sound assignments or transmission codes.

## Listen on paper

Two flashes, A and C, occupy ticks [0,2) and [6,8). A tone B sounds between them. Its start and end can extend beyond the flashes. Does the tone cover all of [2,6)?

| Tone B | Draft expression | Reading |
| --- | --- | --- |
| [2,6) | `zethnelum` | The tone fills the gap exactly. |
| [3,5) | `zethvosan` | Silence remains on both sides of the tone. |
| [1,7) | `zethmarik` | The tone overlaps both flashes and fills the gap. |
| [0,4) | `kev zethkar nim zethvak` | The tone covers A and leaves part of the gap silent. |
| [0,6) | `kev zethkar zethvak` | The tone covers A and fills the gap up to C. |

The last two tones both cover A and neither covers all of C. The placement label `zethkar` is true for both. Adding `zethvak` or its negation tells the listener what happened in between.

## When the expressions apply

Use three measured intervals of positive duration, with finite endpoints. Fix the roles A, B and C before evaluating any expression. A must end strictly before C starts. B must occupy a positive duration inside that gap. A tone that merely touches the outside of the gap is out of scope. Reject invalid input before evaluating negation.

For valid input, exactly one placement label applies. First check whether B covers the whole of A, C or both, including equality at their endpoints. Otherwise compare B’s onset to the end of A and B’s end to the onset of C. The nine combinations distinguish overlap, contact and separation on each side.

Independently, **zethvak** holds if B starts at or before the end of A and ends at or after the start of C. Prefix **nim** negates one clause and **kev** joins two. This grammar accepts only the listed draft labels in a fixed three-event context. The spellings do not license new compounds.

## Placement labels and observed counts

Each row counts ordered triples in the test grid. The last two columns record whether B spans the gap.

| Placement | Definition | Full gap | Part of gap |
| --- | --- | ---: | ---: |
| `zethmarik` | B starts strictly inside A and ends strictly inside C. | 84 | 0 |
| `zethmalum` | B starts strictly inside A and ends as C starts. | 126 | 0 |
| `zethmasan` | B starts strictly inside A and ends before C starts. | 0 | 84 |
| `zethnerik` | B starts as A ends and ends strictly inside C. | 126 | 0 |
| `zethnelum` | B starts as A ends and ends as C starts. | 126 | 0 |
| `zethnesan` | B starts as A ends and ends before C starts. | 0 | 126 |
| `zethvorik` | B starts after A ends and ends strictly inside C. | 0 | 84 |
| `zethvolum` | B starts after A ends and ends as C starts. | 0 | 126 |
| `zethvosan` | B starts after A ends and ends before C starts. | 0 | 84 |
| `zethkar` | B covers all of A but does not cover all of C. | 462 | 210 |
| `zethkel` | B covers all of C but does not cover all of A. | 462 | 210 |
| `zethkum` | B covers all of A and all of C. | 462 | 0 |

## Reproduction and limits

Run `node gap.cjs` from the repository root. The test enumerates the 36 positive spans on ticks 0–8 in all three positions. Of 46,656 ordered triples, 2,772 met the stated conditions and 43,884 fell outside them. The test compares the direct endpoint rule with the [earlier pairwise inequalities](intervals.tsv) for A/B, B/C and A/C. It also checks translation and scaling of the clock, five worked examples, the grammar and 13 malformed inputs.

Only `zethkar` and `zethkel` occur with both coverage outcomes. Each spans the gap in 462 cases and leaves some silence in 210. The new predicate separates those cases into 14 observed combinations of placement and coverage. The experiment tests 66,528 qualified expressions, including impossible combinations that should evaluate false.

Counts describe this finite grid. They give no estimate of natural event frequencies. This is a guided check against supplied rules. No listener was asked to infer these labels, and nothing here establishes pronunciation, independent comprehension or the smallest possible vocabulary.
