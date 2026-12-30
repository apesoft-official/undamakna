# Which sound lasts longer inside the gap?

[Draft dictionary](index.md) · [Definitions](duration.tsv) · [Grammar](../GRAMMAR.md#duration-inside-a-gap-draft) · [Test](../duration.cjs) · [Results](duration-results.json)

**30 December 2026 · Unnumbered written proposal.** These twelve predicates have no assigned pronunciation or transmission code. The register is unchanged.

## Move the point of contact

Two flashes leave a gap from tick 0 up to tick 6. Two sounds, B and D, fill the gap together. Neither fills it alone. Keep the names attached to the same sounds throughout.

| Timing | B | D | Join | Longer inside the gap |
| --- | --- | --- | --- | --- |
| I | [0,2) | [2,6) | Contact | D |
| II | [0,4) | [4,6) | Contact | B |
| III | [0,5) | [3,6) | Overlap | B |
| IV | [−5,4) | [2,6) | Overlap | Equal |

In I and II, B starts and hands over to D without overlap. All twelve [direction questions](direction.md) give identical answers when asked about each timing separately. Yet moving the join changes who covers more time. For II alone say **`zavmakar`**. For I alone say **`zavmakel`**.

In IV the whole sound B lasts nine ticks. Only four of them fall inside the gap. D also contributes four. Each sound gets credit for the two ticks they share. For this one timing, **`zavmamin`** holds.

## Choose a question

Start with a nonempty set of admissible timings. Clip each continuous sound to the gap. Each must have positive duration there. Missing observations and empty intervals invalidate the exercise. A valid timing with uncovered silence or with either sound sufficient alone makes every single-timing claim below false.

Each row requires both sounds to fill the gap together, with neither sufficient alone. Contact means a shared boundary with no shared time. Overlap means shared time of positive duration.

| Join | Duration inside gap | At least one timing | Every timing |
| --- | --- | --- | --- |
| Contact | B longer | `zavlakar` | `zavmakar` |
| Contact | D longer | `zavlakel` | `zavmakel` |
| Contact | Equal | `zavlakin` | `zavmakin` |
| Overlap | B longer | `zavlamar` | `zavmamar` |
| Overlap | D longer | `zavlamel` | `zavmamel` |
| Overlap | Equal | `zavlamin` | `zavmamin` |

The active comparison `sen` compares durations. These proposed whole words additionally specify a join, a measurement window and a quantifier. Their shared letters grant no rule for coining further words.

## When separate possibilities mislead

Suppose the alternatives are I and III. Exact contact is possible in I. B lasts longer inside the gap in III. Can both claims hold in one timing?

- `roz zivlakan zivlaken` is true. At least one direction allows contact.
- `roz zavlakar zavlamar` is true. B can cover more time in a handoff.
- `zavlakar` is false. No single timing has both properties.

The combined statement is `kev kev roz zivlakan zivlaken roz zavlakar zavlamar nim zavlakar`. Replace I with II and the last clause fails. This comparison demonstrates why the scope of each possibility matters.

## Measured results

Run `node duration.cjs` from the repository root. In a six-tick gap there are 21 nonempty intervals with integer endpoints and 441 ordered pairs. The test compares endpoint arithmetic with independent tick occupancy. Exactly 30 pairs required both sounds. Their 12 patterns distinguish starter, join and relative duration. All 411 remaining pairs agree on every question in this test and form one further pattern.

Each of the 8,191 nonempty subsets of those 13 patterns was tested once. Equal weighting here says nothing about frequency in speech. The direction study used a different grid and retained additional distinctions outside handoffs. The comparison below runs both vocabularies on the same new inputs.

| Measurement | Result |
| --- | ---: |
| Distinct answer sets for the twelve direction predicates | 22 |
| Distinct answer sets after adding the twelve duration predicates | 616 |
| Sets where B always starts a handoff with exact contact but the duration comparison varies | 4 |
| Sets allowing contact and a longer B separately but never together | 1,440 |

All 24 predicates have distinct truth columns. The test checks 196,584 individual answers, 32,764 compound answers, five example comparisons, five documented clauses and 15 invalid inputs. It also compares spellings and normalized definitions, tests two-word splits and verifies all nine tables against the draft index.

This is a guided enumeration with supplied observations and meanings. It leaves many sets of timings indistinguishable. No listener, independent blind inference, noisy timing or pronunciation test was involved.
