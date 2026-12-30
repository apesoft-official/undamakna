# Which sound hands over to the other?

[Definitions](direction.tsv) · [Grammar](../GRAMMAR.md#handoff-direction-draft) · [Test](../direction.cjs) · [Measured results](direction-results.json)

**30 December 2026 · Unnumbered written proposal.** Twelve predicates describe the direction of a necessary handoff. They have no assigned pronunciation or transmission code. The [draft dictionary](index.md) keeps them separate from the active register.

## Listen for the first sound

A gap between two flashes runs from tick 1 up to tick 6. Two sounds B and D fill it together. Neither fills it alone. Call this a necessary handoff. The starter is the sound present at the left edge of the gap. Keep B and D attached to the same sources throughout.

| Timing | Sound B | Sound D | What you would hear |
| --- | --- | --- | --- |
| I | [1,3) | [3,6) | B hands over to D at tick 3. |
| II | [3,6) | [1,3) | D hands over to B at tick 3. |
| III | [1,4) | [3,6) | B starts and both sound from tick 3 to tick 4. |

Suppose all you know is that the timing was either I or II. The earlier question `zovmaren` has a clear answer. A handoff is certain. But you cannot say who starts it.

Use **`kev zovmaren nim roz zivmakar zivmakel`** to express both facts. The first clause says a handoff is necessary in every timing. The second denies that either particular sound always starts it.

## Twelve questions

Start with a nonempty set of valid alternatives from the [coverage lesson](reliability.md). Each sound must occupy a positive duration inside the gap. Ignore its portions outside. If silence remains or one sound covers the entire gap alone, all six directional claims are false for that timing. Missing or invalid measurements are outside this exercise.

| Claim in a single timing | In some timing | In every timing |
| --- | --- | --- |
| B starts a necessary handoff to D. | `zivlakar` | `zivmakar` |
| D starts a necessary handoff to B. | `zivlakel` | `zivmakel` |
| B hands over to D at one boundary. | `zivlakan` | `zivmakan` |
| D hands over to B at one boundary. | `zivlaken` | `zivmaken` |
| B hands over to D with overlap. | `zivlakam` | `zivmakam` |
| D hands over to B with overlap. | `zivlakem` | `zivmakem` |

Each row requires both sounds to fill the gap. A shared endpoint alone counts as contact. Overlap requires time of positive duration. The listed forms are individual proposals. Their similarities do not establish a rule for inventing further words.

## Two ways to be uncertain

**Timings I and III.** B always starts. Contact and overlap are both possible. Say `kev zivmakar nim roz zivmakan zivmakam`. This denies a fixed kind of join while keeping the direction fixed.

**Timings II and III.** B can start, and exact contact is possible. Yet B never starts an exact contact in this pair of alternatives. The claim `kev zivlakar roz zivlakan zivlaken` is true. The shorter `zivlakan` is false. Each possibility can rely on a different timing. The combined predicate needs one timing that satisfies both conditions.

## What the test found

Run `node direction.cjs` from the repository root. It checks 225 ordered pairs of positive intervals clipped to a five-tick gap. Exactly 20 pairs require both sounds for complete coverage. It compares the endpoints with the tick-by-tick occupancy of each sound and verifies agreement with the [earlier placement counts](handoff-results.json).

Splitting the earlier contact and overlap patterns by starter changes the number of patterns from 15 to 17. The test examines all 131,071 nonempty subsets of those 17 patterns, with each distinct pattern represented once. Both sets of questions run on these same alternatives.

| Measurement | Result |
| --- | ---: |
| Answer patterns using the earlier coverage questions | 22 |
| Answer patterns using coverage and direction together | 162 |
| Sets requiring a handoff in every timing | 15 |
| Of those 15, sets allowing either sound to start | 9 |
| Sets where B always starts but the kind of join varies | 1 |
| Sets allowing B to start and allowing contact, without B ever starting a contact | 16,384 |

Only four patterns require a handoff. Their nonempty subsets give 15 ways for it to be certain. Three subsets always begin with B and three always begin with D. The other nine allow both directions.

The run checked 1,572,852 individual predicate answers, 524,284 compound answers, three examples and eleven malformed inputs. All twelve new predicates had distinct answer patterns. It also checked the complete draft index, collisions with registered spellings and normalized definitions, and possible two-word splits.

This guided enumeration uses supplied roles, timings and meanings. It does not measure natural frequencies, acoustic discrimination or independent understanding. The 162 answer patterns still leave many timing sets indistinguishable.
