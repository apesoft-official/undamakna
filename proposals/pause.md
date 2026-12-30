# How long was the pause?

[Definitions](pause.tsv) · [Grammar](../GRAMMAR.md#comparing-the-middle-pause-draft) · [Test](../pause.cjs) · [Results](pause-results.json)

**30 December 2026 · Unnumbered written proposals.** These twelve words have no assigned pronunciation or transmission codes. They are outside the [active register](../README.md#dictionary).

## A one-tick change

Listen for two sounds over seven ticks. The last sound occupies ticks 5 and 6. If the first sound occupies only tick 0, you hear four silent ticks between them. Extend the first sound by one tick. Now you hear three silent ticks. The [previous study](silence.md) calls both placements `zesrim`. In the first, silence takes more time than the sounds combined. In the second it takes less.

Moving a single boundary by one tick changes the comparison by two ticks. One side gains a tick while the other loses it. When the span from the first onset to the last end has an odd number of ticks, the comparison can reverse without passing through a measurable tie.

## Read the examples

Start the window at tick 0 and stop at its stated length. Include each start and exclude each end. Clip B and D to this window. Each must retain positive duration. Either sound can come first. Measure only the pause between them. Ignore any silence at the edges when comparing lengths, but use both edges to choose the placement. The comparison is always against the sum of the two clipped durations.

Each word asserts that at least one admissible timing has the indicated placement and comparison. The two sounds must be separated in that timing. If they meet or overlap, all twelve claims are false for that timing alone. An unknown endpoint or an empty set of readings is invalid.

| Draft | Ticks | B | D | Silent edges | Middle pause vs. sounds |
| --- | ---: | --- | --- | --- | --- |
| `zefrimul` | 7 | [0,2) | [5,7) | Neither | 3 < 4 |
| `zefrimin` | 8 | [0,2) | [6,8) | Neither | 4 = 4 |
| `zefrimar` | 7 | [0,1) | [5,7) | Neither | 4 > 3 |
| `zefverul` | 8 | [1,3) | [6,8) | Left | 3 < 4 |
| `zefverin` | 8 | [2,3) | [6,8) | Left | 3 = 3 |
| `zefverar` | 8 | [1,2) | [6,8) | Left | 4 > 3 |
| `zefrasul` | 8 | [0,2) | [5,7) | Right | 3 < 4 |
| `zefrasin` | 8 | [0,1) | [4,6) | Right | 3 = 3 |
| `zefrasar` | 8 | [0,1) | [5,7) | Right | 4 > 3 |
| `zefvosul` | 8 | [1,3) | [5,7) | Both | 2 < 4 |
| `zefvosin` | 8 | [1,2) | [5,7) | Both | 3 = 3 |
| `zefvosar` | 8 | [1,2) | [6,7) | Both | 4 > 2 |

The endings **ul**, **in** and **ar** help distinguish shorter, equal and longer within this table. They carry no general rule for forming new words.

## What changes with one tick?

Run `node pause.cjs` from the repository root. An endpoint calculation and a separate scan of occupied ticks agreed on 7,571 ordered pairs of intervals. Swapping the instruments preserved the classification. Of those pairs, 1,542 contained a positive middle pause.

| Window in ticks | Pairs with a middle pause | Categories seen | Missing category |
| ---: | ---: | ---: | --- |
| 6 | 70 | 11 | `zefvosar` |
| 7 | 140 | 11 | `zefrimin` |
| 8 | 252 | 12 | None |
| 9 | 420 | 11 | `zefrimin` |
| 10 | 660 | 12 | None |

At six ticks, leaving at least one silent tick at both edges and one audible tick for each sound leaves at most two ticks for the middle pause. It cannot exceed the two audible ticks. At seven or nine ticks, equality with no silent edges would require dividing an odd number of ticks into two equal integers.

In 912 pairs the earlier sound could grow by one tick while keeping a positive middle pause. That change altered the comparison in 312 cases. In 98 of them a longer pause became a shorter one. Every direct reversal began with exactly one tick more silence in the middle than sound in total.

## What can a listener conclude?

All twelve categories occur in the same eight-tick window. The next check took every nonempty subset of those categories as a possible set of readings. It excluded contact and overlap. The four earlier placement questions gave 15 distinct answer patterns. All twelve new questions together distinguished 4,095. Removing any one while keeping the other eleven and the four earlier questions left 2,559 patterns.

Each new word identifies a category by design. This test measures the consequences of the definitions. No listener was tested. The four [grammar examples](../GRAMMAR.md#comparing-the-middle-pause-draft) were evaluated on all 4,095 sets for 16,380 checks. In 1,024 sets both `zefrimul` and `zefrimar` were possible. Those claims always need different readings.

The words lose exact durations and the order of the instruments. The counts describe an integer grid and equally enumerated alternatives. They give no estimate of natural frequencies, spoken intelligibility or blind inference.
