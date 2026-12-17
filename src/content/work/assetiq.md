---
title: AssetIQ vehicle inspection
shortTitle: AssetIQ
order: 4
status: In development
domain: Computer vision
question: Which tracker keeps one identity per object when the camera itself is moving?
constraint: One report entry per distinct finding, so duplicate identities directly inflate an inspection report
decision: Start the vehicle phase from DeepSORT, with ByteTrack as the fast fallback
result: On six held-out MOT17 scenes, DeepSORT won all four moving-camera scenes. Vehicle damage evaluation is the next milestone.
role: Sole author. Benchmark design, tracker integration, evaluation and documentation.
team: Individual project, Image Processing and Computer Vision, Humber Polytechnic
dates: 2026, ongoing
stack: [YOLO, SORT, DeepSORT, ByteTrack, OpenCV, MOT17]
repo: https://github.com/dancmartin11/assetiq-vehicle-inspection
featured: true
claims:
  - text: DeepSORT won all four moving-camera held-out scenes; results are on MOT17 pedestrians, not vehicles
    evidence: assetiq-vehicle-inspection README.md Status section and docs/evaluation.md, release 0.2.0
    state: verified
---
