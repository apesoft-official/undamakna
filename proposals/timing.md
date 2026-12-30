# What survives an uncertain clock?

[Grammar](../GRAMMAR.md) · [Draft terms](timing.tsv) · [Test](../timing.cjs) · [Measured output](timing-results.json)

**30 December 2026 · Unnumbered proposal.** These twelve written predicates have no assigned sound or transmission code. They remain outside the active dictionary.

## One flash, three possible tones

A flash occupies ticks [0,3). A tone may occupy [2,5), [3,6) or [4,7). The same evidence allows three [interval relations](intervals.md). The events could overlap, touch, or have a gap.

- `zuvlen` says that a gap is possible.
- `zuvlas` says that a positive overlap is possible.
- `kev zuvlen zuvlas` is true. Each possibility has a witness, and the two witnesses can differ.
- `zuvmas` is false. Some admissible timings have no positive overlap.

Now suppose the tone can only occupy [2,5) or [0,5). The exact relation remains unknown, but every option overlaps. Both `zuvmas` and `nim zuvlen` hold. Reporting a weaker fact can preserve useful information.

## Draft predicates

| Question | Some | Every | Some but not all |
|---|---|---|---|
| Is there a positive gap? | zuvlen | zuvmer | zuvrek |
| Does one end just as the other starts? | zuvlin | zuvmin | zuvrin |
| Do they share positive duration? | zuvlas | zuvmas | zuvras |
| Are both endpoints identical? | zuvlek | zuvmek | zuvrim |

An atom applies to the supplied nonempty set of possible relations between the two channels. Repeated instances of a relation add no weight. Prefix **nim** negates one expression and **kev** joins two. The parser rejects empty evidence, out-of-range masks and nesting beyond eight. The older **suran** and **melik** operate on completions of observation slots in record 011. The new labels are a proposed shorthand scoped to timing relations. Their value compared with longer compositions remains open.

## How to reproduce the study

Run `node verify.cjs` and `node timing.cjs` from the root. The second test constructs interval witnesses on ticks 0–4 from the printed inequalities. Each row of [the interval table](intervals.tsv) corresponds to one bit in file order, starting at the least significant bit. The first example uses mask 7 and the second uses mask 12.

All 8,191 nonempty subsets were evaluated. Of 8,178 subsets admitting multiple relations, 502 guaranteed positive overlap. A separate count gives the same result. Nine relations imply positive overlap, giving 2⁹ − 1 − 9 = 502 subsets with at least two members. The test checks classifications given a set. It does not infer that set from recordings or estimate the frequency of ambiguity in nature.

[Next study](order.md) asks whether two separately possible observations can always be supported by one timing.
