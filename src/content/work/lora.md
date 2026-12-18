---
title: Fine-tuning with LoRA
shortTitle: LoRA fine-tuning
order: 10
status: Completed lab
domain: language
group: research
summary: Full fine-tuning against LoRA ranks 1, 4 and 16 on a small language model for emotion classification, over three seeds.
tags: { llm: 1, fine-tuning: 1, nlp: 1, pytorch: 1, evaluation: 0.5, classification: 0.5, transformers: 1 }
result: Full fine-tuning reached about 79% accuracy and LoRA rank 16 about 77%, training under 1% of the parameters.
metric: { value: '<1%', label: 'of parameters trained by LoRA rank 16, at about 77% against 79% accuracy' }
role: Sole author
team: Advanced Deep Learning lab, Humber Polytechnic
dates: '2026'
stack: [PyTorch, Transformers, PEFT, SmolLM2-135M]
repo: https://github.com/dancmartin11/aigc-5500-lab-06-fine-tune-with-lora
claims:
  - text: About 79% full fine-tuning vs about 77% LoRA rank 16, under 1% of parameters, three seeds
    evidence: docs/content-verification.md, LoRA row (public course repository README)
    state: verified
---
