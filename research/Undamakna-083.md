# Undamakna 083 — Explicit topology markers under independent and correlated faults

30 December 2026 · Apesoft Canada · guided mathematical and simulated communication research · successor to verified 082.

## Ledger and continuity

5,140 inherited active words + 64 new defined base words − 0 retired = 5,204 active (5,076 base, 128 lexicalized compounds). The 208 timing proposals at the research baseline are excluded; 12 further concurrent drafts bring the current excluded total to 220. exact normalized spelling/gloss collision tests against the prior register and all drafts passed. The final collision audit also checked those 12 drafts. Semantic review distinguishes specialized concepts from aliases but is not an exhaustive synonym proof. No generated phrase is counted as a word. Division, zero, rational fractions, remainders, undefined cases, signed arithmetic and comparisons remain unchanged. No new speech or script rules.

Recovered the prior 082 snapshot from the verified public commit and the private checkpoint; all 77 manifest paths and 25 dependencies matched recorded SHA-256, and the native run reproduced the prior experiment, grammar, dictionary and raw logs exactly. The private 081 archive remains unchanged. The fixed checklist remains 9/10, 90%; no new milestone credit or observed regression in the rerun. Independent blind meaning recovery remains untested.

## Mathematics and grounding

The four scalar references for known nonzero slope a and offset b in F7 are b, a+b, b², (b−1)². Enumerate the six unordered correlated pairs among four indexed positions lexicographically, each leaving two singleton reference groups. Rank k=0..5 identifies the selected pair; rank 6 is excluded. Transmit a three-symbol topology marker (k, k+1, k+2) mod 7 in three distinct acquisition slots. Each pair of marker words differs in all three coordinates. This gives distance 3; if two possible codes were each within e discrepancies after s erasures, their remaining distance would be at most 2e, impossible when 2e+s<3. The decoder tested here uses a *fixed* marker radius 1, not an adaptive erasure radius. It uniquely corrects one substitution with no erasures and tolerates one erasure with no substitutions; two erasures are ambiguous at the fixed radius, though adaptive radius zero could recover from one clean singleton. Soft multi-residue supports do not satisfy the hard-symbol distance guarantee.

Teaching construction: show four ordered pulse positions, illuminate exactly two, then send their rank as a counted residue plus two unit shifts. Pair (0,1) has marker (0,1,2); pair (2,3) has marker (5,6,0), not a raw repetition. Slot offset subtraction (modulo seven) produces a shared label. Contrast (4,4,5) with the clean (3,4,5): dephasing yields (4,3,3), so rank three survives radius one while reading the first symbol as the label incorrectly selects four. These are designed demonstrations assuming recognizable ordering, framing, residue distinctions, modulo arithmetic and the six-law candidate space. A guided selector given six explicit competing rule implementations, including raw repetition, exact match, first-symbol selection, always and never, selected only the shifted radius-one rule from two examples and scored 510/510 distinct held-out observation vectors. This is hypothesis selection, not independent meaning recovery.

For each candidate (offset b, layout k), count reference groups containing any acquired unsupported reading and topology marker slots containing unsupported predictions. Admit an edge only if both counts ≤1; project the relation onto candidate offsets and map the compatible payloads. No marker evidence admits all six layouts. This separates learning the *declared* topology from proving that it represents causal physical independence. The five nonquadratic-pair layouts retain minimum grouped distance two; the quadratic pair layout alone reaches three. Thus a truthful marker does not fix weak reference geometry. Costs: four scalar references plus three marker slots (seven scalar metadata acquisitions instead of four), excluding fourteen companion captures. The overhead may outweigh the robustness improvement; not universally optimal.

## Exhaustive tests and counterexamples

Enumerated 3,072 labeled hard marker cases (512 possible observation vectors per each of six generating labels, including absent slots). Zero marker errors: 6/6 unique; exactly one substituted marker and no erasure: 108/108 correct unique; one erasure and no substitution: 18/18 correct unique. Two substitutions and no erasure: 90/648 wrong unique, 558 empty; one substitution and one erasure: 36/216 correct unique, 180 ambiguous; two erasures and no substitution: 18/18 ambiguous. These counts include the unused label in corrupt observations.

40,824 ordered hard joint rows, 4,536 base cases (six slopes, seven offsets, six rival offsets, six layouts, three chosen groups) crossed with nine marker/reference regimes. Every mode except twoReference substitutes one reference group; clean means clean marker, not clean reference. Joint outcome on the strong layout: clean marker 756/756 correct; one substituted marker 756/756 correct; two substituted markers 534 correct, 54 wrong, 126 empty, 42 ambiguous; no marker 360 correct and 396 ambiguous (all truth retained). Two reference group substitutions yielded 756 wrong unique. In the weak layouts clean geometry markers yielded 3,288 correct unique and 492 ambiguous of 3,780 one-group substitutions, with zero wrong or empty. Full ordered hard census can be regenerated from the native runner and its SHA-256 digest; the numbered result includes exact grouped counts and illustrative raw hard rows. The private archive additionally includes the full hard census. Marker vectors and simulated captures are retained as raw public logs.

## Executed simulated wave tests

40 distinct nonconstant cubic payloads crossed with eleven scenarios (440 paired rows); seed 83083. Known carrier framing, seven residue bins, six samples/bin, positive gain .55–.95, bounded independent noise ±.08, threshold .3. No physical captures and no claim about natural physical independence. 9,040 newly simulated scalar captures, including 120 soft multi-residue captures; zero detector errors. Companion pair recovered the slope in every row. 1,733,088 joint candidate-profile comparisons against a separately implemented group/marker set oracle, zero discrepancies (includes exhaustive and wave rows).

Strong-layout joint payload outcomes correct / wrong / ambiguous / empty:
- Clean marker with one reference-group fault: 40 / 0 / 0 / 0.
- One marker substitution: 40 / 0 / 0 / 0.
- Two marker substitutions: 26 / 8 / 6 / 0.
- All three markers coherently replaced: 27 / 10 / 3 / 0.
- One marker erasure: 40 / 0 / 0 / 0.
- One marker substitution plus one erasure: 32 / 0 / 8 / 0.
- All markers absent: 19 / 0 / 21 / 0.
- Soft paired marker supports: 27 / 0 / 13 / 0.
- Two substituted reference groups: 0 / 40 / 0 / 0.
- Weak linear-pair layout, correct marker: 27 / 0 / 13 / 0.
- Weak linear-pair layout, one substituted marker: 27 / 0 / 13 / 0.

Marker correctness is not payload authenticity. True marker layout is only a metadata claim; a coherent common-mode fault may be undetectable. A decoder cannot treat label redundancy as physically independent simply because the labels are transmitted in separate slots.

## Grammar and worked examples

Eight atoms threkav, threkem, threkir, threkol, threkun, threkash, threkesh, threkish operate on a joint offset-layout witness, not an offset and layout independently. Existing prefix binary varkor (and), varkal (or), unary krevneg (not), outer zulkav (some), zulvar (all). Empty candidate family or all evidence absent yields unknown. Within observed context, no acquired markers implies zero marker misses (not a physical observation of correctness).

Worked diagnostic: slope 1. Four reference supports are singleton residues (2,3,4,1); three marker supports are (0,1,2). Compare candidate pairs (offset 0, rank 0) and (offset 2, rank 3). The former has exact marker compatibility but not exact reference compatibility; the latter vice versa. **Zulkav threkav** and **zulkav threkem** are each true, while **zulkav varkor threkav threkem** is false because neither joint candidate satisfies both. This example is a constructed diagnostic candidate family, not a successful data recovery.

Eight atoms × two binary operators × eight right operands gives branching factor 16 at each level, 8, 128, 2,048 syntactic expressions at depths 0–2. Add 8 unary and 16 complementary controls, and two scopes: 4,416 syntactically distinct structures, 25 contexts, 110,400 direct versus bitset evaluations, zero discrepancies, zero round-trip failures, eight malformed statements rejected. 100 finite-suite distinct truth profiles; not 4,416 independently meaningful phrases.

## Cross-medium code and reproducibility

The new code branch [76,64,64,80,80,80,80,80,80,80,80,80,i], i=0..63, maps each position into a digit pair 9..17. All 5,140 old codes verified unchanged and the 5,204 codewords remain prefix-free. Known-code simulated acoustic sine/cosine and optical intensity classifiers each recovered all 55,746 digits, 5,204 headwords and 64 grammar scenes, zero errors. Distinct from the 9,040 modular captures; neither is a microphone/camera experiment. No independent investigator or sealed challenge materials exposed.

Reproduce from repo root with node research/Undamakna-083-Run.js; the preceding ordered dictionary and draft TSVs are necessary dependencies. Regenerate deterministic logs in a disposable copy with --generate; add --private-hard for the full hard enumeration. The native run checks exact output logs, including digests, against the saved artifacts. Engineering 90%, +0 points. Next experiment: design a marker code with a separately validated causal-domain probe; test whether physically separated markers actually reduce correlated faults, and compare fixed vs adaptive radius under erasures. Continue to distinguish physical independence, known-code recovery and blind semantic inference.

Fictional lore is unchanged: unrelated Lirun and Mavi discover Undamakna independently, achieve planetary unity, then ironically conflict about protecting Earth. Convergence and optimality are hypotheses or fictional premises only.

## New defined words

- **threkav** — Every acquired reference group fits the nominated joint offset-layout candidate without a group miss.
- **threkem** — Every acquired topology marker symbol fits the nominated layout code without a marker miss.
- **threkir** — Exactly one acquired reference group is incompatible with the nominated joint offset-layout candidate.
- **threkol** — Exactly one acquired topology marker symbol is incompatible with the nominated layout code.
- **threkun** — The nominated joint offset-layout candidate satisfies both the one-group and one-marker miss budgets.
- **threkash** — The joint candidate identifies the unique quadratic-pair partition in the four-reference design.
- **threkesh** — The first of the three topology marker slots is declared absent in the current evidence.
- **threkish** — All three topology-marker slots are declared absent in the current evidence.
- **althren** — Topology label: the zero-based lexicographic rank of the unordered pair of correlated positions among four scalar references.
- **belthren** — Pair incidence vector: four Boolean coordinates with ones precisely at the positions forming the correlated pair.
- **celthren** — Topology label inversion: recover the selected unordered pair by unranking its lexicographic pair rank.
- **delthren** — Topology alphabet exclusion: residue six is not an allowed topology label in the six-layout scheme.
- **elthren** — Shift-coded marker triple: the ordered field symbols k, k+1, k+2 reduced modulo seven for layout rank k.
- **felthren** — Marker slot phase: deterministic additive index 0, 1 or 2 assigned to each marker coordinate.
- **gelthren** — Dephased marker reading: the acquired marker residue minus its slot phase modulo seven.
- **helthren** — Marker support dephasing: inverse translation of each member of an acquired residue set by its marker slot phase.
- **ilthren** — Constant dephased marker word: a three-symbol dephased sequence with all residues equal to one valid topology label.
- **jelthren** — Topology code distance: smallest coordinate disagreement between any two distinct valid shifted marker triples.
- **kelthren** — Marker residual vector: coordinate-wise modular difference of observed singleton marker symbols and a nominated marker code.
- **melthren** — Marker agreement multiplicity: count acquired dephased supports containing a nominated topology rank.
- **nelthren** — Invalid marker consensus: all acquired dephased singleton residues agree on the excluded rank six.
- **pelthren** — Marker-only candidate set: topology labels whose shifted code has at most one acquired unsupported coordinate.
- **qelthren** — Marker candidate projection: discard the offset component from each admitted joint offset-layout pair and deduplicate the remaining ranks.
- **relthren** — Marker-only versus joint topology discrepancy: topology ranks admitted by marker evidence but absent from the joint evidence relation.
- **althrek** — Reference-only existential topology inference: admit an offset if some pair placement has at most one reference group miss without considering marker evidence.
- **belthrek** — First-symbol topology inference: accept a label only if its first marker prediction is supported, ignoring the other two marker slots.
- **celthrek** — Independent marker and reference budgets: separate upper bounds on marker-coordinate misses and reference-group misses instead of a shared pooled bound.
- **delthrek** — Marker-payload bipartite relation: edge from layout rank to source offset precisely when both independent error budgets hold for that pair.
- **elthrek** — Joint edge cardinality: number of admitted ordered offset-layout pairs before either projection.
- **felthrek** — Offset-conditioned marker disagreement count: count marker-incompatible layouts that nevertheless admit the nominated offset under reference evidence.
- **gelthrek** — Marker-conditioned reference disagreement count: count offsets rejected by the reference-group budget for a marker-admitted layout.
- **helthrek** — Topology-certified offset uniqueness: projected offset set is singleton and marker-only candidate set is also singleton.
- **ilthrek** — Topology-ambiguous offset uniqueness: projected offset set is singleton but the marker-only candidate set contains multiple labels.
- **jelthrek** — Offset-ambiguous topology uniqueness: marker-only candidate set is singleton but the joint offset projection contains multiple offsets.
- **kelthrek** — Joint relation emptiness despite marker acceptance: at least one layout fits marker evidence but no offset fits references with any such layout.
- **melthrek** — Topology false singleton with correct payload: marker-only unique label differs from the generating layout while joint projected offset equals the generating offset uniquely.
- **nelthrek** — Topology truth retention with offset loss: generating layout survives the marker-only decoder but generating offset is absent from the joint projection.
- **pelthrek** — Offset truth retention with layout loss: generating offset survives joint projection through a nongenerating layout despite exclusion of the true layout.
- **qelthrek** — Joint witness retention: generating offset and generating layout occur together as one admitted edge.
- **relthrek** — Split retention paradox: generating offset and layout both occur in separate projections but their joint edge is absent.
- **althror** — All-marker absence neutrality: fixed-radius marker decoder accepts every layout when no marker symbols are acquired.
- **belthror** — Marker erasure count: number of explicitly unavailable marker coordinates, independent of their residue values.
- **celthror** — Marker substitution count: number of acquired singleton marker symbols differing from the generating shifted-topology code.
- **delthror** — Marker distance budget inequality: twice marker substitutions plus marker erasures is strictly less than the marker-code distance.
- **elthror** — Adaptive marker error radius: greatest integral nonnegative radius satisfying the distance budget inequality for a specified marker erasure count, if one exists.
- **felthror** — Fixed marker radius over-erasure ambiguity: multiple labels survive because the radius remains one despite two or more marker erasures.
- **gelthror** — Marker-only double-fault wrong singleton: two replaced marker coordinates force exactly one incorrect topology label within fixed radius one.
- **helthror** — Marker-only double-fault rejection: two changed marker coordinates yield no allowed label within fixed radius one.
- **ilthror** — Coherent marker takeover: all three marker coordinates replaced by the valid code of a different topology label.
- **jelthror** — Marker collision through soft union: each acquired marker support includes the corresponding code symbols of two distinct layouts.
- **kelthror** — Marker-domain independence assumption: a single physical disturbance is assumed to change at most one marker coordinate.
- **melthror** — Marker common-mode domain: one physical disturbance can simultaneously alter multiple nominally redundant marker coordinates.
- **nelthror** — Shared reference-marker disturbance: a fault event can change both a reference group and topology marker coordinates.
- **pelthror** — Marker perturbation stratum: classify an acquired hard marker observation by its generating code, number of substitutions and erasures.
- **qelthror** — Marker slot acquisition overhead: number of additional scalar captures needed to transmit a topology marker beyond reference and payload readings.
- **relthror** — Topology metadata tradeoff: compare marker overhead against reduction in false or ambiguous payload decisions under explicitly fixed fault assumptions.
- **althrut** — Layout distance spectrum: minimum grouped reference Hamming distance evaluated separately for each of the six possible pair placements.
- **belthrut** — Topology revelation without correction: identify the actual group placement but leave noninjective reference-group collisions unresolved.
- **celthrut** — Weak-layout structural ambiguity: two different offsets are both consistent with one-group fault evidence even when the correct topology is known.
- **delthrut** — Marker-dependent uniqueness restoration: replacing absent markers with truthful markers makes an otherwise ambiguous offset projection uniquely correct.
- **elthrut** — Marker-induced false uniqueness: adding corrupted topology evidence shrinks a previously truth-retaining candidate set to an incorrect singleton.
- **felthrut** — Marker-independent false uniqueness: a wrong singleton remains after removing topology markers entirely from the decoder.
- **gelthrut** — Layout-conditioned error-budget violation: generating offset misses more groups than the radius of the generating topology.
- **helthrut** — Topology-acquisition identifiability gap: distinction between decoding a declared group arrangement and verifying its causal physical independence.
