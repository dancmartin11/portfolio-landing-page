---
title: Wind and battery risk planning
shortTitle: Battery sizing
order: 2
status: Completed academic project
domain: Energy
question: How small can the battery in a Toronto wind microgrid be and still meet a 35% unmet-demand target?
constraint: At most 35% of demand unmet, tested on weather the sizing never saw
decision: Size from historical weeks plus WGAN-GP scenarios, then check the choice on 2023-2024 and 2025
result: Synthetic weeks cut the selected battery from 90 to 75 kWh. Both sizes met the target on 2025 weather and both missed it on 2023-2024.
role: Sole author. Weather pipeline, simulation, WGAN-GP, sizing and evaluation.
team: Individual project, Emerging Technologies in AI, Humber Polytechnic
dates: '2026'
stack: [PyTorch, WGAN-GP, NumPy, pandas, ERA5 via Open-Meteo]
repo: https://github.com/dancmartin11/wind-battery-risk-planning
featured: true
claims:
  - text: Selected capacity fell from 90 kWh to 75 kWh with WGAN-GP weeks; both met the 35% target in 2025 and missed it in 2023-2024
    evidence: wind-battery-risk-planning README.md, battery sizing results table
    state: verified
---
