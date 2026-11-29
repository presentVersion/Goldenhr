# 05_COMPONENTS.md — Canonical Component Library & Interaction Patterns

> **Depends on:** `AGENTS.md`, `01_BLUEPRINT.md`, `02_DESIGN_RULES.md`, `02b_tokens.json`, `04_MOTION.md`

---

## 1. Core Design Principle (Safety-Critical Visibility & WCAG 2.5.1)
- **Zero Hidden Critical Data:** Severity, ETA, next action, allergies, bay state, and patient identity MUST sit on screen without requiring any gesture.
- **Single-Pointer Fallbacks (WCAG 2.5.1):** Every swipe, drag, or long-press MUST have a visible single-tap or hold button alternative.
- **No Drag Conflicts:** Sheets draggable **only from top handle** so maps pan freely. Bottom sheets convert to side panels on desktop (`>= 1024px`).
- **No Hover-Only & No Swipe-to-Delete:** Never hide actions behind hover, and never use swipe-to-delete on live clinical cases.

---

## 2. External React Bits & Bencho Components (`C1`–`C9`)

| ID | Component | Verbatim Source File | Target Path | Max Per Screen |
|---|---|---|---|---|
| `C1` | `TearTicket` | `TearTicketC1.txt` | `src/components/ui/react-bits/TearTicket.tsx` | `1` |
| `C2` | `VoicePill` | `VoicePillC2.txt` | `src/components/ui/react-bits/VoicePill.tsx` | `1` |
| `C3` | `SlideCommit` | `SlideCommitC3.txt` | `src/components/ui/react-bits/SlideCommit.tsx` | `1` |
| `C4` | `Stepper` | `StepperC4.txt` | `src/components/ui/react-bits/Stepper.tsx` | `1` |
| `C5` | `Counter` | `CounterC5.txt` | `src/components/ui/react-bits/Counter.tsx` | `4` (KPI), `2` (standard) |
| `C6` | `Folder` | `FolderC6.txt` | `src/components/ui/react-bits/Folder.tsx` | `1` |
| `C7` | `CodeSlots` | `CodeSlotsC7.txt` | `src/components/ui/react-bits/CodeSlots.tsx` | `1` |
| `C8` | `StatusMark` | `StatusMarkC8.txt` | `src/components/ui/react-bits/StatusMark.tsx` | `8` |
| `C9` | `SignaturePad` | `SignaturepadC9.txt` | `src/components/ui/react-bits/SignaturePad.tsx` | `1` |

---

## 3. Interaction Patterns (`I1`–`I11`)

| ID | Pattern | Component / Target | Screens | Behaviour & Single-Pointer Fallback | Demo Priority |
|---|---|---|---|---|---|
| **`I1`** | **Peek Sheet** | `PeekSheet.tsx` | `S4`, `S8`, `S10` | 3 snap points (`peek`, `half`, `full`) dragged **only by top handle**; converts to side panel on desktop. **Fallback:** `"Details"` button opens to `half` | **MVP Demo** |
| **`I2`** | **Pinned Case Strip** | `PinnedCaseStrip.tsx` | `S8`, `S9`, `S11`, `S14`, `S17`, `S18` | Fixed top bar showing severity, ETA, patient alias, next step; tap to expand inline | **MVP Demo** |
| **`I3`** | **Swipe-to-Confirm** | `SlideCommit` (`C3`) | `S2`, `S8`, `S9`, `S10`, `S11`, `S14` | Drag past `70%` to commit, drag back to cancel. **Fallback:** `2s` hold button | **MVP Demo** |
| **`I4`** | **Hold-to-Confirm** | `HoldConfirmButton.tsx` | `S14`, `S17`, `S19`, `S25` | Press-and-hold `1s` with fill ring for bay release / case close. **Fallback:** Confirm dialog | Stretch |
| **`I5`** | **Undo Toast** | `sonner` + Undo | `S10`, `S11`, `S14`, `S17` | `5s` toast with `"Undo"` button after bay release, dismiss, or handover | Stretch |
| **`I6`** | **Swipe-to-Handled Card** | `SwipeRow` | `S10`, `S11`, `S12` | Sideways swipe marks handled (never deletes), paired with `I5` Undo. **Fallback:** Tap + `"Handled"` button | Stretch |
| **`I7`** | **Map-to-List Sync** | `MapWrapper` | `S10`, `S21` | Tap map marker highlights & scrolls matching queue card into view. **Fallback:** Tap card | Stretch |
| **`I8`** | **Inline Accordion** | `MivoCard` inline | `S11`, `S14`, `S16` | Triage & vitals history expand in place without covering screen | Stretch |
| **`I9`** | **Segmented Severity Control** | `SegmentedControl` | `S2`, `S11` | Instant color update with glove-safe tap targets. **Fallback:** Plain selection | Stretch |
| **`I10`** | **Long-Press Peek** | `MivoCard` row | `S14` | Hold row to preview summary, release to dismiss. **Fallback:** Tap to open | Stretch |
| **`I11`** | **Sticky Action Bar** | Bottom dock rail | `S2`, `S8`, `S9` | Single primary action anchored above `96px` dock clearance | Stretch |
