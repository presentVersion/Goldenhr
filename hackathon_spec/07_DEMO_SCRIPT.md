# 07_DEMO_SCRIPT.md — Six-Role Live Hackathon Demo Script

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`, `06_FLOWS.md`, `08_SEED_DATA.json`

---

## 1. Six-Role Demo Sequence (4 Minutes Total)
1. **Role 1 — Bystander (`S1` → `S2` → `S3` → `S4`):**
   - Start at `S1`, tap blinking `SOSButton` to enter `S2`.
   - Select **Thoracic / Chest Pain** on `AnatomicalBodyScan` (`PAT-01`, `GH-2026-8812`).
   - Tap `VoicePill` (`C2`) to dictate `"Severe chest pain near Jubilee Hills"`.
   - Slide `SlideCommit` (`C3`) to dispatch `AMB-04`, transition to `S3` (110 BPM CPR `Counter` `C5` + `"What NOT to do"` safety card), then view `S4` live ETA `Counter` + `SignaturePad` (`C9`).
2. **Role 2 — Dispatcher (`S10`):**
   - Switch via Demo HUD to `S10` (3-zone Dr+ Control Centre).
   - Inspect `PAT-01` 3D Trauma Twin, `15 min Easy Traffic` pill, select `Cardiohelp Ground ICU`, and slide `SlideCommit` (`C3`).
3. **Role 3 — Ambulance Crew (`S8` → `S9`):**
   - Inspect live vitals (`135/88 mmHg`, `SpO2 91%`), open `Folder` (`C6`) 12-lead ECG, and complete handoff via `SlideCommit` (`C3`) + `SignaturePad` (`C9`).
4. **Role 4 — Hospital Triage, Desk & Gate (`S11` → `S12` → `S13`):**
   - On `S11`, confirm AI specialist match (`Dr. Sharma — Cardiology`).
   - On `S12`, verify PMJAY eligibility (`mock`) and broadcast `StatusMark` (`C8`) readiness.
   - On `S13`, tear `TearTicket` (`C1`) Fast-Track Pass to lower the emergency gate barrier.
5. **Role 5 — Doctor & Charge Nurse (`S14` → `S16` → `S18`):**
   - On `S14`, open `Folder` (`C6`) directly (zero break-glass friction) and lock `BAY-01` via `SlideCommit` (`C3`).
   - On `S18`, confirm AI-prepped polytrauma & STEMI medication kits (`mivo-jelly-medications.jpg`).
6. **Role 6 — Volunteer & Admin Audit (`S21` → `S24` → `S25`):**
   - View 500m AED radar (`S21`), KPI `Counter` tiles (`S24`), and immutable break-glass audit trail (`S25`).

---

## 2. Demo MVP Interaction & Motion Focus
- **Interactions (`05_COMPONENTS.md`):** `I1` (Peek Sheet over map), `I2` (Pinned Case Strip on crew/doctor screens), and `I3` (`SlideCommit` `C3` swipe-to-confirm with single-pointer fallback).
- **Micro-Interactions (`04_MOTION.md`):** `M1` (Case-framed glow sweep), `M2` (Crew notification slide), `M3` (Counter deck arrival), and `M4` (Accept by swipe).
