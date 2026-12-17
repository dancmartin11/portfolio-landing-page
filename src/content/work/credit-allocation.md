---
title: Risk-adjusted credit allocation
shortTitle: Credit allocation
order: 1
status: Completed academic project
domain: Credit and finance
question: Which mortgages should a lender fund with USD 200 million a month and a 4.5% cap on projected delinquency?
constraint: USD 200M monthly budget and a 4.5% projected 60+ day delinquency cap, checked every month
decision: Fund whole loans chosen by a mixed-integer optimizer instead of a greedy rule, and start with a monthly shadow pilot
result: USD 10.99M expected contribution, USD 2.90M more than a risk-capped greedy rule, inside the cap in all 12 replayed months.
role: Sole author. Data pipeline, models, calibration, optimizer, replay and write-up.
team: Individual project, AI for Business Decision Making, Humber Polytechnic
dates: '2026'
stack: [PySpark, scikit-learn, SciPy MILP, pandas, Jupyter]
repo: https://github.com/dancmartin11/credit-allocation-risk-optimizer
hasPage: true
featured: true
claims:
  - text: USD 10.99M expected contribution at the 4.5% cap and USD 200M monthly budget
    evidence: credit-allocation-risk-optimizer README.md, results table, commit 8517bb3
    state: verified
  - text: USD 2.90M more than risk-capped greedy under the same assumptions
    evidence: credit-allocation-risk-optimizer README.md, commit 8517bb3
    state: verified
  - text: Cap sweep from 2.5% to 6.5%
    evidence: credit-allocation-risk-optimizer docs/methodology.md, cap sweep table, commit 8517bb3
    state: verified
---
