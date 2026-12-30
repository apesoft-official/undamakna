# Can a single timing support the claim?

[Draft definitions](witness.tsv) · [Test](../witness.cjs) · [Measured results](witness-results.json) · [Previous lesson](order.md)

**30 December 2026 · Unnumbered written proposal.** All 12 proposed terms are outside the active dictionary. No sounds or transmission codes are assigned.

## The flash and the tone

A tone B occupies [1,3). A flash A could occupy [0,2) or [2,4). The first record allows an earlier start. The second allows a later finish. Neither permits A to surround B.

- `kev zuvladaf zuvlavok` is true. The two possibilities can use separate records.
- `zuvlamar` is false. No single record has both the earlier start and the later finish.
- `kev kev zuvladaf zuvlavok nim zuvlamar` is true. It states exactly that distinction.

Add [0,4) as a possible flash. Now `zuvlamar` is true. It takes only one enclosing record. A claim of certainty would require every record to enclose B.

## Fixed vocabulary

Fix A, B and a nonempty set of admissible relations before reading a sentence. Each row asks whether at least one timing satisfies the complete [interval relation](intervals.tsv). The written pattern replaces **fus** with **zuvla** for these twelve rows only. Identical endpoints already have `zuvlek`. The parser rejects a second name for that case.

| Proposed word | Relation | Definition |
| --- | --- | --- |
| `zuvlaveth` | `fusveth` | In at least one admissible timing, A finishes strictly before B begins. |
| `zuvlathal` | `fusthal` | In at least one admissible timing, A ends exactly when B begins. |
| `zuvlakel` | `fuskel` | In at least one admissible timing, A starts first and ends strictly inside B. |
| `zuvlaner` | `fusner` | In at least one admissible timing, A shares the start but ends first. |
| `zuvlamir` | `fusmir` | In at least one admissible timing, A lies strictly inside B. |
| `zuvlaroth` | `fusroth` | In at least one admissible timing, A starts later and shares the end. |
| `zuvlarith` | `fusrith` | In at least one admissible timing, A starts first and shares the end. |
| `zuvlamar` | `fusmar` | In at least one admissible timing, A strictly encloses B. |
| `zuvlanar` | `fusnar` | In at least one admissible timing, A shares the start but ends later. |
| `zuvlakal` | `fuskal` | In at least one admissible timing, B starts first and ends strictly inside A. |
| `zuvlathel` | `fusthel` | In at least one admissible timing, A begins exactly when B ends. |
| `zuvlavath` | `fusvath` | In at least one admissible timing, A starts strictly after B ends. |

## What can be recovered?

Run `node witness.cjs` from the repository root. The test checks the printed constraints on all 441 ordered pairs of positive spans on ticks 0–6. It evaluates all 8,191 nonempty subsets of 13 relations. The two displaced flashes use mask 1028. Enclosure alone uses 256. Each bit corresponds to one row of the interval table in order, least significant first.

The 24 earlier timing and order questions yielded 128 distinct answer patterns. Asking one membership question per relation distinguishes all 8,191 sets by construction. Removing any one new question while keeping the earlier questions and the other eleven leaves 4,404 to 6,367 patterns. This demonstrates a contribution from each new question within this vocabulary. Other possible vocabularies were not tested.

The questions recover relation sets only. They cannot recover exact timestamps, relative likelihoods or how often listeners will infer the intended meaning. This is a guided symbolic test with supplied definitions. No blind inference or acoustic trial was conducted.

[Next lesson](gap.md) adds a third measured event and asks whether it fills the gap between two others.
