# Undamakna grammar · 084

[Dictionary](README.md) · [Research](RESEARCH.md)

## Your first sentence

**Nek div tov es kis.** Six divided by two equals three.

Change the first word to **sha**, seven. The answer needs a fraction. **Sha div tov es fra sha tov.** Seven divided by two equals seven halves. In both sentences the operation sits between the quantities, and **es** introduces the result.

## Counting and arithmetic

| Number | Unda | Number | Unda |
|---|---|---|---|
|0|nul|5|vum|
|1|pem|6|nek|
|2|tov|7|sha|
|3|kis|8|dol|
|4|lan| | |

Use **zan** to add, **ket** to subtract the second value from the first, and **mur** to multiply. **Div** gives exact division. **Kot** returns the integer quotient and **rem** the remainder for a positive integer divisor. **Sha rem tov es pem** gives the remainder one. **Sha div nul es vekra** reports an undefined result. Never use **vekra** as a number.

Put **fra** before a reduced numerator and positive denominator. Put **neg** before the whole value to reverse its sign. **Neg sha kot tov es neg lan** gives −4 because −7 = 2 × (−4) + 1.

## Asking questions

Replace one term with **kai**. In the bounded arithmetic lesson, test zero through eight and the four basic operations. **Nek div tov es kai** has one completion, **kis**. **Nul mur kai es nul** admits all nine numbers. **Dol zan pem es kai** has no completion in that range. Mark these outcomes **lirun** (one), **mavi** (several), and **nash** (none). The range matters. Nine would solve the last equation outside this lesson.

## Building event words

Join a stem and a selector without a space. **Pav** means pulse. **Pavdin** marks its onset, **pavnuv** measures its duration, and **pavzel** measures the interval to the next pulse onset. A missing next pulse leaves the interval undefined. In a sampled pulse window, **pavnavum** counts samples and **pavzarem** sums their signed values.

## Reading the register

The concise [dictionary](dictionary.tsv) and the [083 export](research/Undamakna-083-Dictionary.jsonl) use different levels of detail. Read **ket** in operand order. In **kis ket pem es tov**, subtract one from three. The export gloss “subtract” leaves that order implicit.

For the eight event stems of record 003, first identify the event under discussion. **Daprev** means the immediately preceding flash. A tone between two flashes does not count as the preceding flash. **Dapzel** measures the interval between the selected flash onset and the next flash onset. Without a next flash, the interval remains undefined. The [comparison script](check-register-083.cjs) lists both wordings for all eight selectors.

## Listening for a change · 002–003

Say `pav tas` when a pulse repeats. Keep the second word and change the first to `dap`. Now `dap tas` reports a repeating flash. Keep the flash and change the second word to `vor`. The flash ends.

| Unda | Meaning |
|---|---|
| `kiv pel` | The tone weakens. |
| `nim kiv pel` | The tone does not weaken. |
| `kev pav tas kiv pel` | The pulse repeats and the tone weakens. |
| `roz pav tas kiv pel` | The pulse repeats, the tone weakens, or both happen. |
| `nim roz pav tas kiv pel` | Neither event occurs. |

The first word tells you how much to read. **Nim** takes one complete expression. **Kev**, **roz**, **sut**, **fal** and **zim** take two. They express conjunction, inclusive or, exclusive or, implication and equivalence. With **fal**, read the condition first.

Compare instants with **ven** (earlier) or **torf** (later). Compare durations with **sen** (longer) or **lum** (shorter).

`fal pavdin ven kivdin kev lirhes lum pavnuv nim dapsuv tas`

If the pulse starts before the tone, then the echo delay is shorter than the pulse duration and the next flash does not repeat.

### Did the flash start first?

Suppose you heard a pulse and saw a flash. You know both happened during the observation, but you need their start times to decide which came first.

| Observation | Reading |
| --- | --- |
| `kev dap nel pav nel` | Both begin. Their order is unspecified. |
| `dapdin ven pavdin` | The flash starts before the pulse. |
| `pavdin torf dapdin` | The pulse starts after the flash. |
| `pavdin ven dapdin` | The pulse starts before the flash. |
| `nim dapdin ven pavdin` | The flash starts at the same time as the pulse or later. |
| `kev nim dapdin ven pavdin nim pavdin ven dapdin` | Neither starts earlier. The two known start times coincide. |

If the flash starts at tick 2 and the pulse at tick 4, the second and third rows describe the same observation. Move both starts to tick 2. The first, fifth and sixth rows now hold. A missing timestamp gives no evidence of a tie.

### Which signal ended first?

A flash lasts from tick 1 to tick 5. A pulse starts at tick 2 and ends at tick 4. The flash starts first, yet the pulse ends first. Join **yafn** to the event stem to select its endpoint. Compare two known endpoints as instants.

| Expression | Reading |
| --- | --- |
| `pavyafn ven dapyafn` | The pulse ends before the flash. |
| `dapyafn torf pavyafn` | The flash ends after the pulse. |
| `kev pavyafn ven dapyafn dap vor` | The pulse ends first and the flash ends too. |
| `kev dap vor dapyafn torf pavyafn` | The flash ends, and its end comes after the pulse ends. |

The last two expressions emphasize that the later event also ended. Compare the endpoints of the selected occurrences only. A tie makes both strict comparisons false. With an unknown end, withhold the comparison.

[Check the examples](check-endpoints.cjs) · [Results](endpoints-results.json)

### Does ending later mean lasting longer?

A flash runs from tick 0 to tick 4. A pulse ends at tick 5. If it starts at tick 0, it lasts longer than the flash. If it starts at tick 1 they last equally long. If it starts at tick 2, the pulse is shorter even though it ends later.

Use **ven** and **torf** for the order of endpoints. Use **sen** and **lum** to compare durations. Only the first example above supports both parts of these two statements.

- `kev pavnuv sen dapnuv dapyafn ven pavyafn` — The pulse lasts longer than the flash and the flash ends earlier than the pulse.
- `kev pavyafn torf dapyafn dapnuv lum pavnuv` — The pulse ends later than the flash and the flash lasts less time than the pulse.

Either comparison can lead. Reversing its arguments requires the converse relation. Together these choices give eight ways to express the same two facts. If the starts are unknown, a reliable upper bound on the flash duration and a strictly greater observed lower bound on the pulse duration also justify the duration claim. Otherwise leave it open.

[Guided comparison](check-span.cjs) · [Results](span-results.json)

### Which signal lasted beyond the other?

A flash starts at tick 1 and a pulse at tick 2. Both are present at tick 3. The start order alone leaves the end order open. Use **kev** to join a comparison of starts to a comparison of ends. Either comparison can come first.

| Flash ends | Pulse ends | Description |
| --- | --- | --- |
| 5 | 4 | `kev dapdin ven pavdin pavyafn ven dapyafn` |
| 5 | 4 | `kev dapyafn torf pavyafn pavdin torf dapdin` |
| 4 | 5 | `kev dapdin ven pavdin dapyafn ven pavyafn` |
| 4 | 5 | `kev pavyafn torf dapyafn pavdin torf dapdin` |

In the first two rows the flash surrounds the pulse. In the last two the flash starts and ends first. Swapping the clauses preserves each reading. Neither statement alone asserts overlap. Establish that separately. A tie rules out strict order at that boundary. Leave an unobserved boundary unresolved.

[Check the four examples](check-overlap.cjs) · [Results](overlap-results.json)

### Which signal came back after the endings?

A flash ends at tick 2 and a pulse ends at tick 4. Neither is present at tick 5. A second pulse begins at tick 6. Keep the endpoints of the first two events as the reference.

- `kev dapyafn ven pavyafn pav tas` — The flash ended before the pulse, and the pulse repeats.
- `kev pav tas pavyafn torf dapyafn` — The pulse repeats, and the pulse ended later than the flash.

**Kev** joins two observations. It does not encode the quiet interval or the order of the clauses. Those facts about the timeline require separate evidence. **Pav tas** allows a flash to repeat too. A tie at the first endings rules out either strict comparison, even when the repetition is clear.

[Guided check](check-recurrence.cjs) · [Results](recurrence-results.json)

### Did both signals return?

Keep the first endings at ticks 2 and 4. Now the pulse returns at tick 6 and the flash at tick 8. Which part of the earlier report needs to change?

- `kev dapyafn ven pavyafn kev dap tas pav tas` — The flash ended before the pulse, and both repeat.
- `kev kev pav tas dap tas pavyafn torf dapyafn` — The pulse and flash repeat, and the pulse ended later than the flash.

The inner **kev** takes two complete clauses. The outer **kev** joins that pair to the endpoint comparison. Cover the second flash and the earlier pulse-only observation still holds, but neither sentence above is supported. Exchange the return times and both sentences stay true. The quiet gap and the order of the returns come from observation.

[Guided check](check-dual.cjs) · [Results](dual-results.json)

### What repeats, and what ends?

Suppose the flash begins at tick 1, the pulse begins at tick 3 and a second pulse arrives at tick 5. At tick 1 you can observe that the flash has begun and has yet to end. At tick 5 you can report which signal began first and which repeated.

| Expression | Reading |
| --- | --- |
| `kev dap nel nim dap vor` | The flash begins and does not end in this observation. |
| `kev nim dap vor dap nel` | The same two facts with the negated clause first. |
| `kev dapdin ven pavdin pav tas` | The flash begins before the pulse, and the pulse repeats. |
| `kev pav tas pavdin torf dapdin` | The pulse repeats, and its onset was later than the flash onset. |

Keep the first onset of each signal as the reference for these comparisons. **Nim** applies only to the following clause. A missing end measurement cannot justify `nim dap vor`. **Kev** joins two observations without saying which happened first. If the starts coincide, the last two claims are false even if the pulse repeats.

### Which signal returned first?

Suppose a flash starts at tick 0 and a pulse starts at tick 1. Both repeat. You can give the comparison first or last.

| Unda | Reading |
| --- | --- |
| `kev dapdin ven pavdin kev dap tas pav tas` | The flash starts before the pulse, and both repeat. |
| `kev kev pav tas dap tas pavdin torf dapdin` | The pulse and flash both repeat, and the pulse starts later than the flash. |

The outer **kev** joins the comparison to a pair of observations. The inner **kev** takes the two repetition clauses. Both sentences hold if the pulse returns at tick 2 and the flash at tick 4. Swap those two returns or put both at tick 3. The sentences remain true. To decide which signal returned first, you need another observation.

[Check the examples](check-onsets.cjs) · [Results](onset-results.json) · [Compare the returns in a draft extension](#comparing-returns-draft)

## Order changes the answer · 005

Read a chain of unary operations from the number outward.

- `duv nex kis es dol` takes the successor of three and doubles it to get eight.
- `nex duv kis es sha` doubles three and takes the successor to get seven.

## Making a measurement · 008

Two tones last 180 and 100 milliseconds. Their duration ratio is 9/5. In `wir nuv sela daro gorin fra kis tov`, **wir** introduces the ratio, **nuv** selects duration, and **sela daro** places the first channel above the second. The comparison asks whether 9/5 exceeds 3/2. It does. Reverse the channels and the ratio falls to 5/9.

## Counting true claims · 010–012

Use **terav** for exactly, **nirak** for at least and **vosik** for at most. Supply the target count, then the number of claims, then the claims themselves. **Remul** asks for a strict majority and takes only the number of claims before the claims. The original exercise accepts one to eight claims.

`nirak tov kis pem zan pem es tov tov mur tov es lan kis ket pem es pem`

At least two of three claims must hold. The first two are true (1 + 1 = 2 and 2 × 2 = 4). The last is false (3 − 1 ≠ 1). The whole statement is true.

When an observation is missing, **tevon** and a slot number refer to the same observation each time they recur. Ask whether a claim holds for every completion (**suran**), some completion (**melik**), both possible outcomes across completions (**navol**) or no completion (**helor**). In the two-source exercise **vesan** allows errors in individual reports and **kirav** allows whole sources to be ignored. Each accepts a budget of zero or one.

## Boundaries and ratios · 004, 007–009

In the counting grammar, **gal** and **gul** enclose unsigned base-eight digits, most significant first. The digits run from **nul** to **sha**. The sequence `gal pem nul gul` equals eight, also called **dol**. It is one representation of an existing number.

Compare a 600 Hz tone in channel one with a 400 Hz tone in channel two. The ratio is exactly 3/2. The two following clauses differ by one word.

| Clause | Interpretation | Result |
|---|---|---|
| `wir ser sela daro selak pem fra kis tov` | From 1 to 3/2, including both bounds | True |
| `wir ser sela daro kivul pem fra kis tov` | From 1 up to, but excluding, 3/2 | False |

**Rovak** excludes both bounds. **Tamir** includes only the upper one. If a measurement is missing, negating the test still leaves the answer unknown.

For recorded event intervals, `sela ven daro` compares starts and `sela sen daro` compares durations. The first event can start earlier and last longer yet finish first. For example, 30–150 ms lasts 120 ms, while 90–180 ms lasts 90 ms. The [draft interval lesson](proposals/intervals.md) explores more precise relations outside the active grammar.

## Tracing a report · 013

Start with a row count. **Orun** marks firsthand evidence. **Relum** names its immediate parent by its one-based index. Each report supplies **yemir** (true) or **nof** (false). End with **lunek** to ask for the number of distinct declared origins.

`tov orun yemir relum pem yemir lunek`

Two reports agree, but the second copies the first. They have one declared origin. Following a chain of copies cannot establish that two declared origins are physically independent. See the [record guide](RECORDS.md) for the changes from copying to grouped reports and uncertain origins.

## Release 048 · When witnesses share a source

Two labels can describe the same source. A listener who counts them as independent may accept a false lesson. Release 048 considers every allowed grouping and withholds a unique answer if the surviving explanations disagree.

The record parcer(12,4,1,2,121,11,66,66) describes 12 labels, four potentially faulty sources, one possible merge, at most two labels per source, 121 rows, minimum support 11, and 66 of 66 passing subset checks.

`parrul varkor parsafe pargap gal pem gul volum`

Read **varkor** as “both.” The certificate must satisfy the numerical test and exceed twice the effective fault allowance by at least one witness. With five potentially affected labels, 11 passes and 10 fails. The rule tests the supplied assumptions. It cannot establish the true origin of a signal.

## Source uncertainty operators

- parcer(g,f,a,b,n,m,q,s): label count, actual source-fault limit, allowed merges, maximum block size, row count, minimum key-label witnesses, number of tested survivor subsets, number passing.
- parhyp(g,a,b,i0,...,i[g−1]): one candidate source partition, canonical restricted growth block indices, validated against declared limits.
- parcut(g,a,b,k,c,i1,...,ik): sorted omitted label indices and claimed minimum source cost c; parser verifies the cost formula exactly.
- parlim(g,k,i1,j1,...,ik,jk): canonical list of allowed merged pairs for restricted single-pair hypothesis family.
- parsafe: report satisfies numerical sufficient test at effective allowance e.
- paropt: numerical sufficiency and row count equals the derived lower bound; applies to reported unrestricted-family conditions, not to unsupported source assumptions.
- pargap(t): reported minimum label-key support exceeds 2e by at least t.
- parrul: recursively compose predicates in prefix syntax with inherited varkor AND, varkal OR, krevneg NOT; octal numeral markers gal/gul, volum terminator, parser depth ceiling eight.

## Reading a design claim · 066

In [record 066](research/Undamakna-066.md), distinguish a question about **which settings** were selected from a question about **how many captures** were made.

- At setting mask 14, `varkor zharnshun zharnmek` reports that the earlier guarantee fails under the doubled budget and at least one pair remains unresolved.
- At length five, `varkor zharngak krevneg zharnpaz` says a successful design exists and is not unique. The recorded search found 21.

These predicates require the stated experimental context. The [draft timing predicates](proposals/timing.md) and [order extension](proposals/order.md) use a separate experimental grammar outside the active register.

### Time between readings (draft)

Two tones start at ticks 0 and 6. A flash lasts from 0 to 2 and a pulse from 2 to 5. Count the time when only the pulse is present. Its three ticks fill half the six-tick interval. The flash gets two ticks and neither signal is present for the last tick.

Each [proposed word](proposals/window.md) describes one state over that whole interval. Count the first onset and stop just before the second. Use the same recording for every clause. **Nim** negates one clause. **Kev** and **roz** each take two complete clauses.

| Draft expression | Reading | Here |
| --- | --- | --- |
| `zovpulvos` | The pulse alone occupies half the time. | True |
| `nim zovdarkun` | Both signals together occupy at least half the time. | False |
| `kev zovpulvos zovnulkun` | The pulse alone takes half the time and silence takes less than half. | True |
| `roz zovfesgan zovpulgan` | Either the flash alone or the pulse alone occupies a strict majority. | False |
| `kev nim zovpulkun nim zovpulgan` | The pulse alone takes neither less nor more than half. | True |

The last expression agrees with the first on every complete recording. If all you have is the two readings, leave the share unknown. Negation cannot supply a missing duration. Here **silence** means neither of the two signals is present, regardless of the sampling tones.

### The next change (draft)

A flash lasts from tick 0 until tick 2. A pulse starts at tick 2 and ends at tick 5. At the tone onset at tick 1, only the flash is present. Both signals change together at tick 2.

The [twelve written proposals](proposals/edges.md) describe one observed timeline. Both signals must have a change ahead when the tone starts. Include an onset at the sample and exclude an ending there. If the next change is unknown, leave even a negated report unevaluated.

| Draft expression | Reading | Here |
| --- | --- | --- |
| `zodfessim` | Flash alone now, both change together next. | True |
| `nim zodfesfen` | Exclude flash alone followed by the flash changing first. | True |
| `roz zodfesfen zodfespon` | Flash alone now, then one signal changes before the other. | False |
| `kev nim zodfesfen nim zodfespon` | Exclude both strict orders starting from flash alone. | True |

The last line implies the first only if the flash alone was present. If both signals were present instead, the two exclusions would still hold. **Nim** negates a whole report, including its initial condition.

### Two tone onsets (draft)

Fix one observed pair of tone onsets (**kivdin**, record 003). The [sixteen draft predicates](proposals/probes.md) describe the observed flash and pulse at those two instants. They make no claim about activity between them. Use one pair throughout an expression.

A flash lasts from tick 0 until tick 2 and a pulse from tick 2 until tick 4. Sample at ticks 1 and 2. The ending flash is absent at tick 2 and the starting pulse is present.

| Expression | Reading | Here |
| --- | --- | --- |
| `zomfespul` | Flash alone first, pulse alone second. | True |
| `nim zomdardar` | It is false that both signals were present at both readings. | True |
| `roz zomfespul zomdarpul` | Flash alone or both first, then pulse alone. | True |
| `kev nim zomnulnul nim zomdardar` | Exclude two empty readings and exclude two readings with both signals. | True |

The second expression allows both signals to be present once. It also allows two empty readings. The fourth excludes the latter. With a missing reading, leave the expression unevaluated.

### Comparing shared time (draft)

Choose a nonempty set of allowed timings in which a flash and a pulse overlap for positive time. Divide the shared time first by **dapnuv** (flash duration), then by **pavnuv** (pulse duration). A [draft word](proposals/shares.md) requires both shares in the same timing.

Suppose the flash lasts from 1 to 5 and the pulse from 2 to 4, or the signals trade places. The shorter signal is fully covered in either case. Only the two listed alternatives are allowed.

| Draft expression | Reading in this example |
| --- | --- |
| `kev zefvosral zefralvos` | Both alternatives are possible. Each needs a different timing. |
| `roz zefvosral zefralvos` | At least one of the alternatives is possible. |
| `nim zefvosvos` | No timing covers exactly half of each signal. |
| `kev zefvosral nim zefralvos` | The first alternative is possible and the reverse is excluded. This is false here. |

The first line does not license **zefralral**. Full coverage of the flash in one timing and full coverage of the pulse in another cannot establish full coverage of both together.

[All sixteen examples](proposals/shares.md) · [Guided results](proposals/shares-results.json)

### Comparing returns (draft)

A flash starts at tick 0. A pulse starts at tick 2 and returns at tick 4. Suppose the flash takes longer to repeat than the pulse. That still leaves three answers.

| Next flash | First to return | Proposed word for this possibility |
| --- | --- | --- |
| Tick 3 | Flash, by one tick | `zokdarkanul` |
| Tick 4 | Both together | `zokdarsilom` |
| Tick 5 | Pulse, by one tick | `zokdarvutul` |

In each row the flash starts first and its interval exceeds the two ticks between pulses. See **dapdin**, **pavdin**, **dapzel** and **pavzel** in [record 003](dictionary.tsv). The new words compare the separation between starts with the separation between returns, using the same clock for both signals.

Each word asserts that at least one allowed timing fits its description. With all three rows allowed, the first two sentences below hold and the last two fail.

| Written proposal | Reading |
| --- | --- |
| `kev zokdarkanul zokdarvutul` | A narrower flash lead and a narrower reversal are both possible. They require separate timings. |
| `roz zokdarsilom zokpelsilom` | A return tie is possible after a flash lead or a pulse lead, or both alternatives are possible. |
| `kev zokdarkanul nim zokdarsilom` | A narrower flash lead is possible, and no flash-first start can end in a tie. |
| `nim roz zokdarvutul zokdarvutin` | A flash lead cannot reverse with a narrower or equal gap. A wider reversal remains an open question. |

These are written proposals only. [See all 17 examples and the conditions for using them](proposals/returns.md).

### Comparing the middle pause (draft)

The [pause lesson](proposals/pause.md) compares one stretch of silence with the combined time occupied by two sounds. In a gap [0,7), let B run from 0 to 1 and D from 5 to 7. The pause lasts four ticks and the sounds last three altogether. This supports `zefrimar`. If B ends at tick 2 instead, the pause lasts three ticks and the sounds last four. This supports `zefrimul`. Both readings satisfy the earlier `zesrim`.

Each proposed word describes a possibility. Keep the observation window fixed across readings. When both readings above are admissible, the first expression below holds even though no single timing can have both properties.

| Expression | Meaning across the admissible readings |
| --- | --- |
| `kev zefrimul zefrimar` | A short middle pause is possible and a long one is possible, each with no silence at the edges. |
| `kev zesrim nim zefrimar` | Silence only in the middle is possible, but in no such reading is it longer than the sounds combined. |
| `roz zefverin zefrasin` | Equality is possible with additional silence only at the left edge, only at the right edge, or in both arrangements across readings. |
| `nim roz zefvosul zefvosar` | No reading has silence at both edges and a middle pause shorter or longer than the sounds combined. |

The last row does not prove equality. If the sounds meet in every reading, there is no middle pause to compare. To require an equal middle pause with silence at both edges in at least one reading, use `zefvosin`. Missing data leave the claim unevaluated.

### Silence across alternatives (draft)

The [silence lesson](proposals/silence.md) asks what might happen in a fixed gap between two sounds. Each of two other sounds, B and D, must occupy a positive part of the gap. Keep their identities fixed. An unknown recording is insufficient evidence for silence.

Use `zeslakar` when one possible timing has B covering the entire gap and D covering only part of it. In a different possible timing D might cover the whole gap as well. Compare these readings of the proposed forms with the operators from record 002.

| Expression | What has to be possible? |
| --- | --- |
| `kev zovlakum zeslakar` | In one timing both suffice individually. In another, only B suffices. |
| `kev zovlakar nim zovlakel` | B suffices in some timing. D never suffices. |
| `kev zesvenin zesvenas` | Silence remains only at the start in two readings. The sounds meet in one and overlap in another. |
| `nim roz zeslakar zeslakel` | Neither instrument can be the only one to cover the gap. They might both cover it, need each other or leave silence. |

Each possibility claim has its own scope. With B [1,3) and D [3,6) in a gap [0,6), the first tick is silent and the sounds meet. Extend B to tick 4 and they overlap. If both alternatives are admissible, the third row holds. If only the first is possible, it fails.

### One timing, three facts (draft)

The [joint handoff table](proposals/joint.md) lists twelve complete possibility claims. For example, `zemkanar` requires a single timing in which B starts a necessary handoff, the sounds meet without overlap and B lasts longer inside the gap. Establishing the three facts in different timings is insufficient.

In a gap [0,6), allow B [0,4) and D [4,6), or B [0,6) and D [2,4). The first timing makes `zemkanar` true. In the second, B covers the entire gap alone. Say `kev zemkanar nim zovmaren`. Here **nim** denies that every timing requires both sounds. At least one timing must lack a necessary handoff. Removing the second timing makes the compound false while `zemkanar` remains true.

### Starter and duration (draft)

The [starter questions](proposals/starter.md) keep the starter and the duration comparison in the same timing. Use the fixed gap and clipping rules below. The proposed `zunlakar` requires at least one necessary handoff in which B starts and covers more time inside the gap than D. The proposed `zunmakar` requires that in every admissible timing.

Suppose the first sound always lasts two ticks and the second lasts four, but either B or D may start. Then `kev kev zivlakar roz zavlakar zavlamar nim zunlakar` holds. B can start, and B can last longer, but each happens in a different timing. **Kev** joins complete statements. It does not bind the two possibilities to a common timing. **Nim** here denies that a joint example exists.

### Duration inside a gap (draft)

For the [duration questions](proposals/duration.md), first clip both sounds to the gap. Count shared time for both. The registered word `sen` compares durations. The twelve draft predicates also require a handoff, a particular join and a quantifier over admissible timings. They are complete claims within this exercise. Neither sound may fill the gap alone for a handoff to occur.

Let B cover [0,2) and D [2,6), or let B cover [0,4) and D [4,6). B always starts the handoff and the sounds always meet exactly. The longer sound changes. Use `kev zivmakan nim roz zavmakar roz zavmakel zavmakin`. The first clause fixes the direction and join. The second denies that any one duration comparison holds throughout. In contrast, `nim zavmakar` by itself only denies that every timing has a contact with B longer. It allows ties, overlap and even timings without a handoff.

### Handoff direction (draft)

Use the [direction questions](proposals/direction.md) with the same gap and sound identities across all possible timings. A handoff requires both sounds together to fill the gap and neither to fill it alone. In a valid timing without a handoff, neither sound qualifies as its starter.

Suppose B always starts the handoff but sometimes overlaps D and sometimes ends just as D begins. The claim `zivmakar` holds. The expression `roz zivmakan zivmakam` fails because it asks for either guaranteed contact or guaranteed overlap. To say that only the direction is certain, use `kev zivmakar nim roz zivmakan zivmakam`. Each quantifier belongs to its own predicate. **Nim** negates the full disjunction.

### Uncertain coverage (draft)

Fix a nonempty set of timings for the same two sounds B and D inside the same reference gap. The [twelve coverage predicates](proposals/reliability.md) each ask about some or all of those timings. Each predicate is a complete claim. Use **kev** for conjunction, **roz** for inclusive or and **nim** for negation.

If only B fills the gap in one timing and only D in the other, `zovmasol` is true. In every timing at least one sound suffices. But `roz zovmakar zovmakel` is false because neither specific sound suffices in every timing. Likewise, `kev zovlakar zovlakel` allows different timings for the two claims. Use `zovlakum` to require a common timing in which each sound suffices on its own.

### Two signals in one gap (draft)

Use the [four-event lesson](proposals/handoff.md) when B and D each occupy part or all of the positive gap between reference events A and C. Keep those roles fixed even if D sounds first. Each placement word states a complete claim. **Zothpel** says that B and D sound together for a positive duration inside the gap.

With A at [0,2) and C at [6,8), let B run from 2 to 4 and D from 4 to 6. Say `kev zothnel nim zothpel` for an uninterrupted handoff without overlap. Extend B to 5 and the claim becomes `kev zothmar zothpel`. In both cases `roz zothnel zothmar` holds. **Roz** takes two complete claims and allows either or both. Here the two placements exclude each other.

A missing measurement puts the whole example outside the draft grammar. Negating a claim cannot supply that measurement. See the [draft index](proposals/index.md) for the complete list of proposed spellings.

### Three measured events (draft)

In the [gap lesson](proposals/gap.md), fix two separated flashes A and C and a tone B that occupies some of the gap. The placement predicate **zethkar** says B covers all of A without covering all of C. The separate predicate **zethvak** asks whether B covers the entire gap.

With A at [0,2) and C at [6,8), a tone at [0,4) satisfies `kev zethkar nim zethvak`. Extend it to [0,6) and `kev zethkar zethvak` holds instead. The negation applies only to the second predicate. If the two flashes touch or the tone never enters the gap, this draft does not apply.

### A single supporting timing (draft)

In the [witness proposal](proposals/witness.md), `zuvlamar` asks whether at least one admissible timing has A strictly enclosing B. The same timing must meet both endpoint conditions. `nim zuvlamar` excludes enclosure from the whole set. The existing `zuvlek` handles identical endpoints. These questions take no explicit arguments and use the two events fixed by context.

### Scope in the order proposal

Fix the two events before asking a question. In `kev zuvladaf zuvlavok`, each predicate tests possibility separately. The first can be true because of one timing and the second because of another. In `kev zuvmadaf zuvmavok`, both statements must hold for every timing. No new meaning for **kev** is required. See the [two possible sightings](proposals/order.md).

## Deletion-tolerant timing and logic (050)

Use the inherited prefix connectives **varkor** for AND, **varkal** for OR, **krevneg** for NOT. For the scoped timing predicates, an unavailable observation yields unknown; negation preserves unknown. [Worked examples and tested grammar](research/Undamakna-050.md). This extension does not establish independent meaning recovery.

- [Scope and worked examples: 051](research/Undamakna-051.md)

- [Scope and worked examples: 052](research/Undamakna-052.md)

- [Scope and worked examples: 053](research/Undamakna-053.md)

- [Scope and worked examples: 054](research/Undamakna-054.md)

- [Scope and worked examples: 055](research/Undamakna-055.md)

- [Scope and worked examples: 056](research/Undamakna-056.md)

- [Scope and worked examples: 057](research/Undamakna-057.md)

- [Scope and worked examples: 058](research/Undamakna-058.md)

- [Scope and worked examples: 059](research/Undamakna-059.md)

- [Scope and worked examples: 060](research/Undamakna-060.md)

- [Scope and worked examples: 061](research/Undamakna-061.md)

- [Scope and worked examples: 062](research/Undamakna-062.md)

- [Scope and worked examples: 063](research/Undamakna-063.md)

- [Scope and worked examples: 064](research/Undamakna-064.md)

- [Scope and worked examples: 065](research/Undamakna-065.md)

- [Scope and worked examples: 066](research/Undamakna-066.md)

## Ordered allowances (067)

Eight new predicates evaluate typed ordered budget profiles. Example: **varkor yavdren yavmin** means that the lower-index candidate has strictly smaller deletion and insertion caps. At [0,0,2,2] this evaluates true. An unavailable scope remains unknown. [Grammar and 64 new definitions](research/Undamakna-067.md).

## Unknown policy and shared-world scope (068)

Eight new typed predicates distinguish same-policy, independent rival-world policy, envelope and sum-cap inference. **varkor zundren zunmin** asserts that all rivals are separated both under one same policy in both worlds and under independent competing policy choices. **varkor zunmur krevneg zuntor** remains unknown when the triangle context does not supply an envelope result. Prefix connectives inherit three-valued occurrence semantics; do not mistake jointly assumed policy for proven policy. [Grammar and worked examples](research/Undamakna-068.md).

## Piecewise policy and change scope (069)

Eight new predicates describe ordered compatible policy paths under bounded changes. **varkor prazmin prazrel** asserts that a path exists with at most two changes and that at least one change is needed; **krevneg praztor** remains unknown for an absent path set or observation context. The inherited prefix connectives keep their three-valued occurrence semantics. [Grammar and worked examples](research/Undamakna-069.md).

For example, suppose a complete path is possible with one change, and none is possible with zero changes. Both conditions in **varkor prazmin prazrel** hold. If a zero-change path also fits, the second condition fails. Neither result alone tells you which source sent a message. See the [paired comparison](RESEARCH.md#paired-comparison-for-edition-069).

## Erasure and retention scope (070)

Eight batch predicates extend the inherited prefix three-valued grammar. **varkor svalmin svalsol**: a path fits with at most one erasure, and minimum erasure count is one. True in a one-width rescue; false in a compatible unerased batch; unknown in absent context. **krevneg svaltor** remains unknown if no constraint family is available. An optional erasure is not a necessarily retained observation. [Full grammar and examples](research/Undamakna-070.md).

## Modular check scope (071)

Eight typed predicates describe joint residue-check support under declared data and check budgets. **varkor rymmin rymtor** means one data miss suffices, and zero data misses do not. True on one-data batch 5, false on clean batch 0, unknown without observations. The prefix connectives retain three-valued occurrence semantics. [Full grammar and examples](research/Undamakna-071.md).

## Prime-field support and unknown error location · 072

Use **fenmin** for feasibility with at most one miss among all six modulo-seven coordinates, not only the four data coordinates. Use **fentor** for recovery of feasibility from an empty strict family. In the guided one-data example, **varkor fenmin fentor** is true; in clean batch zero it is false. An absent context is unknown, and **krevneg fentor** remains unknown. **fensek** asserts singleton complete-payload feasibility; it is unknown when there is no candidate. **fenpem** detects an empty data-only radius-one family with a nonempty total-one family. **fensol** compares coordinate-projection advantage with the modulo-eight branch. **fenmur** tests strict expansion upon increasing the allowance; **fenrel** tests candidates added when a check miss is allowed. See the precise [definitions](dictionary/sweep-072.md), [worked proof and limitations](research/Undamakna-072.md) and [grammar test](research/Undamakna-072-Grammar.js).

## Declared erasures and observed-invalid supports · 073

**Zelqem** reports a declared missing coordinate; **zelmin** reports zero-mismatch feasibility after excluding those coordinates. **Zeltor** reports a singleton erased-data projection; **zelsek** reports singleton strict reconstruction of every erased coordinate, unknown without an erasure or candidate. **Zelpem** permits at most one observed mismatch; **zelsol** detects an observed empty support (not an erasure); **zelmur** detects radius-one rescue after such a contradiction; **zelrel** detects candidate-set expansion if empty support is incorrectly treated as missing. **Varkor zelqem zelsek** is true when a data position is absent but the two known checks and three observed residues determine it uniquely, such as batch erase1data 1. In a clean context the first predicate is false; in an absent context both are unknown. See the [worked examples and tests](research/Undamakna-073.md) and [definitions](dictionary/sweep-073.md).

## Reliability preference is not certainty · 074

**Relqem** detects distinct weighted score levels; **relmin** detects contraction relative to the minimum-count family; **reltor** reports a weighted singleton; **relsek** reports disagreement between opposite weights; **relpem** detects enlargement when both orientations are admitted; **relsol** detects singleton erased-symbol recovery under chosen weights, while **relmur** requires a singleton across both orientations; **relrel** detects contraction from minimum-count preference itself. Empty candidate families make these predicates unknown. **Varkor relmin reltor** expresses that weighting narrows the unweighted minimum family and gives a singleton. True on both aligned and reversed batch 3; only the aligned singleton is original. Thus this is a statement about the evidence-conditioned candidate sets, not a fact about the hidden original. See [definitions](dictionary/sweep-074.md) and [worked examples](research/Undamakna-074.md).

## Candidate-scoped uncertainty · 075

**Zulvar** means every candidate satisfies the following complete proposition; **zulkav** means at least one candidate satisfies it. Evaluate the proposition on the same payload before applying the scope, returning unknown for an empty family. **Zulqem** means its first residue equals zero, **zulmin** means its first residue equals one. In a family with just (0,0,0,0) and (1,0,0,0), **zulvar varkal zulqem zulmin** is true although neither individual universal claim is true. Both individual existential claims hold, but **zulkav varkor zulqem zulmin** is false. See the [definitions](dictionary/sweep-075.md), [record](research/Undamakna-075.md), and [grammar test](research/Undamakna-075-Grammar.js).

## Joint report support and provenance · 076

**Vuzqem**, **vuzmin**, and **vuztor** mean a candidate belongs to report A, B, or C respectively. **Vuzpem** requires two distinct supporting origins; **vuzsol** detects a supporting pair with the same origin. In the union of two divergent singleton report families, **zulkav vuzqem** and **zulkav vuzmin** may both be true while **zulkav varkor vuzqem vuzmin** is false: no same candidate is supported by both. In a majority formed by duplicating one coherent report, **zulvar vuzsol** may be true and **zulvar vuzpem** false. Origin tags are supplied, not proof of independence. See the [definitions](dictionary/sweep-076.md), [record](research/Undamakna-076.md), and [grammar test](research/Undamakna-076-Grammar.js).

## Fresh modular probe scope · 077

**Qezvaf**, **qezvem** and **qezvir** indicate a candidate fits the first, second and third modular response support. **Qezvash** means it fits all three. Suppose the possible payloads are (1,0,0,0) and (0,1,0,0), and the first three coordinates are queried with response zero. Then **zulkav qezvaf** and **zulkav qezvem** are each true but **zulkav varkor qezvaf qezvem** is false: no same candidate fits both. An empty family makes outer-scoped claims unknown. Fit to a response does not establish who supplied it. See the [definitions](dictionary/sweep-077.md), [record](research/Undamakna-077.md) and [grammar test](research/Undamakna-077-Grammar.js).

## Redundant coded-probe scope · 078

**Troqaf**, **troqem**, **troqir** and **troqol** assert zero, one, two or at least three observed support misses for a candidate. **Troqun** and **troqash** refer to the first and last acquired position. For the two possible payloads (1,0,0,0) and (0,0,0,1), queried with four ordered coordinate-unit rows and all-zero response supports, both **zulkav troqun** and **zulkav troqash** hold but **zulkav varkor troqun troqash** is false. Neither candidate misses both. **Zulvar troqem** is true. Empty candidate or acquisition context is unknown. A strict fit is not a guarantee of source identity. See the [definitions](dictionary/sweep-078.md), [record](research/Undamakna-078.md) and [grammar test](research/Undamakna-078-Grammar.js).

## Mixed association scope · 079

For correctly declared tags and remaining unordered output values, **vraquf**, **vraqem** assert zero or one labelled mismatch; **vraqir**, **vraqol** assert zero or one unmatched bag occurrence. **Vraqun** says every acquired tag is wrong and **vraqash** that no bag occurrence matches; both require their respective part to be nonempty. **Vraqesh** requires discrepancies in both parts of the same candidate. **Vraqish** requires strictly more than half the acquired bag occurrences to match.

In a diagnostic family of constant polynomials zero and one, tag coordinate zero with value zero and supply an unlabelled value one. The candidates have discrepancy pairs (0,1) and (1,0). **Zulkav vraqem** and **zulkav vraqol** are both true, but **zulkav varkor vraqem vraqol** is false: no single candidate has both. **Zulvar varkal vraqem vraqol** is true. Keep outer scope explicit, and return unknown with no candidates or no observations. See [the experiment](research/Undamakna-079.md) and [64 new definitions](dictionary/sweep-079.md).

## Shared coordinate-map scope · 080

**Srekuv** asserts exact companion shift compatibility with a present companion. **Srekem** requires a nonempty pilot set and zero pilot misses; **srekir** asserts exactly one pilot miss. **Srekol** identifies a matching first reference and **srekun** a mismatching last reference. **Srekash** is the identity coordinate map; **srekesh** is a nonidentity pure translation; **srekish** is nonunit slope.

Suppose q1(t)=t and q2(t)=t+1 in F7, the first linear coordinate witness at receiver coordinate zero is zero, and the diagnostic candidate family contains the identity and translation by one. Both map candidates explain the shift; only the identity matches the witness. **Zulkav srekem** and **zulkav srekesh** are true, but **zulkav varkor srekem srekesh** is false because neither candidate has both properties. **Zulvar srekuv** is true. A diagnostic family need not equal the strict fit family. For this association grammar, an empty candidate family or absence of both companion and references produces unknown outer scope; the primary vector alone is not association evidence. See [record 080](research/Undamakna-080.md) and [definitions](dictionary/sweep-080.md).

## Grouped reference scope · 081

Eight group-evidence atoms (brankuv, brankem, brankir, brankol, brankun, brankash, brankesh, brankish) use existing prefix operators varkor (AND), varkal (OR), krevneg (NOT) and outer scope zulvar (all candidates), zulkav (some candidate). Absent group evidence or empty family returns unknown at outer scope. Erased groups are omitted when identifying first and last acquired groups. Scope requires one shared map for conjunction, rather than combining incompatible witnesses.

Take q1(t)=t and q2(t)=t+1, with diagnostic candidate offsets 0 and 1 at unit slope. Let group 1 contain a linear t=0 observation of 0, group 2 erased, group 3 a linear t=0 observation of 1. **Zulkav brankol** (some map fits first acquired group) and **zulkav brankun** (some map fits last acquired group) are individually true; **zulkav varkor brankol brankun** is false. **Zulvar brankem** is true because each map misses one group, and **zulvar brankish** is true because one group is erased. These contrast distinct witnesses with a joint witness.

Eight atoms, two binary connectives and eight right operands give 16-fold left-branching growth at each depth, 8, 128, 2,048 expressions at depths 0–2. Add eight unary and sixteen complement controls, then two outer scopes: 4,416 different syntactic structures, 26 evidence contexts, 114,816 direct vs bitset evaluations, zero mismatches and zero parse round-trip failures, eight malformed inputs rejected. 144 distinct finite-suite truth profiles, not 4,416 independent meanings. Generated phrases are not vocabulary entries.

See [record 081](research/Undamakna-081.md) and [definitions](dictionary/sweep-081.md).

## Uncertain reference layout scope · 082

Eight new atoms measure admission by the six layouts and particular evidence patterns. Existing prefix varkor (AND), varkal (OR), krevneg (NOT); outer zulvar (all candidates), zulkav (some candidate). Unknown when candidate family empty or all positions absent. In a diagnostic family with offsets 0 and 2, slope 1 and support singleton readings [2,3,0,1], candidate 0 has two misses (linear pair) so precisely one layout admits it; candidate 2 has one miss so all six admit it. **Zulkav plenkem** (some candidate has exactly one admitting layout) and **zulkav plenkir** (some candidate has all six admitting layouts) are individually true; **zulkav varkor plenkem plenkir** is false because no single candidate satisfies both. The expressions require a joint witness, not separate witnesses. The grammar diagnoses a declared family; a diagnostic family need not be the strict fit family.

Eight atoms and two binary operators with an eight-choice right operand yield 16-fold branching per depth: 8,128,2,048 left-branch expressions at depths zero through two. Eight unary and sixteen complement controls plus two scopes give 4,416 different syntactic structures. Evaluated across 42 contexts (including explicit hard miss masks and missing/off-support cases), 185,472 direct-versus-bitset evaluations, zero mismatches or parser round-trip failures; 8/8 malformed inputs rejected. 76 observed finite-context truth profiles; not 4,416 distinct meanings, not a universal equivalence test.

See [record 082](research/Undamakna-082.md) and [definitions](dictionary/sweep-082.md).


## Joint topology and offset witness · 083

**Zulkav threkav**: some nominated joint candidate fits all acquired reference groups. **Zulkav threkem**: some candidate fits every acquired topology marker. Both may be true while **zulkav varkor threkav threkem** is false if they refer to different joint witnesses. Eight atoms with existing prefix Boolean and scope operators yield 4,416 tested syntactic structures across 25 contexts; 100 finite truth profiles. No independent interpretation claim. [Record](research/Undamakna-083.md) · [Definitions](dictionary/sweep-083.md).


## Causal partition and marker distance · 084

**Zulkav salkav** means some nominated partition-rank witness has at least three acquired domains; **zulkav salkem** means some witness exactly fits the markers. Both can be true with no common witness, so **zulkav varkor salkav salkem** may be false. Eight atoms and existing prefix grammar give 4,416 tested structures across 27 contexts, 210 finite truth profiles. [Record](research/Undamakna-084.md) · [Definitions](dictionary/sweep-084.md).
