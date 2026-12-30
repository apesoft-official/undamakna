# What did you see at each tone?

[Draft definitions](probes.tsv) · [Examples](../GRAMMAR.md#two-tone-onsets-draft) · [Guided test](../probes.cjs) · [Results](probes-results.json)

**30 December 2026 · 16 unnumbered written proposals.** No pronunciation or transmission codes are assigned. These forms are excluded from the active dictionary.

Imagine watching a flash and a pulse as two tones sound. At each tone onset, record which of the two signals is present. A flash ends exactly as the second tone starts and a pulse begins. If you saw only the flash at the first tone, write **zomfespul**. If you had seen both at the first tone, write **zomdarpul**.

Use one clock. A signal is present at its start and absent at its end. Each signal occupies one continuous interval of positive duration. Both observations must be known and the first tone onset must precede the second. Missing evidence cannot supply an empty reading.

## Look up the word

Read across from the first observation to the second. The pieces following **zom** are spelling aids within this table. Only the complete words are proposed.

| First / second | Neither | Flash alone | Pulse alone | Both |
| --- | --- | --- | --- | --- |
| Neither | zomnulnul | zomnulfes | zomnulpul | zomnuldar |
| Flash alone | zomfesnul | zomfesfes | zomfespul | zomfesdar |
| Pulse alone | zompulnul | zompulfes | zompulpul | zompuldar |
| Both | zomdarnul | zomdarfes | zomdarpul | zomdardar |

## What the observations leave open

Take readings at ticks 0 and 4. A flash on [1, 2) and a pulse on [3, 4) both escape observation. A flash and a pulse both on [5, 6) also escape observation. Both cases read **zomnulnul**, although only the first has activity between readings. Use the [shared time study](shares.md) for a different question about durations.

Now take three readings. Seeing a flash alone, neither signal, then a flash alone would require a flash to disappear and return. The two adjacent reports **zomfesnul** and **zomnulfes** are individually possible. No single uninterrupted flash can satisfy that sequence. Repeated flashes would require a different model.

## Reproduce the result

Run `node probes.cjs` at the root. For each of the 21 positive intervals on integer ticks 0–6, pair it with each of the 21 possible pulse intervals. Use each of the 21 ordered pairs of increasing sample ticks and each of the 35 increasing triples. An independent array of occupied ticks checks the endpoint comparisons. The checker tests the definitions and normalized spelling collisions against the active register and prior draft index. These checks establish internal consistency. They cannot establish how an unfamiliar reader interprets a new word.
