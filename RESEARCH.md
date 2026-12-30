# Undamakna research · 048

[Dictionary](README.md) · [Grammar](GRAMMAR.md)

## Research log

Release 048 reports 1,374 numerical corruption trials with exact recovery under the specified model. All 48 guided waveform conditions recovered the mapping in the stronger design. A separate ambiguous case led the new method to withhold judgment in 12 replays. Independent blind decipherment remains untested. These results come from the recorded experiments.

The next experiment will test which proposed source pairings can be ruled out using independent timing evidence. The 3,028 spellings were checked for duplicates during compilation. Distinct spellings alone do not establish distinct meanings.

## 29 December 2026 · Release 048

The previous register held 2,964 entries. This release added 64, including eight grammar tokens. No entries were retired.

The closed-form cut cost was checked against explicit enumeration of all admissible partitions and whole-block unions: 1,434 small cut-cost comparisons over up to six labels and 4,096 comparisons over twelve labels with at most one hidden merged pair; all agreed. 266 maximum-cut envelope comparisons passed. 896 restricted-pair cut-cost oracle comparisons passed. Full semantic partition-union inference matched direct per-partition, per-cut omission enumeration on 36 small seeded cases, including underdetermined and empty hypothesis sets.

For the 121-row design, all 792 placements of five corrupted labels (selected unused-mask replacements in all rows of each affected label) recovered the exact mapping. All 462 ways of altering five of the eleven labels witnessing one fixed key also recovered. All 120 additional seeded trials replacing rows with arbitrary valid payloads and mask triples passed. These are 1,374 numerical corruption sequences, not exhaustive assignments of all replacement contents. The recovery theorem covers all valid row replacements within the specified model.

Wave simulations used the inherited two sampled-data representations, alternating bipolar versus unipolar square, ±2 samples onset jitter, bounded baseline noise ±0.04, gain 0.26–0.70 and periods 20,32,64,97. For the former ambiguous ten-label sequence, 12 guided carrier/role replays reproduced the wrong fixed-label inference but refused the ambiguous partition-union inference; 1,188 lesson rows were read. For the new stronger plan, all 48 combinations of role order, medium and period recovered exact mapping despite five deliberately contaminated labels (one latent paired source plus three singleton source faults; the actual pairing was not transmitted). Receiver decoded the contract and labelled group headers: 48 contract-header readings, 576 group-header readings and 5,808 teaching row readings. The contract was supplied; it was not independently discovered or authenticated.

The 54 unseen payloads were each sent clean, with two flipped slots and with three flipped slots in each of 48 configurations. 2,592 clean and 2,592 two-flip reads recovered correctly; 2,592 three-flip cases refused. Total 5,184 successful holdout transmissions and 2,592 correct refusals. All trials are simulated, not physical lab or telescope measurements. See raw results for failure witnesses and reproducibility.
