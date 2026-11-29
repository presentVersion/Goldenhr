# 13_JURY_QA.md — Anticipated Jury Questions & Grounded Answers

> **Depends on:** `00_DECISIONS.md`, `01_BLUEPRINT.md`, `03_FEATURES_AND_AI.md`, `09_FIRST_AID_CONTENT.json`

---

1. **Q: How does GoldenHour AI work if cellular connectivity drops at an accident site?**
   - **A:** Per `03_FEATURES_AND_AI.md` (`F34`) and `00_DECISIONS.md`, the client queues the case locally and falls back to `SmsGatewayProvider (mock)` for emergency dispatch.
2. **Q: Do you store sensitive citizen Aadhaar numbers?**
   - **A:** No. `00_DECISIONS.md` and `AGENTS.md` enforce a strict **Zero Aadhaar** policy across all 25 screens and `08_SEED_DATA.json`.
3. **Q: What happens if the AI triage service fails or is disabled?**
   - **A:** Per `03_FEATURES_AND_AI.md`, toggling `APP_CONFIG.AI_ENABLED = false` activates deterministic rule-based fallbacks for ESI scoring, ETA calculation, and specialist matching.
4. **Q: Are your first-aid instructions clinically approved?**
   - **A:** `09_FIRST_AID_CONTENT.json` is explicitly tagged `"clinical_review_status": "pending clinical review"` and `S8`, `S9`, `S11`, `S16` display `"Decision support, not a medical record. Clinician confirmation required."`
5. **Q: Why does a doctor not face a break-glass modal wall in an emergency?**
   - **A:** Per `00_DECISIONS.md` (`F19`, `F21`), `S14` grants zero-friction direct access to the patient 3D dossier (`C6` `Folder`) while automatically writing an immutable audit entry to `S25`.
