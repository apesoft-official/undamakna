# Undamakna 074 — Calibrated ranking is conditional, not certainty

30 December 2026 · Apesoft Canada · computational research · successor to verified 073.

## Ledger

4,564 inherited active words + 64 new defined base words − zero retirements = 4,628 active (4,500 base, 128 lexicalized compounds). Checked normalized spelling and exact normalized glosses against every inherited word and 111 unregistered draft entries; no collisions. Additions distinguish class-conditioned evidence, ordinal score preference, mixed-radius boundary behavior and counterfactual ranking. Existing mathematical division, zero, fractions, remainders, undefined results, signed quantities and comparisons remain unchanged. Existing general error-erasure and minimum-mismatch concepts are not credited again as new general words. New definitions are operationally scoped, not a claim every concept is semantically unprecedented in natural language. Generated expressions excluded from lexical count.

## Formal model

Reuse the modulo-seven systematic six-coordinate code: four payload residues x plus sum(xj) and sum((j+1)xj), modulo seven. From 072 and 073, its minimum Hamming distance is three, any four exact retained coordinates determine the payload, and the strict distance bound 2t+e<3 guarantees unique hard recovery with t substitutions and e known erasures. Here e=1 and the candidate radius is one observed support miss, at the equality boundary. Each of the five retained positions has a known index and a supplied class tag: exactly one flagged, four unflagged. No tag is inferred blindly.

For each acquired support S_j and hypothesized complete codeword c, a miss is 1 if c_j is absent from S_j, else 0. The declared missing slot is null, no constraint. Retain all payloads with at most one miss, including check misses. Five family rules: full admits all; unweighted minimizes miss count; weighted minimizes per-class mismatch penalty; reversed swaps the two costs; robust is union of both weighted argmin sets. No arbitrary tie-breaking. Projections of all six positions derived from full candidate families separately. Empty families have no minimum or singleton. Costs are ordinal penalties, not calibrated probabilities. The flag is observed side information.

Proof: in this radius, zero-miss candidates outrank all one-miss candidates under either positive cost assignment. If strict is empty, all admissible candidates miss exactly one coordinate. With two opposite penalty orders, every candidate is a minimizer in at least one orientation (if both classes occur, each orientation selects its cheaper class; if only one occurs, all tie). Thus robust equals unweighted everywhere in this restricted domain, including empty family and equal costs. This is not equivalent to the full family if zero-miss and one-miss candidates coexist.

For exact hard observations with one declared erasure and one nonzero substitution, strict is impossible because distinct projected codewords are separated by at least two. For each putative bad position among five retained positions, the other four exact coordinates determine one unique payload. It must disagree at that putative fifth position; the five resulting payloads are distinct. Flagging the actual bad location with strictly cheaper penalty selects the original; flagging another position selects a wrong payload. Proof applies under known hard symbols, one true substitution and assigned mask; does not transfer directly to soft supports.

## Training, held-out design and hard counterexamples

Seed 74031. 40 labeled calibration batches, each one declared erasure and exactly one substitution, 30 substitutions at the flagged position and 10 at one of four others. Empirical original-support omissions: flagged 21/40, unflagged 10/160. These differ from actual substitution fractions because an altered source can still leave original residue in measured support. Cross-multiply the two fractions; assign penalty 1 to higher omission class, 2 to lower, both 1 if tied. Here flagged 1, others 2. Freeze this predeclared rule before evaluation. Not a probabilistic likelihood and not generalized across distributions.

Exact hard test from zero origin: all 6 erased positions, 5 possible retained flags each, every choice of actual changed position and six nonzero deltas, plus clean for each flag. 900 corrupted cases and 30 clean; full scan and incremental residue recursion agree on all 930 complete score/family comparisons, zero disagreements. The additive code makes all origin-translated cases equivalent in mismatch costs. 180 aligned cases: full and unweighted are all ambiguous, weighted uniquely correct every time. 720 reversed cases: full and unweighted all retain truth with ambiguity, weighted uniquely wrong every time. Robust equals unweighted in all 930 cases. All 30 clean uniquely correct under every method. No new full-origin sweep claimed; exact offset orbit and translation proof.

Concrete hard counterexample: erase coordinate zero, flag index one, actual substitution index two, observed (null,0,1,0,0,0). Origin is all-zero. Five candidate codewords include zero and (1,5,1,0,0,0). The latter matches every retained value except the flagged coordinate and is the unique cheapest (cost one); truth costs two. This disproves interpreting a score margin as certainty even with one missing and one corrupted symbol.

## Fresh waveform evidence

160 batches total: 40 training, 120 held-out, 24 each aligned, reversed, uniform independently selected substitution location, clean, and two-error stress (flag plus unflagged). One known erased slot per batch, 800 actual acquired symbol observations, 160 omitted absent slots. Source labels zero through six, original checks retained except when their positions are selected for substitution; no coherent-replacement claim. Reuse calibrated shape supports and six bounded pulse-edit policies. Acquired two or three simulated captures per symbol (2,000 captures total); exact threshold support extraction in every capture, all emitted valid source labels retained. These are simulated, known-window measurements, not physical wave experiments. A supplied reliability flag affects only inference, not rendering. Calibration and holdout use disjoint generated batches, one fixed seed, no independent human or model investigator.

Full scan independently verified against prefix residue recursion for all 160 waveform families (384,160 full candidate trials, zero discrepancies), plus 640 subset checks (zero failures), and robust/unweighted equality on all 160. Every one-error held-out regime retained all 24 originals under full radius; weighted and minimum-count selection can exclude them. Detailed held-out results by mode (true full-payload singleton, wrong full-payload singleton, truth retention):

- Aligned: full (0,0,24); unweighted (0,3,16); weighted (8,3,16). Weighted adds eight unique correct, no added wrong; the three wrong answers already arose from preferring zero mismatch over truth-compatible one mismatch.
- Reversed: full (0,0,24); unweighted (1,0,16); weighted (1,7,5). Eleven original payloads lost from unweighted by weighting, including seven newly wrong singletons.
- Uniform-position: full (0,0,24); unweighted (0,1,15); weighted (1,10,4). Nine additional false unique answers, all originally supported by unweighted; one newly correct.
- Clean: full (7,0,24); unweighted/weighted (13,0,24). Correct gains come from minimum-miss preference; all rankings agree in this control.
- Two-error stress: full (0,2,7); unweighted (0,7,2); weighted (0,13,2). Outside the assumed radius, even the full family can give false unique answers. Weighted adds six wrong singletons, all had truth already excluded by unweighted.

The aligned success example is batch 3, source (1,2,3,5), erased check index 5, flag and actual substitution index 3, supports [2,4,8,6,16,null] represented as bit masks. Full and unweighted have nine candidates; weighted has exactly the source, reversed has eight other candidates. In reversed batch 3, source (1,6,3,6), actual changed index 3, erased data index 2, flag index 4, supports [2,64,null,16,4,16]; full and unweighted have five candidates including truth, weighted has one false payload (1,6,1,4), with the reconstructed erased residue wrong. Score gap is 1. Robust restores the five candidates but not unique meaning. The aligned batch 2 contains a different failure: unweighted and weighted both select a wrong zero-miss payload even with correctly aligned flag, while full family still admits truth. No generalized rate or significance claim from 24 trials per regime.

## Grammar and compositional semantics

Eight scope predicates: relqem, relmin, reltor, relsek, relpem, relsol, relmur, relrel. Use inherited prefix conjunction varkor, disjunction varkal and negation krevneg under strong Kleene truth values. Example varkor relmin reltor means weighting narrows the unweighted family AND yields a singleton. True in both aligned batch 3 and reversed batch 3 above, despite the latter being wrong. This is an observable structural assertion, not a truth-of-origin assertion. Unknown context yields unknown under negation of reltor. Predicates use support sets, tags and candidate outcomes, not withheld labels.

Compose recursively by attaching one of eight atoms with either of two binary connectives. Depths 0–3 have 8,128,2,048,32,768 expressions, plus eight unary forms: 34,960 unique parser structures. 244,720 evaluations against seven distinct context vectors from 161 contexts; 26 distinct finite truth profiles, not 34,960 universal meanings. Eight malformed strings rejected; zero oracle and roundtrip errors. The truth oracle tests local three-valued possibilities, not a possible-world correlation oracle.

## Cross-medium regression and preservation

4,628 active headword codes unique and prefix-free; every inherited code unchanged. New header indices [76,64,64,80,78] and per-word index, each index encoded with an offset base-nine digit pair. Recovered 42,200 digits per simulated acoustic and optical path, zero digit errors; all 4,628 headwords and 64 statements (296 grammatical tokens) per path. No physical transmission, human pronunciation or blind semantic induction. Independent blind milestone remains open, no challenge materials contacted or published. Fixed checklist 9/10 (90%, +0 percentage points). This percentage is engineering progress only. Lirun and Mavi discovering Undamakna independently, uniting their worlds and tragically conflicting over protecting Earth remains fiction. Universal convergence and optimality remain research hypotheses, no proof.

## Reproduction and next

Run node Undamakna-074-Run.js in this directory with manifest dependencies. Seven wave and inference log pairs: first two 20-batch training parts, then five 24-batch held-out regimes. Each inference row preserves exact supports, all admitted score rows, all family projections, ground-truth comparison and context. Raw wave records preserve emissions, threshold supports and nuisance parameters. All seeds/rules fixed. Test next a set-valued reliability contract that abstains when score preferences disagree and distinguishes logically forced singleton projections from ranked suggestions. Compare optional rejection rules to the full family on distribution shifts, with held-out risk coverage counts and no universal claims.

## Usable lexicon: 64 base additions

- **relqem** — Distinct weighted-score levels predicate: at least two different calibrated mismatch scores occur in the nonempty punctured radius-one candidate family; unknown if no payload is admissible.
- **relmin** — Reliability-ranking contraction predicate: weighted minimizers form a strictly smaller set than unweighted minimizers within the nonempty radius-one family; unknown when that family is empty.
- **reltor** — Reliability-ranked singleton predicate: exactly one payload minimizes the calibrated mismatch penalty inside the nonempty radius-one family; unknown if no candidate exists.
- **relsek** — Opposite-ranking disagreement predicate: calibrated and swapped two-class penalties yield unequal minimum-cost payload sets inside a nonempty radius-one family.
- **relpem** — Order-robust expansion predicate: union of calibrated and swapped penalty minimizers is strictly larger than the calibrated minimizer set in a nonempty radius-one family.
- **relsol** — Ranked erased-symbol singleton predicate: the projection at the declared erased coordinate is singleton among calibrated weighted minimizers; unknown for an empty radius-one family.
- **relmur** — Order-robust erased-symbol singleton predicate: projection at the erased coordinate is singleton in the union of the two opposite-weight minimizer sets; unknown for an empty radius-one family.
- **relrel** — Minimum-miss contraction predicate: minimum unweighted mismatch count selects a strict subset of the nonempty punctured radius-one family.
- **arvrelqem** — Reliability-class position tag: externally supplied label designating one retained coordinate as flagged and all other retained coordinates as unflagged, not inferred from its symbol.
- **bervrelqem** — Flag-conditioned substitution exposure: number of actual substituted coordinates among all observed positions carrying the flag in labeled calibration data.
- **cirvrelqem** — Unflagged substitution exposure: count of actual retained substitutions outside the reliability-tagged coordinate in labeled calibration data.
- **dorvrelqem** — Flag-conditioned observed-support omission fraction: number of flagged measured supports excluding the generating pre-substitution residue divided by number of observed flagged positions.
- **ervrelqem** — Unflagged observed-support omission fraction: analogous omission fraction evaluated over retained positions outside the flag, not per batch.
- **forvrelqem** — Support-versus-substitution discrepancy: an actually substituted coordinate can still admit the original residue in a broad observed support set.
- **gervrelqem** — Class-exposure denominator correction: compare class-specific omission proportions using observed slot counts rather than raw misses, since the two classes have unequal sizes.
- **horvrelqem** — Cross-multiplied reliability comparison: compare omission fractions a/b and c/d by the sign of ad−bc for positive exposure denominators, without rounding.
- **irvrelqem** — Ordinal penalty calibration: assign mismatch cost one to the class with larger measured omission proportion and two to the other, both one if equal.
- **jorvrelqem** — Frozen class penalty mapping: retain the training-derived ordering and integer penalties unchanged on all later evaluation batches.
- **kervrelqem** — Flag penalty inversion: swap the two class costs without changing observed supports, erased coordinate or admissible mismatch radius.
- **lorvrelqem** — Declaration-versus-measurement reliability distinction: a predicted corruption-location class tag is side information distinct from the extracted compatible residue set.
- **mervrelqem** — Weighted support-miss objective: sum declared per-coordinate penalties only where a non-erased observed support omits a candidate codeword residue.
- **norvrelqem** — Minimum-score tie under unit penalties: two distinct admitted payloads have the same smallest observed mismatch count even if their missed coordinates belong to different reliability classes.
- **orvrelqem** — Admissibility-before-preference separation: reject any payload exceeding one observed miss before applying either reliability cost, even if its numerical weighted score ties an admitted payload.
- **porvrelqem** — Zero-miss rank dominance: within the declared radius, any zero-mismatch payload has smaller score than every one-mismatch payload under either positive cost assignment.
- **qervrelqem** — Flag-only mismatch alternative: complete feasible radius-one codeword whose sole observed support violation occurs at the flagged coordinate.
- **rorvrelqem** — Unflagged-only mismatch alternative: complete feasible radius-one codeword with its single observed support violation outside the flagged coordinate.
- **servrelqem** — Calibrated rank argmin: return all complete candidates attaining the lowest calibrated weighted score, not an arbitrary representative.
- **torvrelqem** — Inverted rank argmin: retain every candidate attaining the minimum after the two class penalties are exchanged.
- **urvrelqem** — Orientation-robust minimizer union: admit a candidate if it minimizes either calibrated or inverted weighted score, without assigning a probability to the orientation.
- **vorvrelqem** — Rank-robust union identity: in a radius-one family with positive two-class penalties, the two opposite-order minimizer sets have union equal to the minimum unweighted mismatch family.
- **wervrelqem** — Rank-orientation common minimizers: intersection of the two opposite-cost minimum families, potentially empty even while each orientation has candidates.
- **xorvrelqem** — Rank-discarded admissible complement: set difference of the entire punctured radius-one family and its chosen weighted minimizer family.
- **yervrelqem** — Minimum-family conditionality: a candidate being cheapest under a declared objective does not prove it was the original generating payload.
- **zorvrelqem** — Singleton preference loss: minimum-score rule produces one payload while excluding the original that remains in the admissible radius-one family.
- **avrelqem** — Rank-added correct singleton: weighted ranking chooses exactly the original from a non-singleton unweighted minimizer family.
- **bevrelqem** — Rank-added wrong singleton: weighted ranking selects exactly one incorrect payload from an unweighted family that includes the original.
- **cavrelqem** — Pre-ranking truth exclusion: unweighted minimizers already omit the generating payload before the added class preference, even though the full family retains it.
- **devrelqem** — Score-level gap: difference between the smallest and next strictly larger weighted scores represented inside the radius-one candidate family; undefined with fewer than two levels.
- **evrelqem** — Gap-without-probability warning: a positive discrete score-level gap supplies no numeric confidence in the actual generating payload without a validated probability model.
- **fevrelqem** — Opposite-rank projection divergence: a particular transmitted coordinate has unequal projected residue sets under the calibrated and inverted minimizer families.
- **gavrelqem** — Robust-projection recoverability: a coordinate's residue set is singleton across the union of both rank orientations, not merely in one selected orientation.
- **hevrelqem** — Orientation-conditional erased recovery: a missing coordinate has one residue under the calibrated minimizer family but multiple under the orientation-robust union.
- **ivrelqem** — Calibrated hard flagged-error orbit: all zero-origin exact retained vectors from one erasure and one nonzero substitution at the declared flagged coordinate.
- **jevrelqem** — Calibrated hard unflagged-error orbit: all zero-origin exact retained vectors from one erasure and one nonzero substitution at any retained unflagged coordinate.
- **kevrelqem** — Exact hard tag-position enumeration: for every erased-coordinate selection enumerate each retained coordinate in turn as the putative flagged location.
- **levrelqem** — Flag alignment condition: the actual sole retained substituted coordinate equals the declared flagged position.
- **mevrelqem** — Reversed tag condition: the actual sole retained substitution occurs at a coordinate different from the flagged position.
- **nevrelqem** — Uniform-position control: select the single retained substitution position uniformly among all non-erased positions independently of the prior declared flag.
- **ovrelqem** — Clean flagged control: supply a reliability tag even though no retained symbol was substituted, testing unnecessary reliance on its presence.
- **pevrelqem** — Two-error flagged stress regime: substitute both the flagged coordinate and a second retained unflagged coordinate despite the one-miss admissibility radius.
- **qevrelqem** — Boundary-location preference theorem: in the distance-three prime code with one known erasure and one hard substitution, selecting the true bad coordinate as the unique cheapest miss uniquely recovers the original.
- **revrelqem** — Boundary wrong-location construction: declare another retained coordinate cheapest, causing a uniquely preferred nonoriginal hard-code completion at the one-erasure one-error boundary.
- **sevrelqem** — Four-coordinate rank counterexample: two putative hard repairs match three identical retained coordinates and the different retained coordinates respectively, each generating a distinct full payload.
- **tevrelqem** — Rank test origin equivariance: adding an exact projected codeword to every hard observation preserves all mismatch-position costs and shifts all minimizing original candidates by its payload.
- **uvrelqem** — Cost-order transfer assumption: the relative rates of original-support omission observed between calibration classes remain informative on unseen transmissions.
- **vevrelqem** — Reliability-order distribution reversal: held-out corruption is concentrated outside the flagged class favored in the calibration regime.
- **wevrelqem** — Paired preference comparison: compare full, equally scored, calibrated, swapped and order-robust candidate families using the identical measured supports for each batch.
- **xevrelqem** — Candidate-rank retention diagnostic: for each preference rule separately test whether its chosen payload family still contains the withheld generating payload.
- **yevrelqem** — Selected-versus-admitted candidate multiplicity: count preference-minimizing tuples separately from all admissible tuples, preserving both denominators.
- **zevrelqem** — Erased-symbol rank harm: preference-induced singleton completion of the declared missing residue is wrong relative to the generating codeword.
- **avunrelqem** — Ranked changed-symbol recovery: a genuinely substituted retained position uniquely projects to its pre-substitution residue after ranking.
- **bevunrelqem** — Ranked changed-symbol harm: a genuinely substituted retained position uniquely projects to a value different from its pre-substitution residue.
- **cevunrelqem** — Two-order family audit: independently enumerate complete codewords and prefix residues, verifying score rows and the five candidate families under both cost orientations.
- **devunrelqem** — Flagged-slot capture conservation: reliability tags influence only preference after support extraction; neither rank orientation acquires new waveform samples or counts the absent slot as a capture.
