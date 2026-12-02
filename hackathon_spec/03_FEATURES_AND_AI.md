# 03_FEATURES_AND_AI.md — Approved Feature Registry (`F1`–`F37`, `N1`–`N16`) & AI Rules

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`

---

## 1. Core Features (`approved` — Primary Navigation)

| ID | Feature Name | Chain Link | Device | Notes / Settled Spec |
|---|---|---|---|---|
| `F2` | Injury-Specific First-Aid & 110 BPM CPR Metronome | Link 2 | Phone | Paired with `N11` CPR timestamps |
| `F4` | ESI 1–5 Triage & Manual Dispatcher Assignment | Link 1, 5 | Desktop / Phone | Replaced 1–10; no auto-dispatch |
| `F5` | Live Ambulance GPS Tracker (5–10s Ping) | Link 4 | Phone / Desktop | — |
| `F6` | Traffic Corridor Beacon & ETA Range | Link 4 | Phone / Desktop | — |
| `F7` | Telemetry Silence Alarm (`30 s` & `90 s`) | Link 4 | Phone / Desktop | Paired with `N14` SMS heartbeat |
| `F8` | Crew Manual Vitals Entry on Phone | Link 4 | Phone | No on-board device feed assumptions |
| `F9` | Clinical Handoff Confirmation & Signature | Link 5 | Phone | — |
| `F11` | Incoming Hospital Pre-Alert | Link 4 | Phone / Desktop | — |
| `F12` | Specialty Match Suggestion | Link 5 | Phone / Desktop | Suggestion only; no "second opinion" |
| `F14` | Bed, Kit & Physician Readiness Broadcast | Link 5 | Desktop / Phone | — |
| `F15` | Ambulance Entry & Handover QR Scan | Link 5 | Desktop / Phone | Replaces security gate barrier |
| `F16` | Live Trauma Bay Countdown & Readiness Board | Link 5 | Phone / Desktop | — |
| `F17` | Charge Nurse Room & Polytrauma Kit Prep | Link 5 | Phone | — |
| `F18` | Critical ESI-1/2 Doctor Takeover Alert | Link 5 | Phone | — |
| `F20` | 90-Second Automated Trauma Bay Hold | Link 5 | Phone | — |
| `F22` | Department Head Physician Paging & Procedure | Link 5 | Phone | — |
| `F23` | Cross-Department Capacity Handshake | Link 5 | Phone | — |
| `F27` | 500m AED Radar & Fetch | Link 3 | Phone | Promoted to Core Link 3 |
| `F28` | Tele-ECG Pre-Alert & Blood Availability | Link 4 | Phone | O-Negative reserve check |
| `F29` | Crew Voice Notes (`en`, `te`, `hi`) | Link 4 | Phone | `VoicePill` (`C2`) |
| `F30` | AI Gradient-Boosted ETA Prediction | Link 4 | Phone / Desktop | Confidence + fallback |
| `F31` | Crew-Confirmed Structured Summary | Link 4 | Phone | No AI clinical advice |
| `F33` | "What NOT to do" Contraindication Safeguards | Link 2 | Phone | — |
| `F34` | Offline Case Queue & SMS Fallback | Link 4 | Phone | — |
| `F36` | Hospital KPI Analytics | Link 6 | Desktop / Phone | Paired with `N9` Door-to-X |
| `F37` | Immutable Audit Trail & Anomaly Flags | Link 6 | Desktop | — |

---

## 2. New Features Added (`N1`–`N16` — `approved`)

| ID | Feature | Link | Device | Purpose |
|---|---|---|---|---|
| `N1` | Inter-hospital transfer | Link 5 | Desktop / Phone | Structured transfer SOP |
| `N2` | Diversion switch | Link 5 | Desktop | Reroute when hospital full |
| `N3` | Helpline intake (call centre) | Link 1 | Desktop | Primary case creation |
| `N4` | Crew phone case view | Link 4 | Phone | One-handed handheld view |
| `N5` | Handover summary (MIST-style) | Link 4, 5 | Phone | Replaces `F19` 3D dossier |
| `N6` | Equipment status line in handover | Link 4 | Phone | AIIMS p.166 recommendation |
| `N7` | Shared ambulance pool (108/102/private) | Link 1 | Desktop | Common regional pool |
| `N8` | Outcome feedback to crew & dispatcher | Link 6 | Phone / Desktop | Closes feedback loop |
| `N9` | Door-to-X dashboard (ECG/CT/PCI targets) | Link 6 | Desktop | AIIMS Study 1 targets |
| `N10` | Family status view | Link 4 | Phone | Reduces delay conflict |
| `N11` | Bystander CPR timestamps to crew | Link 2 | Phone | Sends CPR start time |
| `N12` | Private hospital alert & cashless flag | Link 5 | Desktop | Red-triaged cashless care |
| `N13` | Registry export (trauma/stroke/STEMI) | Link 6 | Desktop | Closes registry data gap |
| `N14` | SMS heartbeat during silence (`30s`/`90s`) | Link 4 | Phone | Rural/tunnel resilience |
| `N15` | Tele-ECG pre-alert | Link 4 | Phone | AIIMS recommendation |
| `N16` | Protocol library (pending clinical review) | Link 2, 5 | Phone | Standard triage & transfer |

---

## 3. Side Features & Cuts
- **Side Features (No Primary Navigation):** `F1` (SOS), `F10` (family upload), `F13` (ABDM/PMJAY, `(mock)`), `F24` (volunteer onboarding), `F25` (OTP `(mock)` only), `F26` (credentials, `(mock)`), `F32` (gateway), `F35` (SOS progress).
- **Cut / Not Built:** `F3` (3D pain mapping), `F19` (3D dossier replaced by `N5`), `F25` biometrics, `S13` security/gate beyond mock, `F38` (`not approved`), `F39` (`not approved`).

---

## 4. AI & Governance Rules (`APP_CONFIG.AI_ENABLED`)
- Every AI output MUST show a confidence score and fall back deterministically when `AI_ENABLED = false`.
- Every mock provider MUST be labeled `"(mock)"`.
- **No AI output may give clinical instructions** or claim improved outcomes.
- Triage classifier MUST be labeled **`"not validated"`**.
