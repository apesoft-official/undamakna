# Can one flash do both?

[Grammar](../GRAMMAR.md) · [Definitions](order.tsv) · [Test](../order.cjs) · [Results](order-results.json)

**30 December 2026 · Unnumbered written proposal.** These 12 draft labels have no assigned pronunciation or transmission codes and remain outside the active register.

## Two possible sightings

A tone B lasts from tick 1 to tick 3. A flash A lasted two ticks. The observer has two possible records of that flash.

| Record | Flash A | Tone B | A starts earlier | A ends later |
| --- | --- | --- | --- | --- |
| First | [0,2) | [1,3) | Yes | No |
| Second | [2,4) | [1,3) | No | Yes |

Here `kev zuvladaf zuvlavok` is true. A could start before B, and A could end after B. Each half can rely on a different record. Neither flash encloses the tone.

Change the evidence to one flash [0,4) with the same tone. Now `kev zuvmadaf zuvmavok` is true. Every admissible timing satisfies both conditions. To ask whether **any one** timing supports both, look for [strict enclosure](intervals.tsv) in the admissible set. The [follow-up study](witness.md) proposes a separate word for that question.

## Reading the terms

Fix A and B first. Each predicate takes a nonempty set of possible interval relations as its context. All four comparisons are strict.

| Question | At least one | Every | Some but not all |
| --- | --- | --- | --- |
| A starts before B | `zuvladaf` | `zuvmadaf` | `zuvradaf` |
| A starts after B | `zuvladov` | `zuvmadov` | `zuvradov` |
| A ends before B | `zuvlavaf` | `zuvmavaf` | `zuvravaf` |
| A ends after B | `zuvlavok` | `zuvmavok` | `zuvravok` |

For example, `kev nim zuvladaf nim zuvladov` means neither direction of start order is possible. The starts must coincide. An empty set is invalid input.

## Reproducing the result

Run `node order.cjs` from the repository root. The [13 table rows](intervals.tsv) correspond to bits from low to high. The two displaced flashes use mask 1028. The enclosing flash uses 256. A shared start with A ending first uses 8.

The test checks 441 ordered pairs of positive spans on ticks 0–6 against the printed inequalities. It enumerates all 8,191 nonempty subsets of the 13 relations, giving subsets equal weight regardless of physical likelihood.

- The [earlier predicates](timing.md) distinguish 12 answer patterns. Together with the order predicates they distinguish 128. All 24 individual truth functions differ.
- In 7,696 sets, an earlier start and a later end are separately possible. Only 4,096 contain a strict enclosure. The other 3,600 require different records for the two claims.
- Strict enclosure is one relation. Including it leaves 12 independent choices, giving 2¹² = 4,096 sets. Only the singleton containing that relation guarantees strict enclosure.
- Nine malformed inputs were rejected. The spelling checks cover active words, earlier proposals, exact two-label splits and normalized definition equality. They do not establish semantic novelty or spoken distinctness.

This is a guided finite test. Whether learners can infer these meanings remains open.
