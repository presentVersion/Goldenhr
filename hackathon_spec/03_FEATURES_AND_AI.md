# 03_FEATURES_AND_AI.md — Feature Registry & AI Provider Contracts

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`

---

## 1. Feature Registry (`F1`–`F37` Approved, `F38`–`F39` Not Approved)

| ID | Feature Name | Status | Primary Screens |
|---|---|---|---|
| `F1` | One-Tap SOS & Auto-Location Lock | `approved` | `S1`, `S2` |
| `F2` | Injury-Specific First-Aid Slideshow & 110 BPM CPR Metronome | `approved` | `S3` |
| `F3` | Interactive 3D Anatomical Pain & Trauma Mapping | `approved` | `S2` |
| `F4` | Triage Severity Rating (1–10) & Auto-Dispatch | `approved` | `S2`, `S10` |
| `F5` | Live Ambulance GPS Tracker (5–10s Ping) | `approved` | `S4`, `S10` |
| `F6` | Traffic Corridor Beacon & ETA Range | `approved` | `S4` |
| `F7` | Telemetry Silence Alarm (40s Dead-Reckoning Alert) | `approved` | `S4` |
| `F8` | Paramedic En-Route Live Telemetry & Vitals | `approved` | `S8`, `S9` |
| `F9` | Cryptographic Clinical Handoff Signature | `approved` | `S8`, `S9` |
| `F10` | Witness & Family Recurring Symptom / Document Upload | `approved` | `S5` |
| `F11` | Incoming Hospital Pre-Alert & ESI Triage Review | `approved` | `S10`, `S11` |
| `F12` | AI Specialist Doctor Matching & Second Opinion | `approved` | `S11` |
| `F13` | Registration Desk ABDM & PMJAY Eligibility Verification | `approved` | `S12` |
| `F14` | Bed, Kit & Physician Readiness Broadcast | `approved` | `S12` |
| `F15` | Fast-Track Gate Barrier & Capsule QR Pass | `approved` | `S13` |
| `F16` | Live Trauma Bay Countdown & Readiness Board | `approved` | `S12`, `S17` |
| `F17` | Charge Nurse Room & Polytrauma Kit Verification | `approved` | `S17`, `S18` |
| `F18` | Critical ESI-1/2 Full-Screen Doctor Takeover Alert | `approved` | `S14`, `S15` |
| `F19` | Direct 3D Patient Dossier & Full-Screen Reports | `approved` | `S14`, `S16` |
| `F20` | 90-Second Automated Trauma Bay Hold | `approved` | `S14`, `S15` |
| `F21` | Break-Glass Zero-Friction Audit Logging | `approved` | `S14`, `S25` |
| `F22` | Department Head Physician Paging & Procedure Check | `approved` | `S18`, `S19` |
| `F23` | Cross-Department Capacity Handshake | `approved` | `S19` |
| `F24` | Good Samaritan BLS Volunteer Onboarding & Duty Toggle | `approved` | `S20`, `S21` |
| `F25` | Multi-Role Staff Portal & 6-Digit OTP / Biometric Auth | `approved` | `S6` |
| `F26` | Clinical License & Volunteer Credential Verification | `approved` | `S7`, `S20` |
| `F27` | 500m AED Radar & Voice Landmark Tagging | `approved` | `S21`, `S22` |
| `F28` | 12-Lead STEMI ECG & O-Negative Crossmatch View | `approved` | `S8`, `S16` |
| `F29` | Multilingual Voice Triage (`en`, `te`, `hi`) | `approved` | `S2`, `S11` |
| `F30` | AI Gradient-Boosted ETA Prediction | `approved` | `S4`, `S10` |
| `F31` | In-Transit AI Clinical Copilot | `approved` | `S8` |
| `F32` | Ethereal Gateway & Dual Portal Entry | `approved` | `S1` |
| `F33` | "What NOT to do" Contraindication Safeguards | `approved` | `S3` |
| `F34` | Offline Case Queue & SMS Fallback | `approved` | `S5`, `S2` |
| `F35` | Step-by-Step SOS Readiness Progress | `approved` | `S2` |
| `F36` | Hospital Admin Customization & KPI Analytics | `approved` | `S23`, `S24` |
| `F37` | Immutable Clinical Audit Trail & Anomaly Flags | `approved` | `S23`, `S24`, `S25` |
| `F38` | Automated Drone Defibrillator Air-Drop Telemetry | **`not approved`** | *Do not build* |
| `F39` | Insurance Auto-Claim Settlement Ledger | **`not approved`** | *Do not build* |

---

## 2. AI Flag (`APP_CONFIG.AI_ENABLED`) & Provider Interfaces
- **`APP_CONFIG.AI_ENABLED` (`boolean`):** Toggled via Demo Switcher HUD.
  - When `true`: `AiProvider` returns confidence-scored suggestions (`ESI`, `ETA`, `DoctorMatch`) tagged with `HolographicAiOrb` and `Sparkles` badge.
  - When `false`: All AI calls fall back deterministically to rule-based thresholds (e.g., `severity >= 8 -> ESI 1`, `distance / 35kmh -> ETA`) with no UI errors.
- **Mock Provider Contracts (all labeled `(mock)`):** `AbhaProvider`, `PmjayEligibilityProvider`, `SmsGatewayProvider`, `NotificationProvider`, `AiProvider`, `SpeechProvider`, `TranslationProvider`.
