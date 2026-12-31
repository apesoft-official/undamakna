# Undamakna research · 084

[Dictionary](README.md) · [Grammar](GRAMMAR.md)

## 30 December 2026 · How long was the pulse alone?

[Study](proposals/window.md) · [Definitions](proposals/window.tsv) · [Grammar](GRAMMAR.md#time-between-readings-draft) · [Checker](window.cjs) · [Results](proposals/window-results.json)

Twelve written proposals compare the duration of each of four signal states with half the time between two tone onsets. The denominator stays fixed even when a signal starts before the window or ends after it. Sum separated stretches of the same state. The [draft index](proposals/index.md) now covers 232 proposals across 18 studies. Edition 083 retains 5,204 active headwords and its original codes. No pronunciation or code is assigned to these drafts.

Over 9,261 integer timelines, clipping and counting occupied slots agreed. All twelve predicates had distinct truth profiles and five worked expressions passed 46,305 guided evaluations. In the 6,895 cases shared with the next-change study, the two timed readings settled the pulse-alone comparison in 2,272 cases. Knowing which signal changed next raised that number to 3,843. Adding the tick of that change raised it to 5,456. The exact first change still left 1,439 cases ambiguous, including 407 with all three answers possible. The calculation assumes a single positive interval per signal and a common clock. The grid supplies exact timings and the test supplies meanings. Blind understanding and physical performance remain unmeasured.

The 3,028 headword rows through 048 agree with [the original register](https://github.com/apesoft-official/undamakna/blob/4a197f9803cebab0d8b4ea522bb7bf946d11ff25/dictionary.tsv). The [guide](guide-083-results.json) covers all 50 dictionary pages. No numbered record or active definition changed in this study.

## 30 December 2026 · Comparing two repetitions

[Lesson](GRAMMAR.md#did-both-signals-return) · [Checker](check-dual.cjs) · [Results](dual-results.json)

Using the registered clauses from 002–003, we tested both orders of a binary conjunction inside another. We enumerated positive-length intervals on integer ticks 0–6. For each overlapping pair we checked four subsequent observations (neither repeats, flash only, pulse only, both). Of 301 pairs, 91 tie at the end. Across 1,204 contexts and 16 expressions, 1,680 of 19,264 evaluations are true. Each requires both repetitions and the stated strict order of the original endings. This guided check supplies the meanings and reference events. It measures neither blind inference nor listener performance. No words or codes changed.

The cumulative TSV now sorts entries alphabetically while the pages group them by record. The [page check](verify.cjs) compares exact rows independently of order and still rejects duplicate spellings. [Rebuilding the interval report](proposals/interval-results.json) updated its coverage to 5,204 rows across 50 pages. The [export check](check-register-083.cjs) reproduces the [083 comparison](register-083-results.json).

## 30 December 2026 · Causal-domain probes · 084

[Record](research/Undamakna-084.md) · [Runner](research/Undamakna-084-Run.js) · [Results](research/Undamakna-084-Results.json) · [Manifest](research/Undamakna-084-Public-Export-Manifest.json)

64 new base words, 5,268 active. 16,952 modeled calibration trials, 348,480 hard marker cases and 13,200 simulated captures. Adaptive radius correctly recovered 155,910 hard cases within the mathematical distance bound; 100 altered calibration matrices gave wrong valid partitions. Hidden correlation yielded 40 wrong marker labels and 10 wrong payloads in 40 simulated scenarios. No physical or independent blind tests. Engineering 90% unchanged.

## 30 December 2026 · Explicit topology markers · 083

[Record](research/Undamakna-083.md) · [Runner](research/Undamakna-083-Run.js) · [Results](research/Undamakna-083-Results.json) · [Manifest](research/Undamakna-083-Public-Export-Manifest.json)

64 new base words, 5,204 active, zero retired. 3,072 marker cases, 40,824 hard joint cases, 9,040 simulated scalar captures; 40/40 known strong-layout sources recover correctly with one marker substitution and one reference-group substitution. Two marker substitutions give eight wrong singletons. No physical tests or blind interpretation. Engineering 90% unchanged.

## 30 December 2026 · Next change after a tone

[Study](proposals/edges.md) · [Definitions](proposals/edges.tsv) · [Grammar](GRAMMAR.md#the-next-change-draft) · [Checker](edges.cjs) · [Results](proposals/edges-results.json)

On ticks 0–6, choose one positive interval for each signal and a tone onset on ticks 0–5. Both signals still had a change ahead in 1,547 of 2,646 cases. The other 1,099 fall outside the draft. All 12 words occurred. Direct endpoint comparisons agreed with a separate scan of occupied ticks. Four example expressions passed 6,188 guided evaluations.

Adding a later reading gave 6,895 cases. Grouped by just the two observed states, four of the 16 patterns forced the next change. The other twelve allowed all three orders. An initial assumption that adjacent samples always settle the question failed when the state stayed unchanged. At one tick of separation, 59 of 74 groups defined by exact ticks and readings had a unique answer, two had two answers and 13 had three. This depends on the integer grid and uninterrupted signals. Blind interpretation and physical testing remain open.

Run `node edges.cjs`. At the time of this study the [draft index](proposals/index.md) contained 220 proposals across 17 studies. The earlier two-reading checker counts only its original studies so its archived report stays reproducible. No active headwords or numbered releases were added.

## 30 December 2026 · Historic register and symbol sequences

[Archived 048 codes](research/wire-048.tsv) · [Checker](check-wire.cjs) · [Results](wire-results.json)

All 3,028 register rows through 048 matched the [published 048 dictionary](https://github.com/apesoft-official/undamakna/blob/4a197f9803cebab0d8b4ea522bb7bf946d11ff25/dictionary.tsv). The historical lookup preserves the three fields from the public 001–048 export’s LEXICON.csv. Of the original glosses, 2,942 exactly match the [082 cumulative export](research/Undamakna-082-Dictionary.jsonl). Fourteen differ by hyphenation and 72 by a leading article. The [register check](check-register-082.cjs) separately reconciles that export with current dictionary wording.

Run `node check-wire.cjs`. The original symbol sequences were distinct and none was a prefix of another. All words decoded in both alphabetical directions and the arithmetic example decoded as written. These tests concern exact symbol streams. They do not demonstrate audio recovery, pronunciation, blind understanding or assignments for later entries.

## 30 December 2026 · End order and recurrence

[Examples](GRAMMAR.md#which-signal-came-back-after-the-endings) · [Checker](check-recurrence.cjs) · [Results](recurrence-results.json)

The [endpoint study](endpoints-results.json) gives 301 overlapping pairs on ticks 0–6. For each pair we stipulated four subsequent observations after a gap. Neither signal, the flash alone, the pulse alone or both could recur. A parser for 16 conjunctions agreed with the stipulated facts in all 19,264 evaluations, including 3,360 true readings. None of the 91 tied pairs licensed a strict comparison. When both signals repeated and the endpoints differed, both individual recurrence reports were true. A single positive report leaves the other signal open.

Run `node check-recurrence.cjs` at the repository root. This is a guided semantic check using records 002 and 003. It does not measure blind interpretation or prove that a listener would infer the gap. No words, codes or numbered records changed.

## 30 December 2026 · Minimum-cost group allocation · 082

[Record](research/Undamakna-082.md) · [Runner](research/Undamakna-082-Run.js) · [Results](research/Undamakna-082-Results.json) · [Manifest](research/Undamakna-082-Public-Export-Manifest.json)

64 additions, 5,140 active, zero retired. Four scalar references are minimum within the six-law catalogue for three uniformly injective groups. In 4,536 hard substitutions, nominal assumption gives 396 wrong unique decisions when alternate layouts govern injection; union retains truth in all one-group controls. 6,428 simulated captures with zero detector errors. Engineering 90% unchanged; blind and physical tests absent.

## 30 December 2026 · Two observations of continuous signals

[Study](proposals/probes.md) · [Proposed definitions](proposals/probes.tsv) · [Grammar](GRAMMAR.md#two-tone-onsets-draft) · [Runner](probes.cjs) · [Results](proposals/probes-results.json)

All 16 transitions occurred in 9,261 interval and sample combinations on ticks 0–6. In 798 of the 1,631 cases with two empty readings, at least one signal was active at an intervening tick. Empty samples alone cannot establish silence throughout the gap.

Of 64 three-reading patterns, 49 occurred across 15,435 cases. Each of the other 15 requires at least one signal to be present, absent, then present again. The conclusion depends on both signals being uninterrupted. Four grammar expressions passed 37,044 guided evaluations. No blind inference, physical capture or pronunciation testing was performed. These 16 unnumbered proposals bring the [draft index](proposals/index.md) to 208. At the time of that independent draft study, edition 081 contained 5,076 active headwords.

## 30 December 2026 · End order and duration

[Examples](GRAMMAR.md#does-ending-later-mean-lasting-longer) · [Run the check](check-span.cjs) · [Results](span-results.json)

On ticks 0–6, 301 ordered flash and pulse pairs of positive duration overlap for positive time. The flash ends first in 105. The pulse is longer in 81, equally long in 13 and shorter in 11. Counting occupied ticks independently agrees with all 2,408 evaluations of eight equivalent conjunctions. The timing model supplies the readings. This guided check uses records 002 and 003 and adds no headwords, numbered edition or blind evidence. Run `node check-span.cjs` at the root.

## 30 December 2026 · Correlated reference groups · 081

[Record](research/Undamakna-081.md) · [Runner](research/Undamakna-081-Run.js) · [Results](research/Undamakna-081-Results.json) · [Manifest](research/Undamakna-081-Public-Export-Manifest.json)

64 additions, 5,076 active, zero retired. All 756 strong one-group hard substitutions uniquely recover; weak design leaves 72 ambiguous. 8,560 simulated captures, zero extraction errors. Two coherent group faults give 40 wrong unique payloads; blind and physical tests absent. Engineering 90% unchanged.

## 30 December 2026 · Two shares of one overlap

[Lesson](proposals/shares.md) · [Definitions](proposals/shares.tsv) · [Grammar](GRAMMAR.md#comparing-shared-time-draft) · [Check](shares.cjs) · [Results](proposals/shares-results.json)

The start and end order can stay fixed while the shared time shrinks from three quarters of each signal to one quarter. The overlap coefficient **deshnel** also stays at 1 whenever one signal fully contains the other. The proposed words distinguish how much of each signal is covered in a single timing.

Run `node shares.cjs`. On ticks 0–8, 876 pairs overlapped for positive time and 420 were excluded. Endpoint arithmetic agreed with independent slot counts. The smallest integer grid starting at zero that represented all sixteen meanings ended at tick 6. The earlier [boundary study](overlap-results.json) counted the same 301 overlapping pairs on that smaller grid.

Four grammar examples passed 262,140 guided evaluations on all 65,535 nonempty sets of classes. In 8,192 sets both half-and-whole alternatives were possible while full mutual coverage was absent. Fourteen malformed or out-of-domain inputs were rejected. These are checks of supplied meanings. No pronunciation, transmission codes or blind inference results were added.

At that point the [draft index](proposals/index.md) listed 192 written proposals across fifteen studies. The edition 080 export retains its historical 176 drafts and 5,012 active headwords. The 3,028 entries from [edition 048](https://github.com/apesoft-official/undamakna/blob/4a197f9803cebab0d8b4ea522bb7bf946d11ff25/dictionary.tsv) still match the current register by spelling, definition and record.

## 30 December 2026 · Comparing both boundaries

[Lesson](GRAMMAR.md#which-signal-lasted-beyond-the-other) · [Test](check-overlap.cjs) · [Results](overlap-results.json)

Run `node check-overlap.cjs`. On the same 301 overlapping pairs as the [endpoint check](endpoints-results.json), 35 pairs supported each strict start and end ordering. In the results, F means the flash came first and P means the pulse came first. Read start then end. The 91 tied starts and 91 tied ends overlap on 21 identical intervals, giving 161 pairs with at least one tie.

All 32 expressions agreed with their supplied truth conditions on 9,632 evaluations. Removing one timestamp left 128 comparisons unresolved. These guided tests check two comparisons joined by **kev**. They do not establish blind comprehension, pronunciation or the frequency of real events. The expressions reuse existing words and leave edition 080 at 5,012 headwords and 176 excluded proposals.

## 30 December 2026 · Shared coordinate recovery · 080

[Record](research/Undamakna-080.md) · [Runner](research/Undamakna-080-Run.js) · [Results](research/Undamakna-080-Results.json) · [Manifest](research/Undamakna-080-Public-Export-Manifest.json)

64 additions, 5,012 active, zero retired. Exhaustive 100,842 source/map combinations: all 100,548 nonconstant cases recover the slope from a shared shift, then offset with one correct reference. 5,840 simulated captures, zero detection errors. Coherently displaced references give 40 false singletons. Engineering 90% unchanged; no physical or independent blind test.

## 30 December 2026 · Comparing known endpoints

[Grammar](GRAMMAR.md#which-signal-ended-first) · [Check](check-endpoints.cjs) · [Results](endpoints-results.json)

Run `node check-endpoints.cjs`. Choose a positive interval per signal with integer endpoints from 0 through 6. Of 441 ordered pairs, 301 overlap for positive time. A flash ended first in 105 pairs, a pulse in 105 and both tied in 91. On this grid, starting together also occurred 91 times. The two sets differ. A flash from 1 to 5 and a pulse from 1 to 4 share only the start.

The check parses 12 written forms from records 002 and 003, compares them with the supplied endpoints in 3,612 evaluations and rejects five malformed inputs. It withholds all twelve comparisons when either endpoint is missing. This guided grammar exercise gives no evidence of blind interpretation or pronunciation. Edition 079 retains 4,948 headwords and 176 separately indexed proposals.

## 30 December 2026 · Association ambiguity · 079

[Record](research/Undamakna-079.md) · [Runner](research/Undamakna-079-Run.js) · [Results](research/Undamakna-079-Results.json) · [Manifest](research/Undamakna-079-Public-Export-Manifest.json)

64 additions, 4,948 active, zero retired. Exhaustive 2,401 cubic payloads: 85 unlabelled signatures; only seven singleton payloads without tags, 2,023 with three correct tags, all with four. In 2,760 simulated captures no extraction errors; coherent affine mislabelling gives 40 false singletons. Engineering 90% unchanged; no physical or blind interpretation test.

## 30 December 2026 · When the later signal repeats sooner

[Lesson](proposals/returns.md) · [Written definitions](proposals/returns.tsv) · [Grammar](GRAMMAR.md#comparing-returns-draft) · [Check](returns.cjs) · [Results](proposals/returns-results.json)

Run `node returns.cjs`. On the earlier five-tick grid the check reproduced the 20 flash leads, five pulse leads and ten ties on return after a flash lead. Extending the grid to seven ticks gave 441 pairs of schedules with both returns present. In 105 the flash started first and the pulse had the shorter interval. Each return order occurred 35 times. The size of the initial lead relative to the difference between intervals settles the result.

The 17 new written proposals separate changes of leader from changes in the gap. Each has a distinct spelling and a worked example. Four expressions using **kev**, **roz** and **nim** agreed with direct tests on all 131,071 nonempty sets of outcomes, for 524,284 evaluations. Fourteen invalid inputs were rejected. These guided checks use supplied meanings and timings. They provide no blind inference or pronunciation evidence.

The [draft index](proposals/index.md) now lists 176 proposals across fourteen studies. Edition 078 archived 159. Its 4,884 registered headwords and their codes are unchanged. All 3,028 entries from [edition 048](https://github.com/apesoft-official/undamakna/blob/4a197f9803cebab0d8b4ea522bb7bf946d11ff25/dictionary.tsv) still match in spelling, definition and record number.

## 30 December 2026 · Two repetitions after ordered starts

[Lesson](GRAMMAR.md#which-signal-returned-first) · [Check](check-onsets.cjs) · [Results](onset-results.json)

Run `node check-onsets.cjs`. Over ticks 0 through 4, each signal has one start and at most one later repetition. All 16 nested forms from records 002 and 003 agreed with the supplied events on all 225 schedules, for 3,600 evaluations. Both signals repeated in 35 schedules where the flash began first. In 20 the flash returned first, in five the pulse returned first and in ten they returned together. Reversing the order of the clauses preserves the meaning.

The enumeration supplies event identities and exact times. It tests scope and the limits of the inference. It measures neither human comprehension nor the likelihood of any schedule in nature. The register and the draft list are unchanged.

## 30 December 2026 · Redundant modular evaluations · 078

[Record](research/Undamakna-078.md) · [Runner](research/Undamakna-078-Run.js) · [Results](research/Undamakna-078-Results.json) · [Manifest](research/Undamakna-078-Public-Export-Manifest.json)

64 additions, 4,884 active, zero retired. Six- and seven-point cubic evaluation codes have exact minimum distances three and four. In paired guided simulations, six points correct one error and seven points correct one error plus one erasure in all 40 cases each. Two errors plus erasure give 27 wrong unique decisions and 13 empty families. Coherent alternate responses give 40 wrong unique decisions. 2,000 new simulated captures; no physical or independent blind tests. Engineering 90% unchanged.

## 30 December 2026 · Comparing the middle pause

[Lesson](proposals/pause.md) · [Definitions](proposals/pause.tsv) · [Grammar](GRAMMAR.md#comparing-the-middle-pause-draft) · [Test](pause.cjs) · [Results](proposals/pause-results.json)

Twelve unnumbered written proposals distinguish the duration of the pause between two sounds from silence at the edges. The [draft dictionary](proposals/index.md) now contains 159 entries across thirteen studies. The edition 077 export retains its original 147 excluded drafts. All 3,028 rows from the [edition 048 register](https://github.com/apesoft-official/undamakna/blob/4a197f9803cebab0d8b4ea522bb7bf946d11ff25/dictionary.tsv) matched their current spellings, definitions and record numbers. The active count remains 4,820.

Two methods agreed on 7,571 ordered interval pairs. Extending the earlier sound by one tick while retaining a positive pause changed 312 of 912 comparisons. In 98 cases the pause switched directly from longer to shorter. With all twelve categories available in an eight-tick window, four compound expressions passed 16,380 evaluations over 4,095 nonempty subsets. These guided results concern supplied timings and definitions. Pronunciation, transmission codes and independent comprehension remain untested.

## 30 December 2026 · Repetition and scope

[Lesson](GRAMMAR.md#what-repeats-and-what-ends) · [Check](check-onsets.cjs) · [Results](onset-results.json)

The existing records 002 and 003 support the new examples. Run `node check-onsets.cjs` to reproduce the original 216 checks and the added 5,760 evaluations. For each of 36 start pairs and each orientation, vary three supplied facts independently. These describe whether the focal signal ended, whether the flash repeated and whether the pulse repeated. Two readings of a negated end and eight readings combining a strict comparison with a repetition were checked for each input. All matched. Four attempts to evaluate an unknown end were rejected.

These are guided truth evaluations. The input supplies the repetition facts and end observation. The check does not infer them from a recording or measure comprehension. No headwords or pronunciation rules changed.

## 30 December 2026 · Fresh modular probes · 077

[Record](research/Undamakna-077.md) · [Runner](research/Undamakna-077-Run.js) · [Results](research/Undamakna-077-Results.json) · [Manifest](research/Undamakna-077-Public-Export-Manifest.json)

64 additions, 4,820 active, zero retired. Exhaustive 5,762,400 dot products confirm 343 colliding rows per fixed nonzero difference. In 40 paired simulated source configurations, three fresh correct probes resolve 39 uniquely, repeated or scaled probes 12, orthogonal probes none. Alternate-sourced responses select a wrong singleton in all 40. There are 1,360 new simulated captures; no physical or independent blind tests. Engineering 90% unchanged.

## 30 December 2026 · Where silence remains

[Lesson](proposals/silence.md) · [Definitions](proposals/silence.tsv) · [Grammar](GRAMMAR.md#silence-across-alternatives-draft) · [Test](silence.cjs) · [Results](proposals/silence-results.json)

The joint handoff study grouped together every timing where a handoff was unnecessary or incomplete. Twelve new written proposals distinguish ten ways silence remains and two cases in which only one instrument suffices. The existing `zovlakum` covers the case where each instrument suffices. The [draft dictionary](proposals/index.md) now has 147 proposals across twelve studies. Edition 076 retains 4,756 active headwords and its original snapshot of 135 excluded drafts. No spelling, sense, code or numbered release changed.

Two classifiers agreed on all 441 ordered pairs of intervals. Excluding necessary handoffs left 13 categories. Over all 8,191 nonempty subsets of those categories the twelve earlier coverage questions produced 12 answer patterns. Adding the new questions distinguished all subsets. Removing either sole-sufficiency question left 6,145 patterns. Removing any one silence question left 4,103. Four compound expressions passed 32,764 checks. These are guided results on categories chosen for this test. They do not measure blind inference or speech.

The earlier joint test now reads only its eleven studies when checking the index. Its saved results are unchanged. The publication check covers the full current index.

## 30 December 2026 · Comparing two known starts

[Grammar lesson](GRAMMAR.md#did-the-flash-start-first) · [Run the check](check-onsets.cjs) · [Results](onset-results.json)

Run `node check-onsets.cjs` at the repository root. Six expressions from records 002 and 003 were evaluated on every ordered pair of start times from tick 0 through tick 5. All 216 evaluations agreed with the signed time difference and the assumption that both events occurred. Reversing the arguments and replacing earlier with later preserved the same 15 positive cases. Negating earlier admitted 21 pairs, including all six ties. A conjunction of two starts held in all 36 cases.

The check also matched nine definitions and rejected six strings outside this lesson's fragment. This guided test assumes exact timestamps. It measures neither perception nor independent understanding, and supplies no pronunciation evidence. The register and proposal index are unchanged.

## 30 December 2026 · One timing, three facts

[Lesson](proposals/joint.md) · [Definitions](proposals/joint.tsv) · [Test](joint.cjs) · [Measurements](proposals/joint-results.json)

Twelve unnumbered written proposals combine the starter, join and relative duration in one possible handoff. One question distinguishes the disjoint sets left unresolved by the starter study. The twelve questions alone gave 4,096 answer sets. Adding the earlier universal coverage question distinguished all 8,191 nonempty subsets of the 13 modeled categories. Removing any one new question left 7,423 answer sets even with all 36 earlier questions and the universal coverage question available.

The runner tested 106,483 individual answers and 24,573 compound answers. The six-tick grid preserves neither exact timestamps nor differences among timings without a necessary handoff. These are guided tests of defined meanings. No listener or blind inference was tested.

The [draft index](proposals/index.md) now covers 135 proposals across eleven studies. The starter runner reads its original ten tables to preserve its archived result. Edition 075 remains at 4,692 active entries. No registered spelling, code or sense changed.

## 30 December 2026 · Reading the draft counts in edition 075

The [archived guide](guide-075-results.json) covers nine studies through duration. Its 111 drafts exclude the 12 later [starter proposals](proposals/starter.tsv). The [publication check](check-publication.cjs) now rebuilds the current draft index from the study list, checks each definition and link against its table, and compares each saved running count at the stage it describes. All 123 indexed proposals were distinct from the 4,692 registered spellings. These are publication checks with no new language trials.

## 30 December 2026 · Starter and duration

[Lesson](proposals/starter.md) · [Definitions](proposals/starter.tsv) · [Runner](starter.cjs) · [Results](proposals/starter-results.json)

Twelve unnumbered written proposals ask whether the identity of the starter and the relative duration hold in the same handoff. The previous two studies gave 616 answer sets across 8,191 sets of timing patterns. Adding the starter comparison produced 1,714. In 1,440 cases B could start and could last longer but never did both together. Two disjoint sets still agree on all 36 questions. These are guided logical comparisons using supplied event labels. Blind comprehension remains untested.

The [draft dictionary](proposals/index.md) contained 123 proposals at this stage. The duration test reads its original nine tables to preserve its archived 111-entry result. The new runner checks ten tables for spelling collisions and compares the new definitions against registered and earlier definitions. All 3,028 rows of the [048 register](https://github.com/apesoft-official/undamakna/blob/4a197f9803cebab0d8b4ea522bb7bf946d11ff25/dictionary.tsv) remain unchanged. No active words, codes or numbered releases were added here.

## 30 December 2026 · Duration inside a gap

[Lesson](proposals/duration.md) · [Definitions](proposals/duration.tsv) · [Test](duration.cjs) · [Results](proposals/duration-results.json)

Twelve unnumbered proposals ask which sound covers more of a gap during a necessary handoff. Moving an exact contact from tick two to tick four inside a six-tick gap can reverse the duration comparison while preserving all twelve earlier direction answers.

On a common six-tick grid, 30 of 441 interval pairs needed both sounds. Across 8,191 nonempty sets of patterns, the number of distinct answer sets rose from 22 to 616. In 1,440 sets, exact contact and a longer B were each possible but never occurred together. These are guided comparisons with known meanings. They give no evidence of blind comprehension or real-world frequency.

The [index](proposals/index.md) now lists 111 drafts. The direction test retains its original eight tables and 99-entry result. The duration test checks all nine. All 3,028 rows from [edition 048](https://github.com/apesoft-official/undamakna/commit/4a197f9803cebab0d8b4ea522bb7bf946d11ff25) still match the active register exactly. No active spelling, meaning, code or release number changed.

## 30 December 2026 · Distinct observations and quorum · 076

[Record](research/Undamakna-076.md) · [Runner](research/Undamakna-076-Run.js) · [Results](research/Undamakna-076-Results.json) · [Manifest](research/Undamakna-076-Public-Export-Manifest.json)

64 additions, 4,756 active, zero retired. In 240 fresh batches (3,450 simulated captures), labelled majority selects 50 correct and 41 wrong singletons, origin quorum 51 correct and 40 wrong. Majority recovered 19 of 30 one-coherent cases uniquely with no errors, but yielded 20 wrong singletons in the two-common regime. All in-premise asserted coordinates correct. No independent blind evaluation; 90% engineering completion unchanged.

## 30 December 2026 · Scoped contract and abstention · 075

[Record](research/Undamakna-075.md) · [Runner](research/Undamakna-075-Run.js) · [Results](research/Undamakna-075-Results.json) · [Manifest](research/Undamakna-075-Public-Export-Manifest.json)

64 additions, 4,692 active, zero retired. 3,600 new simulated captures and 160 replay batches. All 520 multi-radius candidate comparisons pass. The frozen radius-one singleton policy returned 23/120 calibration decisions with zero errors; heldout it returned 18/240 decisions, 11 wrong coherent replacements. Full families give correct forced values only when the actual support-miss bound holds. 4,416 scoped grammar structures evaluated over eight contexts with zero discrepancies. Engineering milestone completion 90%; independent blind evaluation untested. The archived experiment ledger excluded 111 drafts at its starting revision; twelve additional concurrent timing proposals were reconciled at publication, with none added to the active register and no normalized form or exact definition collision.

## 30 December 2026 · Reliability ranking · 074

[Record](research/Undamakna-074.md) · [Runner](research/Undamakna-074-Run.js) · [Results](research/Undamakna-074-Results.json) · [Manifest](research/Undamakna-074-Public-Export-Manifest.json)

64 additions, 4,628 active, no retirements. With exact hard observations at the mixed erasure/error boundary, every one of 180 aligned tags allows a weighted correct singleton, whereas all 720 wrong-location tags yield a wrong singleton. The 40-batch calibration and 120-batch held-out simulations use 2,000 pulse captures. Reversal adds seven wrong unique answers beyond unweighted ranking; uniform location adds nine. The full radius-one family retains every original in the three one-error holdout regimes. Neither ranking nor guided decoding proves independent meaning recovery. Nine milestones remain credited.

### Publication check for 074

The [guide](guide-074-results.json) covers 41 dictionary pages. The [register comparison](register-074-results.json) accounts for 4,560 normalized matches and 68 documented wording variants. All 111 timing drafts remain outside the 4,628 active headwords. Updating the [interval report](proposals/interval-results.json) left the 1,296 ordered pairs and 2,592 example checks unchanged. The publication check now verifies the number of later records, archived draft count and current guide command alongside the totals. This reconciliation adds no trials or entries.

## 30 December 2026 · Mixed erasure and substitution · 073

[Record](research/Undamakna-073.md) · [Runner](research/Undamakna-073-Run.js) · [Results](research/Undamakna-073-Results.json) · [Manifest](research/Undamakna-073-Public-Export-Manifest.json)

64 additions, 4,564 active, no retirements. 42,474 exact mask/offset/radius decoder comparisons and 167,930 full-origin in-bound cases passed. The q7 mixed bound guarantees one substitution or two known erasures, not both one erasure and one substitution: all 180 such boundary offsets were ambiguous. Across 160 simulated batches, 2,530 pulse captures were measured and 270 physical-slot opportunities deliberately missing. A measured empty support is a contradiction that consumes a mismatch, not a free erasure. Nine milestones remain credited; independent blind evaluation untested.

### Publication check for 073

The [guide](guide-073-results.json) covers 4,564 registered headwords and 40 dictionary pages. The README guide summary and [interval results](proposals/interval-results.json) still showed 4,500 headwords on 39 pages. Repeating the check updated both totals and left the 1,296 interval comparisons unchanged. The [publication check](check-publication.cjs) compares the current edition headings, links, totals and saved reports against the register. Run it after refreshing the numbered exports and interval report. It adds no trials or vocabulary.

## 30 December 2026 · Prime checks and unknown error location · 072

[Record](research/Undamakna-072.md) · [Runner](research/Undamakna-072-Run.js) · [Results](research/Undamakna-072-Results.json) · [Manifest](research/Undamakna-072-Public-Export-Manifest.json)

64 new words, 4,500 active, zero retirements. Exact minimum distance is three for the modulo-seven systematic code and two for modulo eight. All 86,436 q7 one-error cases uniquely decode; q8 has 36,864 ambiguous of 172,032. Across 100 paired simulated batches and 2,000 pulse captures, the total-one soft family restores eight of twenty changed coordinates uniquely for both codes. Out-of-model substitutions and coherent check replacements still produce false unique answers. No physical or independent blind experiment occurred. Nine of ten fixed milestones remain credited.

## 30 December 2026 · Handoff direction

[Lesson](proposals/direction.md) · [Definitions](proposals/direction.tsv) · [Test](direction.cjs) · [Results](proposals/direction-results.json)

Twelve new draft predicates distinguish the starter of a necessary handoff and whether the two sounds overlap or meet at a boundary. With directions distinguished, the earlier 15 timing patterns become 17. Of 131,071 nonempty sets, 15 require a handoff in every timing. Nine of those leave its direction open. Adding the new questions increases the number of distinguishable answer patterns from 22 to 162 on the same sets.

The [index](proposals/index.md) contained 99 drafts at that stage. The earlier reliability check remains scoped to its seven original studies, preserving its 87-entry result. The new test compares all eight studies. This was a guided enumeration with known meanings. No active definition, code, numbered edition or pronunciation changed.

## 30 December 2026 · Uncertain coverage

[Lesson](proposals/reliability.md) · [Definitions](proposals/reliability.tsv) · [Test](reliability.cjs) · [Results](proposals/reliability-results.json)

This unnumbered study adds twelve proposed questions about two sounds in a gap. It tests 32,767 nonempty sets of the 15 observed timing patterns. In seven sets at least one sound always suffices alone. In two of those seven, which sound suffices depends on the timing. The twelve questions distinguish 22 answer patterns, compared with three for possible and certain full coverage alone. This is a guided finite test. It measures neither real-world frequency nor unaided understanding.

The [draft index](proposals/index.md) covered 87 proposals at this stage. The earlier handoff check reads its original six tables from that index so its 75-entry result remains reproducible. The new check covers all seven tables. No active headword, definition, code or numbered edition changed.

## 30 December 2026 · Edition 072 publication check

The [guide comparison](guide-072-results.json) matches the 48 early examples and 23 later record totals to 4,500 distinct headwords. The [script](check-guide-072.cjs) also checks the spelling, full definition and record number of each entry across 39 linked dictionary pages. The 072 ledger excludes 87 proposals, matching the seven timing studies. No proposed spelling occurs in the active register. The [interval result](proposals/interval-results.json) still listed 4,436 entries on 38 pages. Running `node verify.cjs` refreshed those two totals. The 1,296 interval comparisons and all other measurements were unchanged. This check adds no words or experimental trials.

## Checking the record guide

30 December 2026 · [Reproduce with Node](check-guide-071.cjs) · [Results](guide-071-results.json)

Run `node check-guide-071.cjs` from the repository root. All 48 examples in the [record guide](RECORDS.md) matched their source records and dictionary pages. Their cumulative total was 3,028. The next 22 registered records, 050 through 071, brought the total to 4,436, including 128 lexicalized compounds. Record 049 remains unregistered.

The [archived 071 summary](research/Undamakna-071-Results.json) reports 62 excluded drafts. That matches the first five timing studies. The [six-study comparison](guide-071-results.json) includes another 13 from the handoff study, giving 75 distinct proposals. None shares a spelling with the active register. The original experiment file is preserved. This is a publication check and adds no experimental trials.

## 30 December 2026 · When two sounds fill one gap

[Lesson and definitions](proposals/handoff.md) · [Test](handoff.cjs) · [Measurements](proposals/handoff-results.json) · [All drafts](proposals/index.md)

The new unnumbered study adds 12 proposed placement words and one proposed shared-duration predicate. The 75 draft terms then indexed remain outside the register. At the time of this unnumbered study, the numbered edition was 070 with 4,372 headwords; the 75 draft terms remain excluded in edition 071. Comparing with [048](https://github.com/apesoft-official/undamakna/tree/4a197f9803cebab0d8b4ea522bb7bf946d11ff25) again found all 3,028 earlier rows, the same results file and every nonempty line of the earlier grammar and research log apart from the edition headings. No registered spelling, sense or code changed.

The new test evaluated 63,726 valid assignments of four measured intervals. Describing each sound separately left 31 of 196 groups ambiguous, affecting 8,634 assignments. Comparing the sounds as separated, touching or overlapping resolved all 31 on this grid. Each of the three yes/no questions in isolation still left 31 ambiguous groups. In 3,960 assignments the two sounds filled the gap together while neither could do so alone.

The test checked 1,529,424 qualified claims, 127,452 disjunctions, seven examples and 19 invalid inputs. It compared endpoint and tick-by-tick measurements, swapped signal roles and changed the origin and scale of the clock. This guided study used known timings. It supplies no blind inference or pronunciation evidence.

## Modular relational checks (071)

[Record 071](research/Undamakna-071.md) · [Register check](register-071-results.json) · [Raw summary](research/Undamakna-071-Results.json). 120 batches, 720 symbol observations, 1,800 simulated captures; 840 complete tuple-set oracle comparisons agree. Both checks plus one data mismatch retained all 24 original one-substitution tuples, ten changed positions uniquely corrected, no false unique. Coherent replacement and cancelling pairs defeat the trust premise. Known-code, not blind.

## Erasure-aware inference (070)

[Record 070](research/Undamakna-070.md) · [Register check](register-070-results.json) · [Raw summary](research/Undamakna-070-Results.json). 100 batches, 600 messages, 1,500 simulated support captures. Mask-first and path-first inference agree on all 2,200 mask cases; valid substitutions undermine original-identity assertions even with physically compatible observations. All-mask abstention preserves uncertainty at considerable coverage cost. No blind semantic recovery or physical recording.

### Checking the 070 logs

30 December 2026 · [Script](check-erasure-070.cjs) · [Results](erasure-070-results.json)

Run `node check-erasure-070.cjs` from the root. The script pairs the five public wave logs with the five inference logs by batch and message. It selects feasible masks from 2,200 recorded rows, unions the possible sources for each position and withholds a decision wherever any selected mask could erase that position. It then compares nine counts for each of five methods in five conditions. All 225 values matched.

In the substitution condition, allowing up to one erasure and choosing the fewest erasures gave correct answers on 62 of 100 clean positions. On the 20 substituted positions it made 13 assertions, all wrong about the original source. Keeping every feasible mask up to the same limit left every position open to erasure. It withheld all 120 answers. A lack of errors here gives no evidence that the original sources were recovered.

This is a consistency check of a published simulation. It takes the logged feasible paths as input and uses the recorded labels for scoring. It adds no independent observations or vocabulary.

## 30 December 2026 · A signal between two flashes

The [three-event study](proposals/gap.md) adds 12 proposed placement labels and a separate coverage predicate. Of 46,656 ordered interval triples, 2,772 were in scope. For two placements, the same label applied whether or not the middle event filled the gap. The additional predicate distinguished those cases. The [test](gap.cjs) checked 66,528 qualified expressions against endpoint comparisons and earlier pairwise constraints. [Recorded results](proposals/gap-results.json) describe a finite guided simulation. There was no blind inference or acoustic test.

The grammar heading now matches edition 069. A comparison with [edition 048](https://github.com/apesoft-official/undamakna/tree/4a197f9803cebab0d8b4ea522bb7bf946d11ff25) found all 3,028 earlier dictionary rows unchanged, the same results file and every nonempty grammar and research line preserved apart from the edition headings. No active entry, spelling or code changed. At the time of the 069 review, all 62 timing proposals were excluded from the 4,308 registered headwords; all remain excluded in edition 070.

## Paired comparison for edition 069

**30 December 2026.** The [register check](register-069-results.json) confirms 4,308 distinct active headwords, including the 64 additions from [record 069](research/Undamakna-069.md). The 36 dictionary pages match the TSV. Records 001–048 still account for 3,028 entries. This review changes no spellings, codes or active senses.

The [cross-check](check-holdout-069.cjs) pairs the public observation and inference logs by regime, phase and batch number. It compares the recorded candidate sets with the published summaries for all ten groups across 120 batches, 720 messages and 1,800 simulated captures.

| Decision rule | Correct single answer | Incorrect single answer | Multiple candidates | True source retained |
| --- | ---: | ---: | ---: | ---: |
| At most two changes | 134 | 0 | 82 | 216 |
| Fewest changes | 147 | 1 | 68 | 213 |
| Each message alone | 134 | 0 | 82 | 216 |

These results cover the 216 held-out messages generated with zero, one or two changes. The [paired counts](holdout-069-results.json) show what changed for the same messages. Choosing the fewest changes left 178 candidate sets unchanged and narrowed 38. Fourteen became single answers, of which 13 were correct. Three narrowed sets excluded the true source. Two of these still contained multiple candidates.

The comparison checks the published logs and uses known simulated identities for scoring. It does not regenerate the signals, establish blind comprehension or cover the two out-of-model regimes in the table.

## 30 December 2026 · Register 068 and single-timing evidence

The [068 comparison](register-068-results.json) matches 4,244 headwords and record numbers, including 64 new entries from the numbered study. All 35 dictionary pages match the TSV. The 3,028 entries through 048 remain present. No active terms or codes changed in this review.

The [unnumbered extension](proposals/witness.md) adds 12 written proposals and reuses the equality predicate. The [guided run](proposals/witness-results.json) checked 106,483 membership answers, 16,382 compositions and nine invalid inputs. The test reproduced 3,600 sets where separate possibilities lack a common witness. The 13 membership answers encode the relation set directly, so perfect recovery under the supplied grammar is expected. This does not demonstrate independent comprehension.

## 30 December 2026 · Separate possibilities and joint evidence

The [order extension](proposals/order.md) proposes 12 written labels. No active spelling, sense or code changed. Records 001–048 still account for 3,028 entries. The full 067 register contains 4,180.

The [guided test](order.cjs) compared 98,292 new predicate evaluations and 98,292 earlier ones against endpoint witnesses. It checked 24,573 compositions across all 8,191 nonempty relation sets and rejected nine invalid inputs. The [results](proposals/order-results.json) distinguish 128 answer patterns. In 3,600 sets the two possibilities held separately with no single supporting timing. No acoustic, learner or blind inference result follows from this enumeration.

## 30 December 2026 · Register comparison

The [comparison](check-register-067.cjs) matched every spelling and record number across the 067 export and the cumulative register. [Results](register-067-results.json) show 4,112 glosses matched after lowercasing and removing non-alphanumeric characters. The other 68 passed exact wording checks for four entries in 001 and eight stems with eight selectors each in 003. The arithmetic example and selector scope appear in the [grammar](GRAMMAR.md#reading-the-register).

Four separate in-memory mutations were rejected, covering a reversed selector, a changed event gloss, an incorrect record and a duplicate spelling. This checks consistency between published sources. It does not measure independent comprehension or prove semantic equivalence. No changes to words, codes or experiment numbering.

## 30 December 2026 · Edition 067 asymmetric corruption profiles

[Exact ordered-budget designs](research/Undamakna-067.md): 81 profiles, three identity-specific policies, 126 schedules, 296,352 pair-profile-schedule judgments; 2,916 small-domain comparisons with zero disagreement, 1,748 simulated traces, 288/288 in-model unique correct and 8/96 unique correct when a width falls outside the model. No physical or independent semantic test. 64 definitions added, zero retired; 4,180 active, fixed milestone score 90%.

## 30 December 2026 · Edition 066 audit and uncertainty experiment

The TSV and 33 dictionary pages agree on 4,116 entries. The [interval result file](proposals/interval-results.json) now reports the current inventory instead of the earlier 3,028 entries. The earlier 1,296 pair classifications are unchanged. No active entries were added or retired in this review.

The [new experiment](proposals/timing.md) evaluates 12 proposed timing predicates over all 8,191 nonempty relation sets. The V8 run passed 98,292 atomic comparisons and 32,764 composition checks. Nine malformed inputs were rejected. All 12 truth functions differ. No proposed spelling matched an active spelling or two registered labels joined together. Normalized definitions had no exact collision. This is a finite symbolic test of a supplied grammar. It does not establish independent comprehension, semantic novelty or pronunciation.

## 29 December 2026 · Publication review and an unnumbered timing experiment

The [record guide](RECORDS.md) now covers all 48 records. We checked the 12 foundational meanings against record 001, reconstructed all 64 stem and selector combinations in 003, and matched the other 2,952 definition rows against their source registers. The 16 Markdown pages and TSV agree in order, spelling, definition and record number. The earlier correction **huf** for “below” remains in place. No active spellings, codes or meanings changed.

The [interval proposal](proposals/intervals.md) contains 13 draft words, with no assigned codes. In a new exhaustive simulation, 36 positive-length intervals on ticks 0 through 8 yielded 1,296 ordered pairs. Comparing only the signs of the start, end and duration differences gave 13 signatures. Despite the matching number of signatures and relations, **672 pairs shared a signature with a different relation**. A comparison across the two events’ opposite endpoints resolves the illustrated ambiguity.

All 1,296 classifications matched independently evaluated endpoint constraints. All 2,592 conjunction and negation checks passed. Four invalid intervals and five invalid expressions were refused. The proposed spellings have no exact collision with an active entry or a concatenation of two active entries. Normalized draft definitions are distinct from existing definitions by string comparison. Neither check demonstrates semantic novelty or pronunciation. The test was run as JavaScript in V8. [Reproduction script](verify.cjs) · [Measured results](proposals/interval-results.json)

## Research log

Release 048 reports 1,374 numerical corruption trials with exact recovery under the specified model. All 48 guided waveform conditions recovered the mapping in the stronger design. A separate ambiguous case led the new method to withhold judgment in 12 replays. Independent blind decipherment remains untested. These results come from the recorded experiments.

The next experiment will test which proposed source pairings can be ruled out using independent timing evidence. The 3,028 spellings were checked for duplicates during compilation. Distinct spellings alone do not establish distinct meanings.

## 29 December 2026 · Release 048

The previous register held 2,964 entries. This release added 64, including eight grammar tokens. No entries were retired.

The closed-form cut cost was checked against explicit enumeration of all admissible partitions and whole-block unions: 1,434 small cut-cost comparisons over up to six labels and 4,096 comparisons over twelve labels with at most one hidden merged pair; all agreed. 266 maximum-cut envelope comparisons passed. 896 restricted-pair cut-cost oracle comparisons passed. Full semantic partition-union inference matched direct per-partition, per-cut omission enumeration on 36 small seeded cases, including underdetermined and empty hypothesis sets.

For the 121-row design, all 792 placements of five corrupted labels (selected unused-mask replacements in all rows of each affected label) recovered the exact mapping. All 462 ways of altering five of the eleven labels witnessing one fixed key also recovered. All 120 additional seeded trials replacing rows with arbitrary valid payloads and mask triples passed. These are 1,374 numerical corruption sequences, not exhaustive assignments of all replacement contents. The recovery theorem covers all valid row replacements within the specified model.

Wave simulations used the inherited two sampled-data representations, alternating bipolar versus unipolar square, ±2 samples onset jitter, bounded baseline noise ±0.04, gain 0.26–0.70 and periods 20,32,64,97. For the former ambiguous ten-label sequence, 12 guided carrier/role replays reproduced the wrong fixed-label inference but refused the ambiguous partition-union inference; 1,188 lesson rows were read. For the new stronger plan, all 48 combinations of role order, medium and period recovered exact mapping despite five deliberately contaminated labels (one latent paired source plus three singleton source faults; the actual pairing was not transmitted). Receiver decoded the contract and labelled group headers: 48 contract-header readings, 576 group-header readings and 5,808 teaching row readings. The contract was supplied; it was not independently discovered or authenticated.

The 54 unseen payloads were each sent clean, with two flipped slots and with three flipped slots in each of 48 configurations. 2,592 clean and 2,592 two-flip reads recovered correctly; 2,592 three-flip cases refused. Total 5,184 successful holdout transmissions and 2,592 correct refusals. All trials are simulated, not physical lab or telescope measurements. [Recorded results for 048](results-048.txt)

## Numbered continuation 050–084

[Deletion-tolerant physical timing witnesses](research/Undamakna-050.md) — 7,500 exact oracle comparisons and 2,400 simulated wave cases, zero oracle failures and all truth supports contained; 2,192 grammar forms, 17,536 evaluations with zero mismatches. Guided acoustic and optical recovery of 3,092 known word labels per representation. No blind independent semantic recovery. Fixed checklist 90%. Record 049 is unregistered. Archive catch-up continues.

- [Undamakna 051 — insertion-tolerant pilots and multiple permitted source-pair merges](research/Undamakna-051.md) — exact research, reproducible source, results, limitations and dictionary additions.

- [Undamakna 052 — Three-label source hypotheses and joint wave-period support](research/Undamakna-052.md) — exact research, reproducible source, results, limitations and dictionary additions.

- [Undamakna 053 — Correlated receiver clocks and measured sparse-period ambiguity](research/Undamakna-053.md) — exact research, reproducible source, results, limitations and dictionary additions.

- [Undamakna 054 — Reference-grounded receiver calibration and uncertain clock partitions](research/Undamakna-054.md) — exact research, reproducible source, results, limitations and dictionary additions.

- [Undamakna 055 — Unlabelled reference alignment and disconnected clock calibration](research/Undamakna-055.md) — exact research, reproducible source, results and limitations.

- [Undamakna 056 — Reconstructing normalized reference shapes from repeated waves](research/Undamakna-056.md) — exact research, reproducible source, results and limitations.

- [Undamakna 057 — Count-varying rational templates and exact continuous shape inference](research/Undamakna-057.md) — exact research, reproducible source, results and limitations.

- [Undamakna 058 — Exact continuous edited-shape unions](research/Undamakna-058.md) — exact research, reproducible source, results and limitations.

- [Undamakna 059 — Three-dimensional shape recovery and active rounding experiments](research/Undamakna-059.md) — exact research, reproducible source, results and limitations.

- [Undamakna 060 — Exact open-face edited rounding and active discrimination](research/Undamakna-060.md) — exact research, reproducible source, results and limitations.

- [Undamakna 061 — Aggregate edit budgets and minimum active observation schedules](research/Undamakna-061.md) — exact research, reproducible source, results and limitations.

- [Undamakna 062 — Continuous calibration certificates and hidden pulse-count uncertainty](research/Undamakna-062.md) — exact research, reproducible source, results and limitations.

- [Undamakna 063 — Exact overlapping-pulse reconstruction and scope-aware decoding](research/Undamakna-063.md) — exact research, reproducible source, results and limitations.

- [Undamakna research sweep 064 — Variable-width pulse support and exact mixed-domain inference](research/Undamakna-064.md) — exact research, reproducible source, results and limitations.

- [Undamakna 065 — Exact paired mixed-width channel discrimination](research/Undamakna-065.md) — exact research, reproducible source, results and limitations.

- [Undamakna 066 — Exact double-budget separation by repeated captures](research/Undamakna-066.md) — exact research, reproducible source, results and limitations.

- [Undamakna 067 — Asymmetric corruption profiles and identity-conditioned sensing](research/Undamakna-067.md) — exact records, source, simulated failures and limitations.

- [Undamakna 068 — Unknown corruption policy and shared-world inference](research/Undamakna-068.md) — exact records, 64 definitions, reproducible source, raw simulations and model violations.

- [Undamakna 069 — Bounded piecewise policy inference and cautious decisions](research/Undamakna-069.md) — 64 definitions, exact dynamic program and oracle, fresh simulated pulse data, calibration/holdout results, failure cases and limitations.

- [Undamakna 070 — Erasure-aware inference](research/Undamakna-070.md) · [Recount of logged decisions](erasure-070-results.json)
- [Undamakna 071 — Modular relational checks](research/Undamakna-071.md) · [Register comparison](register-071-results.json)
- [Undamakna 072 — Prime checks and unknown error location](research/Undamakna-072.md) · [Register comparison](register-072-results.json) · [Guide comparison](guide-072-results.json)
- [Undamakna 073 — Mixed erasure and substitution](research/Undamakna-073.md) · [Register comparison](register-073-results.json) · [Guide comparison](guide-073-results.json)
- [Undamakna 078 — Redundant modular evaluations](research/Undamakna-078.md) · [Measurements](research/Undamakna-078-Results.json) · [Register comparison](register-078-results.json)
- [Undamakna 079 — Association ambiguity](research/Undamakna-079.md) · [Measurements](research/Undamakna-079-Results.json) · [Register comparison](register-079-results.json)
- [Undamakna 080 — Shared coordinate recovery](research/Undamakna-080.md) · [Measurements](research/Undamakna-080-Results.json) · [Register comparison](register-080-results.json)
- [Undamakna 081 — Correlated reference groups](research/Undamakna-081.md) · [Measurements](research/Undamakna-081-Results.json) · [Register comparison](register-081-results.json)
- [Undamakna 082 — Minimum-cost reference groups](research/Undamakna-082.md) · [Measurements](research/Undamakna-082-Results.json) · [Register comparison](register-082-results.json)
- [Undamakna 077 — Fresh modular probes](research/Undamakna-077.md) · [Measurements](research/Undamakna-077-Results.json) · [Register comparison](register-077-results.json)
- [Undamakna 076 — Distinct observations and quorum](research/Undamakna-076.md) · [Measurements](research/Undamakna-076-Results.json) · [Register comparison](register-076-results.json)
- [Undamakna 075 — Scoped contract and abstention](research/Undamakna-075.md) · [Measurements](research/Undamakna-075-Results.json) · [Register comparison](register-075-results.json)
- [Undamakna 074 — Reliability ranking](research/Undamakna-074.md) · [Measurements](research/Undamakna-074-Results.json) · [Register comparison](register-074-results.json)

- [Undamakna 083 — Explicit topology markers](research/Undamakna-083.md) · [Measurements](research/Undamakna-083-Results.json) · [Register comparison](register-083-results.json)

- [Undamakna 084 — Causal-domain probes](research/Undamakna-084.md) · [Measurements](research/Undamakna-084-Results.json) · [Register comparison](register-084-results.json)
