# 11_QA_CHECKLIST.md — Per-Screen Verification Checklist

> **Depends on:** `AGENTS.md`, `01_BLUEPRINT.md`, `02_DESIGN_RULES.md`, `02b_tokens.json`, `04_MOTION.md`

---

## Run Before Moving to the Next Screen
1. [ ] **Zero Internal IDs:** No screen ID (`S1`–`S25`), feature ID (`F1`–`F37`), or component ID (`C1`–`C9`) is rendered in visible UI text.
2. [ ] **Exact Palette:** Canvas uses `#FAFAFA`/`#F8FAFC` (or `#070B12` dark) with red-pinkish mesh (`#F67868`, `#FBC6CA`, `#F8DAD6`), never legacy slate-blue (`#F2F6FC`, `#12244A`).
3. [ ] **Contrast Compliance:** Body text `>= 4.5:1`, large text/UI `>= 3:1`, and NO `#D4F933` text on white/porcelain surfaces.
4. [ ] **Rounded Container Text Safety:** Cards use `24px` (`28px` obsidian) radius with `overflow-hidden` and `>= 16px` padding so zero text clips or touches curved corners.
5. [ ] **Component Fidelity:** Any `C1`–`C9` component used matches `05_COMPONENTS.md` and `01_BLUEPRINT.md` with verbatim `.txt` physics.
6. [ ] **Typography & Tabular Nums:** Timers, BPM, BP, and ETAs use `JetBrains Mono` with `tabular-nums`; Telugu/Hindi pills do not truncate.
7. [ ] **3D Asset Integrity:** Hero 3D visuals render `>= 320px` height or `16:9` with no heavy dark scrims (`opacity > 0.25`).
8. [ ] **Privacy & Safety:** Zero Aadhaar fields; `"SIMULATED DATA"` pill visible on staff screens; clinical disclaimer visible on `S8`, `S9`, `S11`, `S16`.
9. [ ] **Build Gate:** `npm run build` (`tsc -b && vite build`) passes with 0 errors.
10. [ ] **WCAG 2.5.1 & Motion Safety:** Every swipe/drag/hold has a visible single-pointer button fallback; sheets drag only from handle; at most 1 looping animation on screen; `M1` glow stays `<= 0.35` opacity behind text.
