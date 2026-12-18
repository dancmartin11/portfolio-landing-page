---
title: Risk-adjusted credit allocation
shortTitle: Credit allocation
order: 1
status: Completed academic project
domain: finance
group: flagship
summary: Chooses which mortgages to fund under a monthly budget and a delinquency cap, using calibrated default risk and mixed-integer optimization.
tags: { credit-risk: 1, optimization: 1, finance: 1, pyspark: 1, scikit-learn: 0.5, calibration: 1, classification: 0.5, python: 0.5, sql: 0.5, evaluation: 0.5 }
question: Which mortgages should a lender fund with USD 200 million a month and a 4.5% cap on projected delinquency?
constraint: USD 200M monthly budget and a 4.5% projected 60+ day delinquency cap, checked every month
decision: Fund whole loans chosen by a mixed-integer optimizer instead of a greedy rule, and start with a monthly shadow pilot
result: USD 10.99M expected contribution, USD 2.90M more than a risk-capped greedy rule, inside the cap in all 12 replayed months.
metric: { value: '+USD 2.90M', label: 'expected contribution over a risk-capped greedy rule, inside a 4.5% delinquency cap' }
role: Sole author. Data pipeline, models, calibration, optimizer, replay and write-up.
team: Individual project, AI for Business Decision Making, Humber Polytechnic
dates: '2026'
stack: [PySpark, scikit-learn, SciPy MILP, pandas, Jupyter]
repo: https://github.com/dancmartin11/credit-allocation-risk-optimizer
hasPage: true
claims:
  - text: USD 10.99M expected contribution, USD 2.90M over risk-capped greedy, 0 months above the 4.5% cap
    evidence: credit-allocation-risk-optimizer README.md, commit 8517bb3
    state: verified
  - text: Cap sweep 2.5% to 6.5%, solver gap, calibration and sensitivity figures
    evidence: credit-allocation-risk-optimizer docs/methodology.md and docs/decisions.md, commit 8517bb3
    state: verified
---
