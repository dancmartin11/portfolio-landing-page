---
title: AssetIQ vehicle inspection
shortTitle: AssetIQ
order: 4
status: In development
domain: vision
group: flagship
summary: Turns a walk-around video into one report entry per distinct finding. The tracking benchmark is complete; vehicle damage evaluation is next.
tags: { computer-vision: 1, object-tracking: 1, evaluation: 1, python: 0.5, documents: 0.5, automation: 0.5 }
question: Which tracker keeps one identity per object when the camera itself is moving?
constraint: One report entry per distinct finding, so duplicate identities directly inflate an inspection report
decision: Start the vehicle phase from DeepSORT, with ByteTrack as the fast fallback
result: On six held-out MOT17 scenes, DeepSORT won all four moving-camera scenes. Vehicle damage evaluation is the next milestone.
metric: { value: '309 → 59', label: 'identities for 110 people on a moving-camera scene: overlap matching against DeepSORT (MOT17, not vehicles)' }
role: Sole author. Benchmark design, tracker integration, evaluation and documentation.
team: Individual project, Image Processing and Computer Vision, Humber Polytechnic
dates: 2026, ongoing
stack: [YOLO, SORT, DeepSORT, ByteTrack, OpenCV, MOT17]
repo: https://github.com/dancmartin11/assetiq-vehicle-inspection
claims:
  - text: DeepSORT won all four moving-camera held-out scenes; MOT17-13 identities 309 (IoU) vs 59 (DeepSORT) for 110 people
    evidence: assetiq-vehicle-inspection README.md Status section and docs/evaluation.md, release 0.2.0
    state: verified
---
