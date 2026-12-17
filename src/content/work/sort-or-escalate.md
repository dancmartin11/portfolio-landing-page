---
title: Sort or Escalate
shortTitle: Sort or Escalate
order: 3
status: Completed academic team project
domain: Computer vision
question: Can a laptop CPU catch at least 70% of textiles in a nine-material waste stream within a fixed latency and storage budget?
constraint: Textile recall of 70% or more, model under 50 MB, median latency under 25 ms and P95 under 50 ms on one CPU thread
decision: Recommend a supervised classroom trial of a calibrated ResNet-18, with an operator making the final call
result: The model met all four limits in three seeds. On the single test campaign it averaged 76.67% textile recall and 83.05% macro F1.
role: Team leader. Shared preparation, training foundations, trust and calibration, integration, frozen evaluation and reporting.
team: Team of five, Advanced Deep Learning, Humber Polytechnic
dates: '2026'
stack: [PyTorch, torchvision, ResNet-18, temperature scaling, pytest]
repo: https://github.com/Nouroz-BI/AIGC-5500-Final-Project
featured: true
claims:
  - text: Met all four budget limits in three seeds; test averages 76.67% textile recall and 83.05% macro F1
    evidence: AIGC-5500-Final-Project README.md, decision and test sections
    state: verified
  - text: Daniel was team leader with the listed responsibilities
    evidence: AIGC-5500-Final-Project README.md, Team contributions table
    state: verified
---
