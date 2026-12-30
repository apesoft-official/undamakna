# Which three facts happened together?

[Definitions](joint.tsv) · [Grammar](../GRAMMAR.md#one-timing-three-facts-draft) · [Test](../joint.cjs) · [Results](joint-results.json)

**30 December 2026 · Unnumbered written proposal.** The twelve proposed words have no assigned pronunciation or transmission code. The [active register](../README.md#dictionary) is unchanged.

## Hear the difference

Two sounds, B and D, fill a gap of six ticks. In one possible recording B lasts from tick 0 to tick 4 and D takes over immediately until tick 6. B starts, the two sounds touch without overlapping, and B lasts longer. Use **`zemkanar`** to say that such a timing is possible.

Now consider the two sets from the [previous lesson](starter.md#results-and-a-remaining-ambiguity). Each row lists four alternatives. “Either order” adds the alternative with B and D exchanged. The right endpoint is excluded.

| Set | Contact in either order | Overlap in either order |
| --- | --- | --- |
| A | B [0,4), D [4,6) | B [0,3), D [1,6) |
| B | B [0,2), D [2,6) | B [0,5), D [3,6) |

In set A the starter lasts longer only at contact. In set B the starter lasts longer only during overlap. Both allow B to start a contact. Both allow B to last longer. Both allow the starter to last longer. All 36 earlier questions give the same answers, yet **`zemkanar` is true only for set A**.

## Pick one possibility

Use a nonempty set of timings. Keep the identities of B and D fixed. Clip each continuous sound to the gap before measuring it. Both must have a positive duration inside it. Missing measurements or empty intervals invalidate the example.

A necessary handoff fills the gap with both sounds together when neither can do so alone. The starter is the sound at the left edge. Contact means the first sound ends exactly when the second begins. Overlap requires positive shared time, which counts toward both durations. Each word asks whether **one or more timings** satisfy all three conditions in its cell.

| Starter | Join | B lasts longer | D lasts longer | Equal duration |
| --- | --- | --- | --- | --- |
| B | Contact | `zemkanar` | `zemkanel` | `zemkanin` |
| B | Overlap | `zemkavar` | `zemkavel` | `zemkavin` |
| D | Contact | `zemmanar` | `zemmanel` | `zemmanin` |
| D | Overlap | `zemmavar` | `zemmavel` | `zemmavin` |

For example, B [−3,4) and D [2,6) each cover four ticks inside the gap. B starts and the sounds overlap. Use `zemkavin`. Each spelling names a complete proposed claim. No productive rule for other spellings follows from the table.

## Combine the claims

- `roz zemkanar zemmanel` asks whether a contact with a longer starter is possible in either order.
- `kev zemkanar nim zemkavel` allows B to start a contact and last longer, while ruling out an overlap where B starts and D lasts longer.
- `kev zemkanar nim zovmaren` allows the first contact pattern while requiring at least one timing without a necessary handoff. The earlier [coverage question](reliability.md) `zovmaren` asks whether **every** timing needs both sounds.

A single claim binds all its conditions to one timing. Two affirmative claims joined with `kev` may each have a different supporting timing.

## What the answers preserve

Run `node joint.cjs` at the repository root. On the six-tick grid, 21 positive intervals yield 441 ordered pairs. Of these, 30 require both sounds. The test groups these into the 12 patterns above. The other 411 pairs form one additional category, which includes both an unfilled gap and a gap covered by a single sound. The test checks every nonempty subset of these 13 categories once.

| Questions asked on the same 8,191 subsets | Distinct answer sets |
| --- | ---: |
| Earlier 36 questions | 1,714 |
| Twelve new possibilities alone | 4,096 |
| Earlier 36 plus the twelve possibilities | 4,228 |
| Twelve possibilities plus `zovmaren` | 8,191 |

The twelve answers say exactly which handoff patterns occur. An extra timing with no handoff can leave every one of those answers unchanged. For example, add B [0,6), D [2,4) to the opening example. B alone now suffices in one timing, so `zovmaren` becomes false. This one answer supplies the missing category. The test reconstructs every subset and compares it with its input.

Why do the earlier 36 questions add only 132 distinctions? If all handoffs start with B, there are six possible patterns and 63 nonempty subsets of them. The same holds for D. With both starters present, six more subsets keep the join and relative duration fixed. In these 132 cases, adding a timing without a handoff changes at least one earlier universal answer. In the other cases those universal answers were already false.

Removing any one of the twelve new questions while keeping the other eleven, the earlier 36 and `zovmaren` reduced the count to 7,423 distinct answer sets in each of twelve trials. This measures the contribution of each question within this vocabulary.

**What remains unknown.** A contact at tick 4 and one at tick 5 can both be `zemkanar` with identical answers. Exact timestamps, counts of repeated timings and distinctions within the no-handoff category are lost. This guided enumeration used supplied meanings and timings. It gives no measure of listener comprehension, acoustic discrimination, independent blind inference or real-world frequencies.
