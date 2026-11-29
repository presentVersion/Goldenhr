# AGENTS.md — GoldenHour AI Standing Agent Directives

> **Depends on:** None (Root Governance File)

---

## 1. Mandatory Read Order
Before writing or editing a single line of application code, you MUST read the specification files in this exact sequence:
1. `AGENTS.md` (this file)
2. `00_DECISIONS.md`
3. `01_BLUEPRINT.md`
4. `02_DESIGN_RULES.md`
5. `02b_tokens.json`
6. `03_FEATURES_AND_AI.md`
7. `04_MOTION.md`
8. `05_COMPONENTS.md`
9. `06_FLOWS.md`
10. `07_DEMO_SCRIPT.md`
11. `08_SEED_DATA.json`
12. `09_FIRST_AID_CONTENT.json`
13. `10_ASSETS.md`
14. `11_QA_CHECKLIST.md`

---

## 2. Single Source of Truth & Cross-Reference Rules
- **Each fact has exactly one home:**
  - Screen IDs (`S1`–`S25`), breakpoints, and screen-to-component mappings live ONLY in `01_BLUEPRINT.md`.
  - Visual rules live ONLY in `02_DESIGN_RULES.md`.
  - Design tokens (hexes, radii, spacing, shadows, typography) live ONLY in `02b_tokens.json`.
  - Feature IDs (`F1`–`F39`) and AI provider contracts live ONLY in `03_FEATURES_AND_AI.md`.
  - Motion durations and easings live ONLY in `04_MOTION.md`.
  - Component APIs (`C1`–`C9` and custom UI primitives) live ONLY in `05_COMPONENTS.md`.
  - Journeys (`J1`–`J9`) and the case state machine live ONLY in `06_FLOWS.md`.
- **No restating:** Never copy or paraphrase another file's definitions in prose. Always cite by exact ID (`S2`, `F1`, `C3`).
- **Pre-code ID verification:** Before writing any code, verify that every ID referenced in `05_COMPONENTS.md`, `06_FLOWS.md`, and `07_DEMO_SCRIPT.md` exists in `01_BLUEPRINT.md` or `03_FEATURES_AND_AI.md`. If any ID is missing, write it to `CONFLICTS.md` and **STOP immediately**.
- **Conflict resolution protocol:** If two files disagree on any screen, feature, token, or component rule:
  1. Do NOT guess or silently pick one.
  2. Append an entry to `CONFLICTS.md` citing both filenames and exact conflicting lines.
  3. Check `00_DECISIONS.md` — if it settles the conflict, follow `00_DECISIONS.md`. Otherwise, **STOP and ask the user**.

---

## 3. Strict UI & Build Rules
1. **No invented scope:** Build ONLY screens `S1`–`S25`, features marked `approved` in `03_FEATURES_AND_AI.md` (F1–F37), and components defined in `05_COMPONENTS.md`. Never build features marked `not approved` (e.g., `F38`, `F39`).
2. **Never render internal IDs on screen:** Screen IDs (`S1`–`S25`), feature IDs (`F1`–`F37`), and component IDs (`C1`–`C9`) MUST NEVER appear in visible UI text, badges, titles, or buttons.
3. **Exact component specs without modification:** When integrating `C1`–`C9`, use the verbatim `.txt` component source files (`TearTicketC1.txt` through `SignaturepadC9.txt`) without altering their physics, spring constants, or core behavior.
4. **Exact text & container safety:** Place text inside `24px`–`32px` rounded cards with sufficient inner padding (`16px` mobile / `24px` desktop) and `overflow-hidden` / `truncate` / `whitespace-normal` guards so no text ever clips or touches a curved corner.
5. **One screen at a time:** Build or refactor one screen completely, then run every item in `11_QA_CHECKLIST.md` for that screen before moving to the next.
6. **Hard privacy & clinical safety rules:**
   - **Zero Aadhaar:** Never collect, store, or display Aadhaar numbers on any screen.
   - **Simulated Data Banner:** Display `SIMULATED DATA` pill on staff portals (`S6`–`S25`) and `SIMULATED PILOT PROTOCOL` on `S1`.
   - **Clinical Disclaimer:** Render `"Decision support, not a medical record. Clinician confirmation required."` on `S8`, `S9`, `S11`, and `S16`.

---

## 4. Paste-In Starter Prompt for Hackathon Sessions
> Before writing any code, read every file in the order listed in AGENTS.md. Use only the screen IDs, feature IDs, component names, and token names defined in their home files. Do not rename, merge, or invent any of them. If two files describe the same screen, feature, or component differently, do not choose between them. Add an entry to CONFLICTS.md with both file names and the exact lines, then follow 00_DECISIONS.md if it settles the point, and stop for anything it doesn't. Never render screen IDs, feature IDs, or internal labels in the UI. Build one screen at a time, and run the 11_QA_CHECKLIST for that screen before starting the next.
