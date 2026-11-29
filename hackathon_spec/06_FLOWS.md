# 06_FLOWS.md — Clinical Journeys (`J1`–`J9`) & Case State Machine

> **Depends on:** `AGENTS.md`, `01_BLUEPRINT.md`, `03_FEATURES_AND_AI.md`

---

## 1. Case State Machine
```text
REPORTED (S2)
  └─▶ DISPATCHED (S10 / S4)
        └─▶ EN_ROUTE (S8 / S4)
              └─▶ PRE_ALERTED (S11)
                    └─▶ ACCEPTED (S11 / S14)
                          └─▶ TRIAGE_CONFIRMED (S11 / S12)
                                └─▶ ARRIVING (S4 / S13)
                                      └─▶ ARRIVED (S9 / S13)
                                            └─▶ HANDED_OVER (S9 / S14)
                                                  └─▶ CLOSED (S24 / S25)
```

---

## 2. End-to-End Journeys (`J1`–`J9`)
- **`J1` Citizen Emergency SOS:** `S1` → `S2` (Pain map + `C2` `VoicePill` + `C4` `Stepper` + `C3` `SlideCommit`) → `S3` (First-aid + `C5` `Counter`) → `S4` (Tracker + `C9` `SignaturePad`).
- **`J2` Family Document Fast-Track:** `S4` → `S5` (`UploadDropzone` + `C2` `VoicePill`) → `S12` (Desk verification).
- **`J3` Staff Authentication & Onboarding:** `S1` → `S6` (`C7` `CodeSlots` OTP / TouchID) → `S7` (License verification + `C8` `StatusMark`).
- **`J4` Paramedic En-Route Workflow:** `S6` → `S8` (3D Twin + `C6` `Folder` + AI Copilot) → `S9` (`C3` `SlideCommit` + `C9` `SignaturePad` handoff).
- **`J5` Command Dispatch Workflow:** `S6` → `S10` (3-zone map, vehicle select, `SwipeRow` triage, `C3` `SlideCommit`).
- **`J6` Hospital Reception & Barrier:** `S11` (AI triage + `C3` `SlideCommit`) → `S12` (PMJAY + `C1` `TearTicket` + `C8` `StatusMark`) → `S13` (Gate `C1` `TearTicket`).
- **`J7` Physician Trauma Bay Activation:** `S14` (Direct `C6` `Folder` + `C5` `Counter` + `C3` `SlideCommit` hold) → `S15` (Takeover) / `S16` (Full-screen dossier).
- **`J8` Nursing & Department Prep:** `S17` (`C8` `StatusMark` bays) → `S18` (Jelly meds & kits + `C3`) → `S19` (`C4` `Stepper` procedure & doctor paging).
- **`J9` Volunteer & Admin Audit:** `S20` → `S21` (AED radar) → `S22` (`C2` Landmark) | `S23` → `S24` (`C5` KPIs) → `S25` (Audit log).
