# Did the sound that started first last longer?

[Definitions](starter.tsv) · [Grammar](../GRAMMAR.md#starter-and-duration-draft) · [Runner](../starter.cjs) · [Measurements](starter-results.json)

**30 December 2026 · Unnumbered written proposal.** These twelve whole expressions have no assigned code or pronunciation. The active dictionary is unchanged.

## Four ways to hear a handoff

Two flashes leave a six-tick gap. B and D each sound once. Keep the sound identities fixed even when their order changes. The right endpoint is excluded.

| Timing | B | D | Starter | Longer |
| --- | --- | --- | --- | --- |
| I | [0,4) | [4,6) | B | B |
| II | [4,6) | [0,4) | D | D |
| III | [0,2) | [2,6) | B | D |
| IV | [2,6) | [0,2) | D | B |

Consider two reports. One allows I or II. The other allows III or IV. Both reports allow B to start. Both allow B to last longer. Each guarantees an exact contact, and neither settles the identity of the starter or the longer sound.

Ask whether B can start **and** last longer in a single timing. Only the first report allows that. The proposed expression is **`zunlakar`**. The two reports have identical answers to all 24 earlier [direction](direction.md) and [duration](duration.md) questions.

## Twelve proposed expressions

Use the [same interval rules](duration.md). Clip each sound to the gap and count overlap toward each sound. Both must have positive duration there. Exclude missing observations and empty sets of alternatives. Each claim requires a necessary handoff in the timing being tested. The two sounds must fill the gap together and neither may fill it alone. Contact and overlap are both allowed.

| Starter | Longer inside the gap | At least one timing | Every timing |
| --- | --- | --- | --- |
| B | B | `zunlakar` | `zunmakar` |
| B | D | `zunlakel` | `zunmakel` |
| B | Tie | `zunlakin` | `zunmakin` |
| D | B | `zunlamar` | `zunmamar` |
| D | D | `zunlamel` | `zunmamel` |
| D | Tie | `zunlamin` | `zunmamin` |

A tie refers to equal time inside the gap. A leading sound can extend well beyond the left boundary before clipping. For B at [−3,4) and D at [2,6), each contributes four ticks. With this one timing, `zunmakin` holds.

## How to combine claims

- `roz zunlakar zunlamel` asks whether the starter can last longer. It holds for I or II.
- `roz zunlakel zunlamar` asks whether the starter can last less time. It holds for III or IV.
- `roz zunlakin zunlamin` asks whether a tie is possible with either starter.
- `kev kev zivlakar roz zavlakar zavlamar nim zunlakar` says that B can start and B can last longer, yet B never does both together. The second report satisfies this description.

Each question about possibility takes its own scope. In particular, `roz zunlakar zunlamel` can hold when only one alternative has a longer starter. The twelve forms are listed individually. No general spelling rule is proposed.

## Results and a remaining ambiguity

Run `node starter.cjs` from the root. The test reuses the six-tick grid and checks it against the saved duration counts. Of 441 ordered interval pairs, 30 required both sounds. The 12 handoff patterns and one pattern for all other pairs yield 8,191 nonempty sets of patterns. Each set appears once.

| Measurement | Count |
| --- | ---: |
| Distinct answer sets with direction and duration | 616 |
| Distinct answer sets with all three studies | 1,714 |
| Sets where B can start and can last longer but never together | 1,440 |
| Sets in which the starter always lasts longer | 15 |

The extra questions still lose information. Consider two sets of possibilities.

| Set | Allowed contacts | Allowed overlaps |
| --- | --- | --- |
| A | I, II | B [0,3) with D [1,6), or B [1,6) with D [0,3) |
| B | III, IV | B [0,5) with D [3,6), or B [3,6) with D [0,5) |

In A, a contact always has a longer starter. In B, a contact always has a shorter starter. The sets share no timing pattern. Yet all 36 questions give identical answers. The identity of the starter, the join and the longer sound have to be related within one timing to tell these sets apart.

The guided run checked 294,876 individual answers, 32,764 compound answers, six examples and 15 invalid inputs. The 36 predicates have distinct truth columns. That does not establish that every expression is essential. For example, a universal claim can sometimes be paraphrased by ruling out all competing outcomes. No human listening, blind inference or frequencies in natural speech were tested.

[Next lesson · Which three facts happened together?](joint.md) tests the two sets above with a question that requires one timing to support all three facts.
