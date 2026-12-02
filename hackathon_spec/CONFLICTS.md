# CONFLICTS.md — Logged Specification Disagreements (RESOLVED)

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`, `03_FEATURES_AND_AI.md`

---

| # | Conflict Topic | Previous Baseline | Approved Resolution (`00_DECISIONS.md` & `03_FEATURES_AND_AI.md`) | Status |
|---|---|---|---|---|
| **1** | Entry Point (`F1` SOS vs `N3` Helpline) | `F1` primary on `S1`–`S2` | `N3` helpline intake is primary; `F1` SOS demoted to side | **RESOLVED** |
| **2** | 3D Pain Mapping (`F3`) | `F3` approved on `S2` | `F3` cut from core and side | **RESOLVED** |
| **3** | Silence Alarm (`F7`) | `40s` threshold | `30s` and `90s` thresholds + `N14` SMS heartbeat | **RESOLVED** |
| **4** | Severity Scale (`F4`) | `1–10` + auto-dispatch | `ESI 1–5` + manual dispatcher assign | **RESOLVED** |
| **5** | 3D Dossier (`F19`) | `F19` `Folder` dossier on `S14`/`S16` | Replaced by one-screen MIST-style handoff summary (`N5`) | **RESOLVED** |
| **6** | Biometrics (`F25`) | OTP + TouchID/FaceID | Keep 6-digit OTP `(mock)` (`C7`), drop biometrics | **RESOLVED** |
| **7** | Gate / Security Screen (`S13`, `F15`) | `S13` gate in 6-role demo | Removed from demo; counter desk (`S12`) replaces it; `F15` is handover QR | **RESOLVED** |
| **8** | AED Radar (`F27`) | Side vs Core | Promoted to **Core Link 3** (Early Defibrillation) | **RESOLVED** |
