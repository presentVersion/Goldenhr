# 00_DECISIONS.md — Locked Architectural & Product Decisions

> **Depends on:** `AGENTS.md`

---

## 1. Hackathon Identity
- **Product Name:** GoldenHour AI
- **Problem Statement / Track:** Chain-of-Survival Pre-Hospital & Hospital Emergency Coordination OS (India)
- **Team:** GoldenHour Engineering & Design
- **Frontend Stack:** React 19 + TypeScript + Vite + Tailwind CSS + Motion (`motion/react`) + GSAP + Lenis + Leaflet + Recharts + Lucide / HugeIcons

---

## 2. Authority & Precedence Order (If Two Files Disagree)
1. `00_DECISIONS.md` (Highest authority — overrides all other files)
2. `02b_tokens.json` (Overrides prose color/spacing/radius values in any other file)
3. `02_DESIGN_RULES.md` (Overrides legacy CSS/Tailwind styling)
4. `01_BLUEPRINT.md` (Authoritative screen-to-component mapping)
5. `03_FEATURES_AND_AI.md` (Authoritative feature approval & AI flag state)

---

## 3. Scope Cut, Device Posture & Settled Conflicts

### 3.1 Core Direction (Chain-of-Survival First)
- **Primary Spine:** Every core screen maps to one of the 6 Chain-of-Survival links:
  1. Recognition & Activation
  2. Early CPR
  3. Early Defibrillation
  4. Advanced Care & Transport
  5. Hospital & Post-Arrest Care
  6. Recovery & Learning
- **Primary Case Entry:** Helpline / call-centre intake (`N3`) creates cases and dispatches crews manually (`ESI 1–5`). Patient SOS (`F1`), file uploads (`F10`), and ambulance booking are **side features** (excluded from primary navigation).
- **Device Posture (`>= 48px` Touch Targets):**
  - **Phone Only (One-Handed Portrait):** Bystander (`S3`), Volunteer (`S21`), Ambulance Crew (`S8`, `S9`), Receiving Doctor (`S14`, `S15`), Charge Nurse (`S17`, `S18`). Assume NO tablets or on-board ambulance hardware.
  - **Desktop Only:** Call-Centre Dispatcher (`S10`) and Hospital Counter (`S12`).

### 3.2 Settled Conflict Resolutions
- **Silence Alarm (`F7`):** `30 s` and `90 s` thresholds + SMS heartbeat (`N14`).
- **Severity (`F4`):** `ESI 1–5` with manual dispatcher assignment (no auto-dispatch).
- **AED Radar (`F27`):** Core feature under Link 3 (Early Defibrillation).
- **3D Pain Mapping (`F3`), Biometrics (`F25`), Full 3D Dossier (`F19`), `F38`, `F39`:** Cut / excluded from core demo (`F19` replaced by one-screen MIST-style handoff summary `N5`).
- **Gate / Security Screen (`S13`):** Removed from 6-role demo; counter desk (`S12`) replaces it, and `F15` becomes ambulance entry & handover QR scan.

---

## 4. Six Demo Logins (No Security or Family Login)
1. **Bystander (`Phone`):** `S3` (Early CPR + `F27` AED Radar)
2. **Ambulance Crew (`Phone`):** `S8` → `S9` (Crew phone case view, manual vitals, MIST handover `N5` + equipment line `N6`)
3. **Call-Centre Dispatcher (`Desktop`):** `S10` (`N3` helpline intake, `ESI 1–5` dispatch, `N1` transfer, `N2` diversion)
4. **Receiving Doctor (`Phone`):** `S14` → `S15` (Pre-alert, `F12` specialty match suggestion, `F20` bay hold, `N5` handoff)
5. **Charge Nurse (`Phone`):** `S17` → `S18` (Bay readiness & kit prep)
6. **Hospital Counter (`Desktop`):** `S11` → `S12` (Triage reception, counter desk, `F15` handover QR)
