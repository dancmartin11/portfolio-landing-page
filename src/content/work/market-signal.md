---
title: MarketSignal AI
shortTitle: MarketSignal AI
order: 2
status: In development
domain: language
group: flagship
summary: Financial sentiment classifiers for investor posts and news headlines, the first stage of a study on whether community sentiment carries market information that news does not.
tags: { nlp: 1, transformers: 1, sentiment: 1, fine-tuning: 1, classification: 1, evaluation: 1, finance: 1, pytorch: 1, dashboards: 0.5, python: 0.5 }
question: Can one model read investor sentiment well enough, in both Stocktwits posts and news headlines, to be worth turning into a market signal?
constraint: Held-out test sets in both domains, a TF-IDF baseline to beat, bootstrap confidence intervals, and no market data until the classifier holds up
decision: Carry fine-tuned FinBERT into the signal phase. It reads both kinds of text best, although on investor posts its lead over the baseline is inside the confidence interval.
result: Fine-tuned FinBERT reached 0.883 macro F1 on 5,200 held-out news headlines and 0.782 on 997 held-out investor posts, against 0.630 and 0.762 for the baseline.
metric: { value: '0.883', label: 'macro F1 on 5,200 held-out news headlines with fine-tuned FinBERT, against 0.630 for a TF-IDF baseline' }
role: Sole author
team: Natural Language Processing course project, Humber Polytechnic
dates: '2026'
stack: [PyTorch, Hugging Face Transformers, FinBERT, DistilBERT, BiLSTM, scikit-learn, Streamlit]
repo: https://github.com/dancmartin11/market-signal-ai
claims:
  - text: Macro F1 of six models on 997 Stocktwits and 5,200 news test items; fine-tuned FinBERT 0.782 and 0.883; baseline 0.762 and 0.630
    evidence: market-signal-ai README.md Status table and docs/evaluation.md, commit 6dad600
    state: verified
---
