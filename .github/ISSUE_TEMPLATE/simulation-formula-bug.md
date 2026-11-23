---
name: Simulation / Physics Formula Bug Report
about: Report a numerical discrepancy, incorrect equation, or physical calculation bug in PhysiX simulation
title: '[SIM-BUG]: '
labels: ['bug', 'simulation-core', 'physics-validation']
assignees: ''
---

## 🔬 Experiment Context
- **Target Experiment:** [ ] Simple Pendulum (Con Lắc Đơn) / [ ] Ohm's Law (Định Luật Ôm) / [ ] Open Laboratory
- **Experiment Mode:** [ ] Guided Lab (Step: ____) / [ ] Open Lab
- **Curriculum Baseline:** Kết nối tri thức - Vật lí 11 (GDPT 2018)

---

## 📐 Theoretical Formula & Reference
- **Expected Physical Law / Equation:**
  - *Example for Pendulum:* $T = 2\pi\sqrt{\frac{l}{g}}$ (small-angle approximation $\alpha_0 \le 10^\circ$), $E = mgh + \frac{1}{2}mv^2$
  - *Example for Ohm's Law:* $I = \frac{U}{R}$, $R_{\text{total}} = R_1 + R_2$ (series) or $\frac{1}{R_{\text{total}}} = \frac{1}{R_1} + \frac{1}{R_2}$ (parallel)
- **Textbook Chapter / Section Citation:** [e.g., Kết nối tri thức Vật lí 11, Bài 3 / Bài 18]

---

## 🔢 Input Parameters & Observed Deviation
| Parameter | Input Value | Unit | Expected Output | Simulated Output | Deviation / Error (%) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Length $l$ / Resistance $R$ | | | | | |
| Mass $m$ / Voltage $U$ | | | | | |
| Initial Angle $\theta_0$ / Current $I$ | | | | | |
| Gravity $g = 9.80665 \text{ m/s}^2$ | | | | | |

- **Estimated Relative Error:** `|Simulated - Expected| / Expected * 100% = ____%`
- **Tolerated Threshold (Course Standard):** $\le 1.0\%$ for valid small-angle or ideal linear regimes.

---

## 🔄 Steps to Reproduce
1. Navigate to '...'
2. Set parameter A to '...'
3. Release / Start simulation with '...'
4. Inspect live telemetry, data table, or measurement graph.

---

## ⚠️ Actual vs. Expected Simulation Behavior
- **Expected Behavior:** [Describe the correct physical behavior based on textbook/physics principles]
- **Actual Behavior:** [Describe what the solver produced, including numerical blow-up, unphysical energy increase, or non-linear drift]

---

## 💻 Environment & Solver Details
- **Browser & Version:** [e.g., Chrome 130, Edge 130, Firefox 132]
- **OS:** [e.g., Windows 11, macOS Sequoia, Ubuntu 24.04]
- **Solver Pipeline:** Pure TS Authoritative Solver (`src/simulation-core/solvers/`) at fixed $\Delta t = 1 \text{ ms}$ (1000 Hz)
- **Console / Telemetry Output:**
  ```text
  [Paste any numerical logs or console errors here]
  ```
