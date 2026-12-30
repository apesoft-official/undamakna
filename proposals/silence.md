# Where did the sound stop?

[Definitions](silence.tsv) · [Grammar](../GRAMMAR.md#silence-across-alternatives-draft) · [Test](../silence.cjs) · [Results](silence-results.json)

**30 December 2026 · Unnumbered written proposals.** These twelve forms have no assigned pronunciation or transmission code. They remain outside the [active dictionary](../README.md#dictionary).

## Was one sound enough?

Imagine two instruments, B and D, playing during a six-tick pause between two other sounds. A damaged recording leaves two possible readings.

| Reading | B | D | What you would hear |
| --- | --- | --- | --- |
| 1 | [0,6) | [0,6) | Each instrument fills the pause by itself. |
| 2 | [0,2) | [4,6) | Two silent ticks separate the sounds. |

Could B fill the pause by itself? Yes, in reading 1. Could B fill it **while D falls short**? Neither reading shows that. Now admit a third reading with B [0,6) and D [2,4). The answer to the second question changes. Every one of the [twelve earlier coverage questions](reliability.md) still gives the same answer.

The proposed word **`zeslakar`** asks the second question. It requires one reading where B suffices and D falls short. D still sounds for a positive duration. The new reading leaves no silence.

## Choose the claim

Keep B and D fixed across a nonempty set of possible timings. Clip each continuous sound to the same gap. Each must occupy a positive duration inside it. All intervals include the start and exclude the end. An absent observation cannot establish silence.

Each row below means that **at least one** timing has exactly the listed properties. Each named silence must have positive duration, and there can be no other silence. Two sounds meet when one ends just as the other begins. Overlap includes containment.

| Draft | In one possible timing | Example B | Example D |
| --- | --- | --- | --- |
| `zeslakar` | Only B suffices | [0,6) | [2,4) |
| `zeslakel` | Only D suffices | [2,4) | [0,6) |
| `zesvenin` | Silence before, then contact | [1,3) | [3,6) |
| `zesvenas` | Silence before, then overlap | [1,4) | [3,6) |
| `zessanin` | Contact, then silence after | [0,3) | [3,5) |
| `zessanas` | Overlap, then silence after | [0,4) | [3,5) |
| `zesvasin` | Silence at both ends, contact inside | [1,3) | [3,5) |
| `zesvasas` | Silence at both ends, overlap inside | [1,4) | [3,5) |
| `zesrim` | Silence between | [0,2) | [4,6) |
| `zesver` | Silence before and between | [1,2) | [4,6) |
| `zesris` | Silence between and after | [0,2) | [4,5) |
| `zesvos` | Silence before, between and after | [1,2) | [4,5) |

If both instruments suffice in one reading, the earlier proposal `zovlakum` already covers it. If both are needed to fill the gap, use the [joint handoff study](joint.md).

## What the check measured

Run `node silence.cjs` from the repository root. For each of 441 ordered pairs of integer intervals, direct endpoint comparison and a separate count of occupied ticks gave the same classification. There were 30 necessary handoffs, 41 pairs with at least one instrument sufficient and 370 with silence. The histogram uses L for silence at the left, M for silence between sounds and R for silence at the right.

The next test excluded necessary handoffs. It examined all 8,191 nonempty subsets of the remaining 13 categories. The twelve earlier coverage questions gave just 12 distinct answer patterns. With the new questions, every subset could be recovered. The twelve new answers and the earlier `zovlakum` alone suffice because each records presence of one category.

| Questions retained | Distinguishable subsets |
| --- | ---: |
| Twelve earlier coverage questions | 12 |
| Earlier questions and all twelve new ones | 8,191 |
| Remove either one of the two sole-sufficiency questions | 6,145 |
| Remove any one of the ten silence questions | 4,103 |

Each removal kept the earlier questions. The test also evaluated four compound claims on every subset. For example, `kev zesvenin zesvenas` held for 2,048 subsets. No individual timing could satisfy both halves. The two possibilities require separate readings.

**Limits.** The labels were designed to identify categories. This guided enumeration checks that design and the scope of the example clauses. It cannot establish that people would infer the meanings, distinguish the words by ear or need every label in conversation. It discards the number of alternative readings, their probabilities and exact times. A one-tick silence and a two-tick silence between the sounds can both satisfy `zesrim`.
