# 03_FEATURES_AND_AI_CHANGES.md — Proposed Change List (Pending Approval)

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`, `03_FEATURES_AND_AI.md`  
> **Status:** PROPOSED CHANGE LIST ONLY — Do NOT modify `03_FEATURES_AND_AI.md` until explicitly approved.

---

## 1. Scope & Device Posture Changes
- **Core Product Focus:** Coordination between ambulance crews and receiving hospital facilities (pre-alerts, bay readiness, inter-hospital handoffs, structured summaries).
- **Primary Case Entry:** Cases are created by the helpline or call centre (`N3`), NOT by patient SOS (`F1`) or crew. Patient case creation, file uploads (`F10`), ambulance booking, and SOS (`F1`) move to **side features**.
- **Device Constraints (Mobile-First One-Handed Portrait, `>= 48px` Touch Targets):**
  - **Phone Only:** Ambulance crew (`S8`, `S9`), doctors (`S14`, `S15`, `S16`), nurses (`S17`, `S18`), and volunteers (`S20`–`S22`). Assume no tablets or on-board ambulance hardware.
  - **Desktop Only:** Call centre (`S10`) and hospital counter (`S12`).

---

## 2. Core Features Retained (`03_FEATURES_AND_AI.md` + New `N`-Items)
- **Retained Core IDs:** `F11`, `F14`, `F16`, `F17`, `F18`, `F20`, `F23`, `F34`, `F36`, `F37`.
- **New Core Items Proposed:**
  - `N1`: Inter-hospital transfer (`S10`, `S11`, `S14`)
  - `N2`: Hospital diversion switch (`S10`, `S12`, `S19`)
  - `N3`: Helpline intake at call centre (`S10`)
  - `N4`: Crew phone case view — one-handed portrait (`S8`)
  - `N5`: Structured MIST-style handover summary (`S8`, `S9`, `S14`)
  - `N6`: Equipment status line in handover (`S8`, `S9`)
  - `N9`: Door-to-X KPI dashboard — ECG < 10m, CT < 25m, PCI < 90m (`S24`)

---

## 3. Feature Modifications & Demotions
- **Demoted to Side Features (No Primary Navigation):** `F1` (SOS), `F3` (3D pain mapping), `F10` (family upload), `F13` (ABDM/PMJAY, `(mock)`), `F19` (3D dossier), `F24` (volunteer onboarding), `F26` (credentials, `(mock)`), `F27` (volunteer side), `F32` (gateway), `F35` (SOS progress).
- **Modified Features:**
  - `F4`: Replace `1–10` severity with `ESI 1–5`; dispatcher assigns manually (remove auto-dispatch).
  - `F7`: Replace `40 s` silence alarm with `30 s` and `90 s` thresholds + SMS heartbeat (`N14`).
  - `F8`: Crew enters vitals manually on phone (remove live on-board device feed assumptions).
  - `F12`: Rename to `"Specialty match suggestion"`; remove `"second opinion"`.
  - `F15`: Gate barrier (`S13`) becomes ambulance entry and handover QR scan.
  - `F19`: Replace 3D dossier with one-screen handoff summary (`N5`).
  - `F25`: Keep 6-digit OTP `(mock)` (`C7`); drop TouchID/FaceID biometrics.
  - `F28`: Tele-ECG pre-alert paired with O-Negative blood availability.
  - `F29`: Speech input (`VoicePill` `C2`) scoped to crew notes on phone (`en`, `te`, `hi`).
  - `F31`: Structured summary confirmed by crew; no AI clinical advice.
- **Excluded / Do Not Build:** `F38`, `F39` (not approved).

---

## 4. AI & Governance Rules
- Every AI output MUST display a confidence score and have a deterministic rule-based fallback.
- Every mocked integration MUST be labeled `"(mock)"`.
- No AI output may give clinical instructions or claim improved patient outcomes.
- Triage classifier MUST be marked `"not validated"`.
