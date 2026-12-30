# Which signal changes next?

[Definitions](edges.tsv) · [Grammar](../GRAMMAR.md#the-next-change-draft) · [Checker](../edges.cjs) · [Results](edges-results.json)

**30 December 2026 · 12 unnumbered written proposals.** These words have no assigned pronunciation or transmission codes. They remain outside the active register.

Use a flash and a pulse, each present for one uninterrupted interval. At the onset of a tone (**kivdin**, record 003), observe which signals are present. Count a signal from its onset up to but excluding its endpoint. Both signals must have a change strictly ahead. For a present signal the change is its end. For an absent signal it is its start. Exclude a signal that already ended. Unknown timing does not count as absence.

| At the tone | Flash changes first | Pulse changes first | Both change together |
| --- | --- | --- | --- |
| neither signal | zodnulfen | zodnulpon | zodnulsim |
| the flash alone | zodfesfen | zodfespon | zodfessim |
| the pulse alone | zodpulfen | zodpulpon | zodpulsim |
| both signals | zoddarfen | zoddarpon | zoddarsim |

The middle spelling follows the [two-reading study](probes.md). After **zod**, read the initial state and then the next change. **Fen**, **pon** and **sim** distinguish the columns locally. Only the complete words are proposals.

## What can two readings tell us?

Take readings at ticks 1 and 4. Each row below gives **zomfespul** because the flash alone is present first and the pulse alone second. A continuous observation distinguishes three different handoffs.

| Flash | Pulse | What happens between readings | Report |
| --- | --- | --- | --- |
| [0, 2) | [3, 5) | A gap from 2 to 3 | zodfesfen |
| [0, 3) | [2, 5) | An overlap from 2 to 3 | zodfespon |
| [0, 2) | [2, 5) | A direct handoff at 2 | zodfessim |

By contrast, flash alone followed by both signals means the pulse must have started first after the sample. The original flash could not have ended and returned. This inference depends on one continuous interval per signal.

The next change is relative to the first reading. It can fall after the second reading when the state remains the same. Even at consecutive ticks 1 and 2, seeing the flash alone twice still permits all three next changes. When the readings differ at consecutive ticks, the changed signals can be identified exactly on this integer grid.

The checker groups results both by state pair alone and by exact sample ticks plus state pair. Each group counts once regardless of how many timelines realize it.
