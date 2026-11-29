# 04_MOTION.md — Motion Tokens, Micro-Interactions (`M1`–`M11`) & Ground Rules

> **Depends on:** `AGENTS.md`, `02_DESIGN_RULES.md`, `02b_tokens.json`, `01_BLUEPRINT.md`

---

## 1. Motion Engine & Ground Rules
- **Libraries:** `motion/react` (springs & gestures), `gsap` (entrance & scroll-float), `lenis` (smooth scroll).
- **GPU-Only Rule:** Animate **only** `transform` and `opacity` so performance stays smooth on low-end mobile devices.
- **Max 1 Loop Rule:** At most **one** looping animation on screen at any time (`M11` on `S3`, or `M7` on `S10`).
- **Flash & Seizure Cap:** Never flash more than `3` times per second (`<= 3 Hz`).
- **No Button Shift:** Never animate layout properties or shake action buttons (`02_DESIGN_RULES.md`).
- **Glow Layering:** Background glows (`M1`) MUST stay behind text layers with `pointer-events: none` and `opacity <= 0.35`.
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, every `M1`–`M11` effect becomes an instant colour or text state change (`0ms`).

---

## 2. Micro-Interaction Moments (`M1`–`M11`)

| ID | Moment | Screens | Motion & Behaviour | Duration & Easing | Demo Priority |
|---|---|---|---|---|---|
| **`M1`** | **Case Framed Glow** | `S8`, `S10`, `S11`, `S14`, `S15` | `grad-cardiac-glow` band (`0` → `0.35` opacity) sweeps top-to-bottom once, then fades. Rose `#F43F5E` for critical, Amber `#F59E0B` for watch | `0.9s` sweep, `0.6s` fade, `power2.out` | **MVP Demo** |
| **`M2`** | **Crew Notification Card** | `S8` | New incoming case card slides down from top and settles; device vibration on critical only | `0.35s`, `power4.out` | **MVP Demo** |
| **`M3`** | **Counter Deck Arrival** | `S11`, `S12` | New case lands on top with slight overshoot; existing cards shift down; count pill scales `1.0 → 1.08 → 1.0` | `0.35s` pop (`back.out(1.7)`), `0.2s` stack shift | **MVP Demo** |
| **`M4`** | **Accept by Swipe** | `S2`, `S8`, `S9`, `S10`, `S11`, `S14` | `SlideCommit` (`C3`) thumb follows pointer; on release past 70%, pill morphs into check with 1 light vibration | `0.2s`, `[0.23, 1, 0.32, 1]` | **MVP Demo** |
| **`M5`** | **Pre-Alert Expands** | `S14`, `S16` | Case row expands from its position into full card / dossier | `0.35s`, `power3.out` | Stretch |
| **`M6`** | **Bay Ready** | `S17`, `S18` | Bay tile transitions to `#10B981` tint and `StatusMark` (`C8`) check draws in (no flashing) | `0.2s` | Stretch |
| **`M7`** | **Silence Warning** | `S4`, `S10` | Soft breathing dot on ambulance marker; stops at `90s` and shows static text banner | `2.0s` loop, `sine.inOut` | Stretch |
| **`M8`** | **Route Draws with Crew** | `S4`, `S10` | Polyline route draws progressively along live GPS pings (no bounce) | `linear` per GPS update | Stretch |
| **`M9`** | **Checklist Ticks** | `S9`, `S18`, `S19` | `StatusMark` (`C8`) handover items tick sequentially | `0.06s` stagger, `0.2s` tick | Stretch |
| **`M10`** | **Sync & Offline Toast** | All (`S1`–`S25`) | Slides up from bottom above `96px` clearance and fades out; auto-dismiss `4s` (no shake) | `0.2s` in, `4.0s` hold | Stretch |
| **`M11`** | **CPR Pacer** | `S3` | Steady `110 BPM` bar pulses in time with audio; sole loop on screen, never paused | `545ms` beat (`110 BPM`) | Stretch |
