# 00_DECISIONS.md — Locked Architectural & Product Decisions

> **Depends on:** `AGENTS.md`

---

## 1. Hackathon Identity
- **Product Name:** GoldenHour AI
- **Problem Statement / Track:** Clinical Emergency Response & Pre-Hospital Coordination OS (India)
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

## 3. Scope Cut: Must-Build vs Mock-Only vs Excluded

### 3.1 Must-Build (Interactive Frontend + State Store)
- All 25 screens (`S1`–`S25`) navigable via case state, role switcher, and Demo Switcher HUD.
- All 9 tactile components (`C1`–`C9`) integrated verbatim from their `.txt` sources.
- Mivo Liquid Glass visual system with exact pixel-measured red-pinkish radiant mesh (`#F67868`, `#FBC6CA`, `#F8DAD6`, `#FDE6DA`, `#D5B8EA`), frosted `24px` blur surfaces, and `#27272A` / `#0B0F17` obsidian focal cards.
- 3D Anatomical Trauma Twin (`mivo-anatomical-scan.jpg`) with interactive hotspot selection.
- 4-Step CPR + 10 Indian Emergency First-Aid Protocols (`09_FIRST_AID_CONTENT.json`).
- Offline-first case queue simulation + live 110 BPM CPR metronome.

### 3.2 Mock-Only Providers (Labeled `(mock)` in UI & Code)
- `AbhaProvider` (ABDM M1/M2 health ID lookup)
- `PmjayEligibilityProvider` (Ayushman Bharat eligibility verification)
- `SmsGatewayProvider` (Offline SMS dispatch fallback)
- `NotificationProvider` (Push alerts & department paging)
- `AiProvider` (ESI triage suggestion, doctor matching, ETA prediction — governed by `APP_CONFIG.AI_ENABLED`)
- `SpeechProvider` (Telugu/Hindi/English voice transcription & TTS)
- `TranslationProvider` (Live multilingual UI switching: `en`, `te`, `hi`)

### 3.3 Explicitly Excluded / Not Approved
- **Aadhaar Collection:** Strictly forbidden across all forms and seed data.
- **Unapproved Features:** `F38` and `F39` are marked `not approved` in `03_FEATURES_AND_AI.md` — do NOT build them.
- **Real Backend / Real Hospital EHR / Real 108 Dispatch:** Mocked cleanly via local reactive store (`src/services/store.ts`).

---

## 4. Visual & Accessibility Overrides Settled
- **Primary Canvas:** Light Porcelain (`#FAFAFA` / `#F8FAFC`) with radiant red-pinkish top mesh is the default primary mode for daytime outdoor emergency legibility; Deep Obsidian (`#27272A` / `#0B0F17`) is used for focal progress cards, `VoicePill`, `SlideCommit`, and dark mode.
- **Neon-Lime Contrast Rule:** `#D4F933` MUST NEVER be used as text on white/porcelain (`1.21:1` contrast failure). It may ONLY be used as a fill behind `#0F172A` dark text (`14.79:1`) or as an active stroke/ring on `#27272A` / `#0B0F17` (`15.89:1`).
- **Doctor Direct Access:** `S14` Doctor Case Board exposes patient 3D dossier (`C6` `Folder`) immediately with zero break-glass gatekeeping; break-glass audit entries are logged automatically to `S25`.

---

## 5. Primary 6-Role Demo Path
1. **Bystander (`S1` → `S2` → `S3` → `S4` → `S5`)**
2. **Ambulance Crew (`S6` → `S8` → `S9`)**
3. **Dispatcher (`S10`)**
4. **Hospital Triage & Desk & Gate (`S11` → `S12` → `S13`)**
5. **Doctor & Charge Nurse & Dept Head (`S14` → `S15` → `S16` → `S17` → `S18` → `S19`)**
6. **Volunteer & Hospital Admin (`S20`–`S22` → `S23` → `S24` → `S25`)**
