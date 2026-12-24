# Memory and functional access

**English** · [Français](README.fr.md) · [Nederlands](README.nl.md) · [Tiếng Việt](README.vi.md)

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Did the sorter remember a decision or work it out again?

Two machines read the same pair of marks on a parcel. One stores the destination lane. The other keeps both marks and computes the lane on request. Erase some stored decisions, then compare their answers after a delay.

[Run this lab](https://kimphuctran.github.io/ai-access-lab/) · [Download the standalone lab](https://github.com/kimphuctran/ai-access-lab/raw/refs/heads/master/index.html) · [Inspect the calculation](model.js) · [Check the examples](model.test.js)

## Related manuscript

*Unconscious Processing and Conscious Access in Artificial Intelligence: Memory, reasoning and social interaction*  
Kim Phuc Tran · **Under review**

[![Correct lane choices after a delay in the interactive lab](preview.webp)](https://kimphuctran.github.io/ai-access-lab/)

### Research origins

Work on sequence models dates back to **2019**, when Kim Phuc Tran and colleagues studied [anomaly detection in supply chains](https://www.sciencedirect.com/science/article/pii/S240589631931554X). The present study asks which observations can distinguish retrieval from recomputation when two systems give the same answer.

## A first experiment

Start with Matched reports. Increase extra lane erasure to 50% and compare the two curves. In Crossover, find the earliest whole tick at which the stored lane has the advantage.

Choose **Pin comparison** before changing a setting. Compare the saved and current values above the graph. Use **View numerical results** for the underlying points, **Export CSV** for the current series and **Save JSON** for the detailed comparison.

| Scenario | Retrieval | Recomputation | Accuracy gap | Interpretation |
|---|---:|---:|---:|---|
| Erase decisions | 38.08% | 51.15% | -13.08 pp | Recomputation is more accurate at this delay. |
| Matched reports | 51.15% | 51.15% | 0.00 pp | Both machines match at every delay. |
| Crossover | 50.10% | 32.71% | +17.40 pp | Retrieval is more accurate at this delay. |

Recomputation leads by 13.08 percentage points. The lane survives in 17.43% of trials and both marks survive in 34.87%. With a lost record the machine can still guess correctly.

## Research question and assumptions

A correct report need not reveal when its content became available. This example tests whether a selective intervention can distinguish retrieval from recomputation under explicit memory assumptions.

```text
Stored survival = (1 − e)(1 − s)ᵗ    ·    Both marks survive = (1 − r)²ᵗ    ·    Accuracy = 25% + 75% × survival
```

| Input | Range | Initial value |
|---|---:|---:|
| Recall delay | 0–15 ticks | 5 ticks |
| Lane loss per tick | 0–30 % | 19 % |
| Loss per mark per tick | 0–25 % | 10 % |
| Extra lane erasure | 0–100 % | 50 % |

The marks are independent, equally likely digits from 0 to 3. Their sum modulo four gives the lane. Each tick independently loses the stored lane with probability s or each mark with probability r. An extra erasure with probability e targets only the stored lane, once, before recall. Even at zero delay this erasure applies.

An intact record gives the correct lane. A missing mark leaves all four lanes equally likely, so both machines guess uniformly after losing essential information. These are exact probabilities in an invented task. The result depends on selective erasure and provides no test of subjective consciousness.

The numbers describe synthetic scenarios. This interactive example illustrates a research question. It provides no empirical estimates or evidence of real-world effectiveness.

## Run and verify

Save `index.html` and open it in a browser. All computations and exports run locally. No installation, account, internet connection or data upload is required after download.

With Node.js 18 or later, run the model checks and a sweep over the three presets and 81 combinations of control settings.

```bash
node model.test.js
node scenarios.test.js
```

The standalone page embeds the same calculation as `model.js`. After editing the model, use `node sync.js` to refresh the embedded copy. The README table and screenshot reflect the original settings.

[Explore the research software collection](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Browse all 17 interactive research labs](https://kimphuctran.github.io/public-investment-lab/experiments/)
