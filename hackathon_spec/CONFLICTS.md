# CONFLICTS.md — Logged Specification Disagreements

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`, `03_FEATURES_AND_AI.md`  
> Per `AGENTS.md`, conflicts between approved baseline files and proposed change lists are logged here without silent overwriting.

---

| # | Conflict Topic | Approved Baseline File & Value | Proposed Change File & Value | Resolution Status |
|---|---|---|---|---|
| **1** | **Entry Point (`F1` SOS vs `N3` Helpline)** | `03_FEATURES_AND_AI.md` (`F1` approved primary) & `00_DECISIONS.md` (`J1` starts at `S1` -> `S2` SOS) | `03_FEATURES_AND_AI_CHANGES.md` & `03_CHAIN_OF_SURVIVAL_CHANGES.md` (`N3` helpline intake is primary; `F1` SOS demoted to side) | **STOPPED** — Awaiting user approval to update `00_DECISIONS.md` & `03_FEATURES_AND_AI.md` |
| **2** | **3D Pain Mapping (`F3`)** | `03_FEATURES_AND_AI.md` (`F3` approved on `S2`) | `03_FEATURES_AND_AI_CHANGES.md` (side) vs `03_CHAIN_OF_SURVIVAL_CHANGES.md` (cut) | **STOPPED** — Conflict between side vs cut; awaiting user decision |
| **3** | **Silence Alarm (`F7`)** | `03_FEATURES_AND_AI.md` (`40s` dead-reckoning alert) | `03_FEATURES_AND_AI_CHANGES.md` (`30s` and `90s` + `N14` SMS heartbeat) | **STOPPED** — Awaiting approval |
| **4** | **Severity Scale (`F4`)** | `03_FEATURES_AND_AI.md` (`1–10` severity + auto-dispatch) | `03_FEATURES_AND_AI_CHANGES.md` (`ESI 1–5` + manual dispatcher assign) | **STOPPED** — Awaiting approval |
| **5** | **3D Dossier (`F19`)** | `03_FEATURES_AND_AI.md` (`F19` 3D dossier `C6` `Folder` on `S14`, `S16`) | `03_FEATURES_AND_AI_CHANGES.md` (demoted to side; replaced by one-screen `N5` handoff summary) | **STOPPED** — Awaiting approval |
| **6** | **Biometrics (`F25`)** | `01_BLUEPRINT.md` & `S6Login.tsx` (OTP + TouchID/FaceID) | `03_FEATURES_AND_AI_CHANGES.md` (keep OTP `(mock)`, drop biometrics) | **STOPPED** — Awaiting approval |
| **7** | **Gate / Security Screen (`S13`, `F15`)** | `00_DECISIONS.md` (Demo Role 4 includes `S13` Gate) | `03_CHAIN_OF_SURVIVAL_CHANGES.md` (cut security login; counter desk replaces it) | **STOPPED** — Awaiting approval |
| **8** | **AED Radar (`F27`)** | `03_FEATURES_AND_AI_CHANGES.md` (`F27` listed as side feature) | `03_CHAIN_OF_SURVIVAL_CHANGES.md` (`F27` promoted to core Link 3) | **STOPPED** — Internal disagreement between the two change lists; awaiting user decision |
