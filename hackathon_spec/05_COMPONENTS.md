# 05_COMPONENTS.md — Canonical Component Library & Constraints

> **Depends on:** `AGENTS.md`, `01_BLUEPRINT.md`, `02_DESIGN_RULES.md`, `02b_tokens.json`

---

## 1. External React Bits & Bencho Components (`C1`–`C9`)
*Integrate verbatim from `C:\Users\shaik\OneDrive\Documents\` without altering physics or props.*

| ID | Component | Verbatim Source File | Target Path | Max Per Screen |
|---|---|---|---|---|
| `C1` | `TearTicket` | `TearTicketC1.txt` | `src/components/ui/react-bits/TearTicket.tsx` | `1` |
| `C2` | `VoicePill` | `VoicePillC2.txt` | `src/components/ui/react-bits/VoicePill.tsx` | `1` |
| `C3` | `SlideCommit` | `SlideCommitC3.txt` | `src/components/ui/react-bits/SlideCommit.tsx` | `1` (primary CTA) |
| `C4` | `Stepper` | `StepperC4.txt` | `src/components/ui/react-bits/Stepper.tsx` | `1` |
| `C5` | `Counter` | `CounterC5.txt` | `src/components/ui/react-bits/Counter.tsx` | `4` (KPI grid), `2` (standard) |
| `C6` | `Folder` | `FolderC6.txt` | `src/components/ui/react-bits/Folder.tsx` | `1` |
| `C7` | `CodeSlots` | `CodeSlotsC7.txt` | `src/components/ui/react-bits/CodeSlots.tsx` | `1` |
| `C8` | `StatusMark` | `StatusMarkC8.txt` | `src/components/ui/react-bits/StatusMark.tsx` | `8` (checklists) |
| `C9` | `SignaturePad` | `SignaturepadC9.txt` | `src/components/ui/react-bits/SignaturePad.tsx` | `1` |

---

## 2. Core Mivo & Clinical UI Primitives
- **`MivoCard` (`light` | `obsidian` | `radiant`):** `24px` (`light`/`radiant`) or `28px` (`obsidian`), `overflow-hidden`, `p-4 md:p-6`.
- **`MivoButton` (`prominent` | `primary` | `emergency` | `lime` | `dark`):** `9999px` pill, height `48px` (`md`) / `36px` (`sm`).
- **`MivoPillTag` (`lime` | `amber` | `jade` | `frosted` | `rose`):** `9999px` pill, height `32px`, `whitespace-nowrap`.
- **`AnatomicalBodyScan`:** Renders `mivo-anatomical-scan.jpg` at `min-h-[320px]` with interactive pain zone pins.
- **`HolographicAiOrb`:** Cyan/rose glowing orb strictly for AI outputs.
- **`SwipeRow` & `GlassSurface` & `Strands`:** Supporting React Bits motion containers.
- **`LiquidNavigationDock`:** Floating frosted bottom dock (`height: 64px`, `radius: 32px`, max `6` destinations).
