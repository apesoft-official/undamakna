# How much of each signal is shared?

[Definitions](shares.tsv) · [Grammar](../GRAMMAR.md#comparing-shared-time-draft) · [Check](../shares.cjs) · [Results](shares-results.json)

**30 December 2026 · 16 unnumbered written proposals.** These forms have no assigned pronunciation or transmission code. They remain outside the active dictionary.

Start a flash at tick 1 and end it at tick 5. Let a pulse last from 2 to 4. Both signals are present for two ticks. The pulse covers half the flash, while the flash covers the whole pulse. The proposed word is **zefvosral**. Swap the signals and the word becomes **zefralvos**.

Record 018 defines **deshnel** as intersection size divided by the smaller set size. Using sets of unit time slots, both examples score 1. Recording each share separately tells us which signal was fully covered and how much of the other was left over.

## Reading the table

Use two positive intervals on one clock. Include the start and exclude the end. For this study every allowed timing must have positive shared time. An unknown endpoint, a gap or a single point of contact falls outside the study. Do not infer a small share from missing data.

Each whole word asserts that at least one admissible timing has both shares shown. After **zef**, read the flash part first and the pulse part second. **ral** means all, **mir** more than half and less than all, **vos** exactly half and **kun** less than half with positive overlap. These parts are spelling aids for the sixteen words only.

Each row has two ticks in common, from 3 to 5. The denominators show the original durations.

| Draft | Flash ticks | Pulse ticks | Flash share | Pulse share |
| --- | --- | --- | --- | --- |
| `zefralral` | 3–5 | 3–5 | 2/2 | 2/2 |
| `zefralmir` | 3–5 | 3–6 | 2/2 | 2/3 |
| `zefralvos` | 3–5 | 3–7 | 2/2 | 2/4 |
| `zefralkun` | 3–5 | 3–8 | 2/2 | 2/5 |
| `zefmirral` | 2–5 | 3–5 | 2/3 | 2/2 |
| `zefmirmir` | 2–5 | 3–6 | 2/3 | 2/3 |
| `zefmirvos` | 2–5 | 3–7 | 2/3 | 2/4 |
| `zefmirkun` | 2–5 | 3–8 | 2/3 | 2/5 |
| `zefvosral` | 1–5 | 3–5 | 2/4 | 2/2 |
| `zefvosmir` | 1–5 | 3–6 | 2/4 | 2/3 |
| `zefvosvos` | 1–5 | 3–7 | 2/4 | 2/4 |
| `zefvoskun` | 1–5 | 3–8 | 2/4 | 2/5 |
| `zefkunral` | 0–5 | 3–5 | 2/5 | 2/2 |
| `zefkunmir` | 0–5 | 3–6 | 2/5 | 2/3 |
| `zefkunvos` | 0–5 | 3–7 | 2/5 | 2/4 |
| `zefkunkun` | 0–5 | 3–8 | 2/5 | 2/5 |

## What the order leaves open

Keep the flash at 0–4. A pulse at 1–5 shares three ticks with it. A pulse at 2–6 shares two. A pulse at 3–7 shares one. In all three cases the flash starts first and ends first, and both durations are four ticks. The three proposed readings are **zefmirmir**, **zefvosvos** and **zefkunkun**. The [lesson on both boundaries](../GRAMMAR.md#which-signal-lasted-beyond-the-other) explains the shared order.

## Guided results

Run `node shares.cjs` at the repository root. The script checks definitions, spelling collisions, possible splits into two listed words and the sixteen worked examples. It compares endpoint arithmetic with a count of shared and unshared unit slots.

| Last tick, starting at 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Distinct share pairs | 1 | 3 | 8 | 11 | 14 | 16 | 16 | 16 |

The smallest tested grid covering all sixteen meanings was 0–6. The examples above use 0–8 to keep the shared duration constant. On the larger grid, 876 of 1,296 ordered pairs had positive overlap. Reversing the signals exchanged the two shares in every case.

Consider **kev zefvosral zefralvos**. One allowed timing covers the whole pulse and half the flash. Another covers the whole flash and half the pulse. They can both be possible even when the two signals never match exactly. This happened in 8,192 of 65,535 nonempty subsets of the sixteen classes. We counted sets of possible classes, so adding more timings of the same class changes nothing.

These observations test the proposed meanings with supplied examples. They do not measure natural frequency, spoken recognition or blind inference.
