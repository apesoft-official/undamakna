# Undamakna grammar · 048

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
