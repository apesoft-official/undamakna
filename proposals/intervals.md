# Comparing two events by their endpoints

[Research log](../RESEARCH.md) · [Proposal data](intervals.tsv) · [Executable check](../verify.cjs)

**Draft for review · 29 December 2026**. These 13 labels are outside the active dictionary. They have no sound assignments or wire codes. They cannot yet be used as approved speech. The draft uses the established thirteen interval relations of Allen's interval algebra as a design model.

## Why the order of starts and lengths can mislead

Suppose a flash runs from tick 0 to tick 3. A tone starts later, ends later and lasts just as long. Could you tell whether they sounded or flashed at the same time?

| Tone ticks | Observation | Draft clause |
|---|---|---|
| 2 to 5 | The events share one tick of duration. | `sela fuskel daro` |
| 3 to 6 | One ends exactly as the other begins. | `sela fusthal daro` |
| 4 to 7 | A gap separates them. | `sela fusveth daro` |

For these examples **sela** selects the first event and **daro** the second, as in record 007. The missing comparison is the first end against the second start. The existing words **ven**, **torf**, **hen**, **buk**, **sen**, **lum** and **fus** keep their meanings. These proposals name precise endpoint patterns. Some can already be described in longer expressions.

## Proposed grammar

A clause has a channel reference, a relation, and the other channel reference. Use two distinct channels with one observed event each. Prefix **nim** to negate one complete clause. Prefix **kev** to join two clauses. The example parser limits nesting to eight. It rejects absent, infinite, reversed and zero-length measurements. With uncertain endpoints, withhold the answer unless the same relation holds across all admissible measurements. The [follow-up experiment](timing.md) tests which weaker claims remain valid when the exact relation is uncertain.

For A = [a,b) and B = [c,d), require a < b and c < d. Adjacent endpoints share no positive duration. In the table the first event is A.

| Proposed word | Meaning | Condition | Inverse |
|---|---|---|---|
| fusveth | A finishes strictly before B begins | `b < c` | fusvath |
| fusthal | A ends exactly when B begins | `b = c` | fusthel |
| fuskel | A starts first and ends strictly inside B | `a < c < b < d` | fuskal |
| fusner | A shares the start but ends first | `a = c < b < d` | fusnar |
| fusmir | A lies strictly inside B | `c < a < b < d` | fusmar |
| fusroth | A starts later and shares the end | `c < a < b = d` | fusrith |
| fuszun | A and B have identical endpoints | `a = c < b = d` | fuszun |
| fusrith | A starts first and shares the end | `a < c < b = d` | fusroth |
| fusmar | A strictly encloses B | `a < c < d < b` | fusmir |
| fusnar | A shares the start but ends later | `a = c < d < b` | fusner |
| fuskal | B starts first and ends strictly inside A | `c < a < d < b` | fuskel |
| fusthel | A begins exactly when B ends | `a = d` | fusthal |
| fusvath | A starts strictly after B ends | `a > d` | fusveth |

`kev sela fuskel daro daro fuskal sela` checks both directions of the first example. It gives one observation in two orders. It does not provide independent evidence.

## Reproduction

Run `node verify.cjs` at the repository root. The script reads [the TSV](intervals.tsv), checks its inequalities independently of the classifier and compares each ordered pair of positive spans on ticks 0–8. It also checks the inverse relation and parses conjunction and negation. The [saved output](interval-results.json) records counts.

Of 1,296 ordered pairs, 672 belong to groups where the three comparison signs (start, end, duration) permit multiple relations. This is a count on a finite grid. It does not estimate how often a listener will misunderstand real speech. No blind listener, microphone, or physical signal was involved.
