---
title: Sort or Escalate
shortTitle: Sort or Escalate
order: 3
status: Completed academic team project
domain: vision
group: flagship
summary: A waste classifier that must run on one laptop CPU thread, with calibrated confidence so uncertain items go to a person.
tags: { computer-vision: 1, cnn: 1, transfer-learning: 1, calibration: 1, pytorch: 1, evaluation: 1, classification: 1, edge-inference: 1, python: 0.5 }
question: Can a laptop CPU catch at least 70% of textiles in a nine-material waste stream within a fixed latency and storage budget?
constraint: Textile recall of 70% or more, model under 50 MB, median latency under 25 ms and P95 under 50 ms on one CPU thread
decision: Recommend a supervised classroom trial of a calibrated ResNet-18, with an operator making the final call
result: The model met all four limits in three seeds. On the single test campaign it averaged 76.67% textile recall and 83.05% macro F1.
metric: { value: '76.67%', label: 'textile recall on a laptop CPU, with all four latency and size limits met in three seeds' }
role: Team leader. Shared preparation, training foundations, trust and calibration, integration, frozen evaluation and reporting.
team: Team of five, Advanced Deep Learning, Humber Polytechnic
dates: '2026'
stack: [PyTorch, torchvision, ResNet-18, temperature scaling, pytest]
repo: https://github.com/Nouroz-BI/AIGC-5500-Final-Project
claims:
  - text: Met all four budget limits in three seeds; test averages 76.67% textile recall and 83.05% macro F1; Daniel as team leader
    evidence: AIGC-5500-Final-Project README.md, decision, test and Team contributions sections
    state: verified
---
