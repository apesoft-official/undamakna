# What happened between the tones?

[Definitions](window.tsv) · [Grammar](../GRAMMAR.md#time-between-readings-draft) · [Checker](../window.cjs) · [Results](window-results.json)

**30 December 2026 · Twelve unnumbered written proposals.** These words have no assigned sound or transmission code. They remain outside the [active dictionary](../README.md#dictionary).

## One handoff, three answers

Listen at ticks 0 and 6. The flash lasts from 0 until 2. The pulse starts just as the flash ends. The first reading catches only the flash and the second catches neither signal. You even know the exact moment of the handoff. Did the pulse play alone for most of the time?

| Pulse interval | Ticks with pulse alone | Share of six ticks | Draft report |
| --- | ---: | ---: | --- |
| [2, 3) | 1 | 1/6 | zovpulkun |
| [2, 5) | 3 | 3/6 | zovpulvos |
| [2, 6) | 4 | 4/6 | zovpulgan |

The last pulse ends exactly at the second reading. It counts for four ticks and is absent at tick 6. All three recordings give the same [pair of readings](probes.md) **zomfesnul** and the same [next change](edges.md) **zodfessim** at tick 2. Neither report tells you when the pulse ends.

## Choose a state and compare its duration

| State | Less than half | Exactly half | More than half |
| --- | --- | --- | --- |
| neither signal | zovnulkun | zovnulvos | zovnulgan |
| the flash alone | zovfeskun | zovfesvos | zovfesgan |
| the pulse alone | zovpulkun | zovpulvos | zovpulgan |
| both signals | zovdarkun | zovdarvos | zovdargan |

The denominator is the time between the tone onsets. In the [shared time study](shares.md) each signal supplies its own denominator. Here the four states divide a single window. Exactly one word in each row applies. Across rows at most one state can occupy more than half. Zero belongs under “less” and the entire window belongs under “more”. The short codes in the table data only index these twelve whole words.

Use one known positive interval for each signal and one increasing pair of tone onsets on the same clock. Starts count and ends do not. Add all portions of a state, even when interrupted. For instance a flash from 0 to 6 interrupted by an overlapping pulse from 2 to 4 leaves four ticks of flash alone, two on each side. The result is **zovfesgan**. With only endpoint samples, incomplete data or a zero-length window, withhold the report.

## How much can you infer?

Run `node window.cjs` at the repository root. Each signal can occupy any of 21 positive intervals on integer ticks 0 through 6. The tone onsets can be any increasing pair of ticks. The checker compares clipped interval lengths against a separate tally of occupied unit slots for all 9,261 cases. It also evaluates five expressions on each case. Every proposed word is true at least once and each selects a distinct set of cases.

For the question about the pulse alone, keep only the 6,895 cases where each signal has a future change at the first reading. This matches the [next change experiment](edges-results.json). Compare cases that give the same information. Do all such cases agree about the share of time occupied by the pulse alone?

| Information available | One answer possible | Two possible | All three possible |
| --- | ---: | ---: | ---: |
| Both sample ticks and both readings | 2,272 | 3,195 | 1,428 |
| Also which signal changes next, including ties | 3,843 | 2,126 | 926 |
| Also the exact tick of that change | 5,456 | 1,032 | 407 |

Each row counts the same 6,895 cases. Each case contributes once to the column for the number of possible answers in its group. The [machine results](window-results.json) also count distinct groups in that column order. For example, the 407 cases in the last cell form 28 groups. The next change is measured after the first reading and can occur after the second.

These counts depend on the finite grid, one continuous interval per signal and the eligibility condition. They describe ambiguity under those assumptions. The supplied meanings and exact timelines make this a guided test. We did not measure recognition by a listener, physical timing accuracy or blind interpretation.
