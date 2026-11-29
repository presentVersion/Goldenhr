# 12_TEAM_WORKFLOW.md — Team Ownership & Git Branching

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `01_BLUEPRINT.md`

---

## 1. Work Split
- **Track A (Design System & `C1`–`C9` Components):** `02b_tokens.json`, `src/index.css`, `tailwind.config.js`, `src/components/ui/react-bits/`
- **Track B (Citizen & Bystander Flow `S1`–`S5`):** `S1Landing`, `S2SOS`, `S3SceneGuide`, `S4LiveTracker`, `S5FamilyUpload`
- **Track C (EMS, Command & Hospital Flow `S6`–`S19`):** `S6`–`S19` + `08_SEED_DATA.json` state store
- **Track D (Volunteer, Admin & Audit `S20`–`S25`):** `S20`–`S25` + `11_QA_CHECKLIST.md` verification

## 2. Branch & Merge Rules
- Never commit directly with failing `npm run build` (`tsc -b && vite build`).
- Feature branches: `feat/track-a-tokens`, `feat/track-b-citizen`, `feat/track-c-clinical`, `feat/track-d-admin`.
- Every PR must check off `11_QA_CHECKLIST.md` before merging to `main`.
