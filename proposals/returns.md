# Which signal took the lead?

[Definitions](returns.tsv) · [Grammar](../GRAMMAR.md#comparing-returns-draft) · [Test](../returns.cjs) · [Results](returns-results.json)

**30 December 2026 · Unnumbered written proposals.** These 17 forms have no assigned pronunciation or transmission code. They are excluded from the active register.

## Reading the clock

Pick a flash and a pulse. For each, record the tick when it starts and the tick of its very next onset. Use nonnegative whole ticks on the same clock. Each return must follow its own start. The flash can repeat before the pulse even starts. If an onset is missing, leave the comparison unanswered.

A word holds if at least one timing in a nonempty set of allowed timings fits the row. Each row below gives one example. Compare the absolute distance between starts with the absolute distance between returns. An unchanged gap can hide a change of leader. In `zokdarvutin` the flash leads by two ticks at the start and the pulse leads by two on return.

| Proposed word | Flash ticks | Pulse ticks | First start | First return | Return gap |
| --- | --- | --- | --- | --- | --- |
| `zokdarkanul` | 0, 3 | 2, 4 | flash | flash | narrower |
| `zokdarkanin` | 0, 3 | 2, 5 | flash | flash | equal |
| `zokdarkanar` | 0, 3 | 2, 6 | flash | flash | wider |
| `zokdarvutul` | 0, 4 | 2, 3 | flash | pulse | narrower |
| `zokdarvutin` | 0, 5 | 2, 3 | flash | pulse | equal |
| `zokdarvutar` | 0, 6 | 2, 3 | flash | pulse | wider |
| `zokdarsilom` | 0, 3 | 2, 3 | flash | tie | — |
| `zokpelkanul` | 2, 3 | 0, 4 | pulse | flash | narrower |
| `zokpelkanin` | 2, 3 | 0, 5 | pulse | flash | equal |
| `zokpelkanar` | 2, 3 | 0, 6 | pulse | flash | wider |
| `zokpelvutul` | 2, 4 | 0, 3 | pulse | pulse | narrower |
| `zokpelvutin` | 2, 5 | 0, 3 | pulse | pulse | equal |
| `zokpelvutar` | 2, 6 | 0, 3 | pulse | pulse | wider |
| `zokpelsilom` | 2, 3 | 0, 3 | pulse | tie | — |
| `zokminkanom` | 0, 3 | 0, 5 | tie | flash | — |
| `zokminvutom` | 0, 5 | 0, 3 | tie | pulse | — |
| `zokminsilom` | 0, 3 | 0, 3 | tie | tie | — |

A dash means the two orders already settle the comparison. A tie at the start gives a gap of zero, so any later lead widens it. A tie on return closes any initial gap. Two ties keep it at zero. That gives five cases involving ties and twelve without them.

## Reading the written forms

After **zok**, read **dar**, **pel**, **min** for an initial flash lead, pulse lead or tie. Read **kan**, **vut**, **sil** in the same order for the return. The endings **ul**, **in**, **ar** mark a narrower, unchanged or wider gap. Use **om** for the five rows with ties. This spelling aid applies only to the listed whole words. It adds no independent roots or general rule for forming words.

## When is the first return predictable?

Subtract the flash tick from the pulse tick. A positive result means the flash leads. To get the new lead, add the pulse interval and subtract the flash interval. If the flash starts two ticks ahead, a pulse interval shorter by exactly two ticks brings the returns together. A larger saving puts the pulse ahead. A smaller saving leaves the flash ahead.

Run `node returns.cjs` from the repository root. There are 21 ways to place two onsets on ticks 0 through 6 for each signal. Direct comparison and the interval calculation agreed on all 441 pairs. The results group them by who started first and who had the shorter interval. Seven of the nine combinations fixed the return order. In the other two, the later signal repeated after a shorter interval and all three orders occurred.

Of 105 pairs where the flash led and the pulse interval was shorter, the flash returned first in 35, the pulse in 35 and both tied in 35. These are counts on a finite grid. They give no odds for actual signals.

The four [grammar examples](../GRAMMAR.md#comparing-returns-draft) were evaluated on all 131,071 nonempty subsets of the 17 outcomes. Sets with the same outcomes give the same answers regardless of how many timings support each outcome. This is a guided check of the supplied definitions and clause scope. It measures neither how easily people can learn the forms nor whether they could infer their meanings without instruction.
