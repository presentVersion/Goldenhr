# 03_CHAIN_OF_SURVIVAL_CHANGES.md — Chain-of-Survival Proposed Change List (Pending Approval)

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`, `03_FEATURES_AND_AI.md`  
> **Status:** PROPOSED CHANGE LIST ONLY — Do NOT modify `03_FEATURES_AND_AI.md` until explicitly approved.

---

## 1. Spine & Demo Roles
- **Six Chain-of-Survival Links (Progress Strip across Core Screens):**
  1. **Link 1:** Recognition & Activation
  2. **Link 2:** Early CPR
  3. **Link 3:** Early Defibrillation
  4. **Link 4:** Advanced Care & Transport
  5. **Link 5:** Hospital & Post-Arrest Care
  6. **Link 6:** Recovery & Learning
- **Six Demo Logins:** Bystander (`Phone`), Ambulance Crew (`Phone`), Call-Centre Dispatcher (`Desktop`), Receiving Doctor (`Phone`), Charge Nurse (`Phone`), Hospital Counter (`Desktop`). No security or gate login (`S13` mock only).

---

## 2. Core Feature Mapping by Chain Link & Device

| Link | Feature IDs | Screens | Primary Device |
|---|---|---|---|
| **1. Recognition & Activation** | `N3` (helpline intake), `F4` (ESI 1–5 dispatch) | `S10` | Caller `Phone` / Call-Centre `Desktop` |
| **2. Early CPR** | `F2` (110 BPM metronome), `F33` (safeguards), `N11` (CPR start timestamps to crew) | `S3` | Bystander `Phone` |
| **3. Early Defibrillation** | `F27` (500m AED radar — promoted to core) | `S21`, `S3` | Bystander / Volunteer `Phone` |
| **4. Advanced Care & Transport** | `F5`, `F6`, `F7` (30s/90s), `F8`, `F11`, `F28`, `F30`, `F34`, `N5` | `S4`, `S8`, `S9` | Ambulance Crew `Phone` |
| **5. Hospital & Post-Arrest Care** | `F9`, `F12`, `F14`, `F16`, `F17`, `F18`, `F20`, `F22`, `F23`, `N1`, `N2` | `S11`, `S12`, `S14`, `S15`, `S17`, `S18`, `S19` | Doctor & Charge Nurse `Phone` / Counter `Desktop` |
| **6. Recovery & Learning** | `F36`, `F37`, `N8` (outcomes), `N9` (door-to-X), `N13` (registry export) | `S24`, `S25` | Admin & Dispatcher `Desktop` / `Phone` |

---

## 3. Side Features & Cuts
- **Side Features (Excluded from Primary Navigation):** `F10`, `F13`, `F19`, `F24`, `F25`, `F26`, `F32`, `F35`, plus patient case creation, file uploads, and ambulance booking.
- **Cut:** `F3` (3D pain mapping), `F38`, `F39`, and security/gate screen (`S13`) beyond a static mock.
