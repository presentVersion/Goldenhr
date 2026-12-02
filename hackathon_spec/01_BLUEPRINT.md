# 01_BLUEPRINT.md — Master Screen, Layout & Component Architecture

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `02_DESIGN_RULES.md`, `02b_tokens.json`

---

## 1. Glossary of Canonical IDs
- **Screens:** `S1` through `S25` (25 total screens — never render IDs in visible UI)
- **External / React Bits & Bencho Components:**
  - `C1`: `TearTicket` (`TearTicketC1.txt`)
  - `C2`: `VoicePill` (`VoicePillC2.txt`)
  - `C3`: `SlideCommit` (`SlideCommitC3.txt`)
  - `C4`: `Stepper` (`StepperC4.txt`)
  - `C5`: `Counter` (`CounterC5.txt`)
  - `C6`: `Folder` (`FolderC6.txt`)
  - `C7`: `CodeSlots` (`CodeSlotsC7.txt`)
  - `C8`: `StatusMark` (`StatusMarkC8.txt`)
  - `C9`: `SignaturePad` (`SignaturepadC9.txt`)
- **Features:** `F1` through `F37` (approved in `03_FEATURES_AND_AI.md`); `F38`, `F39` (`not approved`)
- **Journeys:** `J1` through `J9` (defined in `06_FLOWS.md`)

---

## 2. Breakpoint, Device Posture & Chain-of-Survival Spine
- **Mobile-First Phone Only (`390px–767px`, `>= 48px` touch targets):** Bystander (`S3`), Volunteer (`S21`), Ambulance Crew (`S8`, `S9`), Receiving Doctor (`S14`, `S15`), Charge Nurse (`S17`, `S18`). `4`-col grid, `16px` margin, `12px` gutter, `96px` bottom clearance.
- **Desktop Only (`1280px–1440px`):** Call-Centre Dispatcher (`S10`) and Hospital Counter (`S12`).
- **Chain-of-Survival Progress Strip (`ChainOfSurvivalStrip`):** Every core screen displays the 6-link spine (`1. Recognition -> 2. Early CPR -> 3. Early Defibrillation -> 4. Advanced Care -> 5. Hospital Care -> 6. Recovery`).
- **Side Features (No Primary Nav):** `S2`, `S5`, `S13` (mock), `S20`, `S22`.

---

## 3. Master Screen-by-Screen Blueprint (`S1`–`S25`)

| Screen ID | Title & Role | Layout (Mobile / Desktop) | Components Used | Feature IDs | Outbound Routes |
|---|---|---|---|---|---|
| **`S1`** | **Landing Gateway** (Public) | Centered radiant hero column (`max-w-[1120px]`) over `AmbientAuraCanvas` + `Strands` red-pinkish mesh | `SOSButton`, `MivoButton`, `MivoCard`, `MivoPillTag`, `AmbientAuraCanvas`, `Strands` | `F1`, `F32` | `S2` (SOS), `S6` (Staff Login) |
| **`S2`** | **SOS Intake & 3D Scan** (Bystander) | Single-col mobile (`480px`), 2-col desktop (`AnatomicalBodyScan` left, controls right) | `HolographicAiOrb`, `AnatomicalBodyScan`, `UploadDropzone`, `MivoSeveritySlider`, `Stepper` (`C4`), `VoicePill` (`C2`), `SlideCommit` (`C3`) | `F1`, `F3`, `F4`, `F29`, `F35` | `S3` (Guidance), `S4` (Tracker) |
| **`S3`** | **First-Aid Scene Guide** (Bystander) | Centered `540px` column: protocol pill selector, `16:9` 3D step image, `MivoCard`, `"What NOT to do"` box | `Counter` (`C5`), `MivoCard`, `MivoButton`, `MivoPillTag`, `CountdownRing` | `F2`, `F33` | `S2` (Back), `S4` (Tracker) |
| **`S4`** | **Live Ambulance Tracker** (Bystander / Family) | Centered `540px` column: ETA `Counter` card, `16:10` 3D ambulance, Leaflet map (5–10s ping), `SignaturePad` | `Counter` (`C5`), `MapWrapper`, `SignaturePad` (`C9`), `StageStepper`, `MivoCard`, `MivoButton` | `F5`, `F6`, `F7`, `F30` | `S3`, `S5`, `S25` |
| **`S5`** | **Witness & Family Upload** (Family) | Centered `540px` column: `UploadDropzone`, symptom recurrence notes, `VoicePill` | `UploadDropzone`, `VoicePill` (`C2`), `MivoCard`, `MivoButton`, `StatusMark` (`C8`) | `F10`, `F34` | `S4`, `S12` |
| **`S6`** | **Staff Login & OTP** (All Staff) | 2-col desktop (`5` col auth box + `7` col role hub); stacked mobile | `CodeSlots` (`C7`), `SegmentedControl`, `MivoCard`, `MivoButton` | `F25`, `F26` | `S7`, `S8`, `S10`, `S11`, `S12`, `S13`, `S14`, `S18`, `S19`, `S21`, `S24` |
| **`S7`** | **Role & License Registration** (Staff) | Centered `540px` verification card | `CodeSlots` (`C7`), `StatusMark` (`C8`), `FormField`, `MivoButton` | `F26` | `S6` |
| **`S8`** | **Paramedic Live Case** (Ambulance Crew) | 2-col desktop (`AnatomicalBodyScan` + `Folder` left, AI assistant + `SlideCommit` right) + `I2` top strip + `I1` peek sheet | `PinnedCaseStrip` (`I2`), `PeekSheet` (`I1`), `AnatomicalBodyScan`, `Folder` (`C6`), `SlideCommit` (`C3`, `I3`), `HolographicAiOrb`, `VoicePill` (`C2`), `MivoCard` | `F8`, `F9`, `F28`, `F31` | `S9`, `S4` |
| **`S9`** | **En-Route & Handoff Confirmation** (Crew) | Centered `540px` confirmation flow + `I2` top strip | `PinnedCaseStrip` (`I2`), `SlideCommit` (`C3`, `I3`), `SignaturePad` (`C9`), `StatusMark` (`C8`), `MivoCard` | `F8`, `F9` | `S8`, `S11` |
| **`S10`** | **Dispatch Command Centre** (Dispatcher) | `1440px` 3-zone (`4` col map/queue, `5` col 3D twin/vehicles/`SlideCommit`, `3` col `SwipeRow` triage) + `I1` side/peek sheet | `PeekSheet` (`I1`), `MapWrapper` (`I7`), `AnatomicalBodyScan`, `SlideCommit` (`C3`, `I3`), `SwipeRow` (`I6`), `MivoCard`, `MivoPillTag` | `F4`, `F5`, `F11`, `F30` | `S8`, `S11`, `S14` |
| **`S11`** | **Hospital Triage & AI Match** (Clinician) | 2-col split: patient arrival alert + AI doctor match left, `Folder` + `SlideCommit` right + `I2` top strip | `PinnedCaseStrip` (`I2`), `HolographicAiOrb`, `Folder` (`C6`), `SlideCommit` (`C3`, `I3`), `StatusMark` (`C8`), `MivoCard` | `F11`, `F12`, `F29` | `S12`, `S14`, `S15` |
| **`S12`** | **Registration Desk & Readiness** (Desk) | 2-col split: PMJAY verification & `TearTicket` left, bed/kit/doctor `StatusMark` right | `TearTicket` (`C1`), `StatusMark` (`C8`), `Counter` (`C5`), `MivoCard`, `MivoButton` | `F13`, `F14`, `F16` | `S13`, `S17` |
| **`S13`** | **Emergency Gate Barrier** (Security) | Centered `540px` scanner + `TearTicket` pass + `StatusMark` checks | `TearTicket` (`C1`), `StatusMark` (`C8`), `MivoCard`, `MivoButton` | `F15` | `S14`, `S17` |
| **`S14`** | **Doctor Case Board** (Physician) | 2-col desktop: `AnatomicalBodyScan` + `Counter` ETA left, `Folder` + `SlideCommit` bay hold right + `I2` top strip | `PinnedCaseStrip` (`I2`), `AnatomicalBodyScan`, `Folder` (`C6`), `SlideCommit` (`C3`, `I3`), `HoldConfirmButton` (`I4`), `Counter` (`C5`), `MivoCard` | `F18`, `F19`, `F20`, `F21` | `S15`, `S16`, `S19` |
| **`S15`** | **Critical Alert Takeover** (Physician) | Full-bleed modal/takeover over obsidian `#0B0F17` | `SlideCommit` (`C3`), `Counter` (`C5`), `MivoCard`, `MivoPillTag` | `F18`, `F20` | `S14`, `S16` |
| **`S16`** | **Patient Files Full-Screen** (Physician) | Full-width `1240px` expanded dossier + ECG/labs | `Folder` (`C6`), `MivoCard`, `MivoButton`, `StatusMark` (`C8`) | `F19`, `F21`, `F28` | `S14` |
| **`S17`** | **Bay Readiness Board** (Nursing / Staff) | 3-col bento grid of trauma bays with live timers | `StatusMark` (`C8`), `Counter` (`C5`), `MivoCard`, `MivoPillTag` | `F16`, `F17` | `S18`, `S14` |
| **`S18`** | **Charge Nurse Room & Kit Prep** (Nurse) | 2-col split: AI-prepped kits/jelly meds left, `StatusMark` + `SlideCommit` right | `StatusMark` (`C8`), `SlideCommit` (`C3`), `MivoCard`, `MivoButton` | `F17`, `F22` | `S17`, `S19` |
| **`S19`** | **Department Head Console** (Dept Head) | 2-col split: responsible doctors roster & paging left, `Stepper` workflow right | `Stepper` (`C4`), `StatusMark` (`C8`), `MivoCard`, `MivoButton` | `F22`, `F23` | `S14`, `S18`, `S24` |
| **`S20`** | **Volunteer Registration** (Volunteer) | Centered `540px` onboarding card | `Stepper` (`C4`), `CodeSlots` (`C7`), `FormField`, `MivoButton` | `F24`, `F26` | `S21` |
| **`S21`** | **Volunteer Check-In & AED Radar** (Volunteer) | Centered `540px` AED radar + sector dispatch | `SlideCommit` (`C3`), `MapWrapper`, `MivoCard`, `MivoPillTag` | `F24`, `F27` | `S22`, `S3` |
| **`S22`** | **Landmark Tagging** (Volunteer) | Centered `540px` map + voice landmark tagging | `VoicePill` (`C2`), `MapWrapper`, `MivoCard`, `MivoButton` | `F27` | `S21`, `S4` |
| **`S23`** | **Hospital Admin Setup** (Admin) | Centered `760px` configuration stepper | `Stepper` (`C4`), `StatusMark` (`C8`), `SegmentedControl`, `MivoCard` | `F36`, `F37` | `S24`, `S25` |
| **`S24`** | **Hospital Analytics Dashboard** (Admin) | 12-col bento KPI grid (`Counter` tiles + Recharts) | `Counter` (`C5`), `MivoCard`, `MivoPillTag` | `F36`, `F37` | `S23`, `S25` |
| **`S25`** | **Immutable Access Log** (Audit / Citizen) | `960px` audit table + `Folder` inspection | `StatusMark` (`C8`), `Folder` (`C6`), `MivoCard` | `F21`, `F37` | `S4`, `S14`, `S24` |
