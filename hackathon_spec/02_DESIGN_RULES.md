# 02_DESIGN_RULES.md — Pixel-Measured Visual Style Specification

> **Depends on:** `AGENTS.md`, `00_DECISIONS.md`, `02b_tokens.json`

---

## 1. Overview
- **Direction:** Frosted and floating with softly rounded, balanced, high, gradient-led, and a clinical feel.
- **Personality:** Clinical · Calm · Minimal
- **Measurement Source:** 100% pixel-by-pixel scan of 37 assets in `hackathon_3d_assets/` (`scratch/pixel_analysis_37.json`).

---

## 2. Colour & Radiant Gradient Rules
1. **Root Canvas:** `#FAFAFA` / `#F8FAFC` (Light) and `#070B12` (Dark). Never use generic cool slate-blue (`#F2F6FC` or `#12244A`) as primary background `[Ref 01, Ref 30]` *(measured)*.
2. **Red-Pinkish & Lavender Ambient Mesh:** Render top viewport ambient glows using exact pixel-measured stops: `#F67868` (coral-rose), `#FBC6CA` (pink mist), `#F8DAD6` (blush rose), `#FDE6DA` (peach porcelain), and `#D5B8EA` (soft lavender) at `80px–140px` blur `[Ref 20, Ref 27, Ref 28, Ref 30, Ref 31]` *(measured)*.
3. **Focal Obsidian Containers:** Use `#27272A` (charcoal obsidian) and `#0B0F17` (deep obsidian) for featured progress cards, `TearTicket` (`C1`), `VoicePill` (`C2`), `SlideCommit` (`C3`), and `CodeSlots` (`C7`) `[Ref 22, Ref 30]` *(measured)*.
4. **Primary & Secondary Text Contrast:** `#0F172A` on `#FFFFFF` (`17.85:1` AAA) and `#475569` on `#FFFFFF` (`7.58:1` AAA) `[Ref 30]` *(measured)*.
5. **Semantic Accent Partitioning:**
   - `#F43F5E` / `#FD3C72`: SOS triggers, cardiac hotspots, ESI 1–2 alerts, and `"What NOT to do"` warnings `[Ref 04, Ref 12]`.
   - `#D4F933`: Active circular progress gauges, 110 BPM metronomes, active count pills `[Ref 22, Ref 30]`.
   - `#10B981`: Verified bay readiness, open pass clearance `[Ref 29]`.
   - `#F59E0B`: Transit ETA, caution banners `[Ref 11, Ref 29]`.
   - `#06B6D4`: Holographic AI orb and algorithmic triage cues `[Ref 14, Ref 31]`.
6. **Do Not:** Never place `#D4F933` neon-lime text on white/porcelain (`1.21:1` contrast failure). Always pair `#D4F933` fill with `#0F172A` dark text (`14.79:1`) `[Ref 30]`.

---

## 3. Glassmorphism & Corner Radius Rules
1. **Frosted Glass Panel:** `rgba(255, 255, 255, 0.82)` background, `backdrop-filter: blur(24px)`, `1px solid rgba(255, 255, 255, 0.75)` specular rim, and `inset 0 1px 1px 0 rgba(255, 255, 255, 0.75)` `[Ref 29, Ref 30, Ref 31]` *(measured)*.
2. **Corner Radius Hierarchy:**
   - `12px` (`radius-sm`): CodeSlots (`C7`), inner metric tiles.
   - `16px` (`radius-md`): Form inputs, dropdowns, list rows.
   - `24px` (`radius-lg`): Standard glass cards, `Stepper` (`C4`) frames, telemetry containers.
   - `28px` (`radius-xl`): Featured obsidian cards, 3D Trauma Twin frames.
   - `32px` (`radius-2xl`): Bottom sheets, modal dialogs, floating navigation docks.
   - `9999px` (`radius-pill`): All buttons, chips, `VoicePill` (`C2`), `SlideCommit` (`C3`), status tags.
3. **Containerized Text Safety:** Every rounded card (`24px`–`32px`) MUST have `overflow-hidden` and minimum `16px` (mobile) / `24px` (desktop) inner padding (`p-4 md:p-6`). Long titles or badges must use `min-w-0`, `truncate` or `whitespace-normal` so text never clips or collides with curved borders.
4. **Do Not:** Never use sharp `0px` or boxy `4px` corners on buttons or cards, and never stack more than 2 translucent glass layers.

---

## 4. Typography & Layout Rules
1. **Font Stack:** `Plus Jakarta Sans` (display/headings, `32px`/`24px`/`18px`, weight `700`), `Inter` (body/UI, `14px`/`12px`, weights `400`/`500`), `JetBrains Mono` with `tabular-nums` (live timers, BP, BPM, ETA).
2. **Multilingual Rule (Telugu `te` & Hindi `hi`):** Body line-height `>= 1.65`; pills use `whitespace-normal text-center` or `px-5` so vowel matras never clip.
3. **Strict 4px Grid:** All margins, paddings, and gaps follow `4, 8, 12, 16, 20, 24, 32, 48, 96px`. Leave `96px` bottom clearance above floating navigation docks.
4. **Desktop 3-Zone Split (`1440px` max):** Left `64px` vertical dock, 3 columns (`25%` Queue/Map, `50%` 3D Trauma Twin + Controls, `25%` Active Triage Feed).
5. **Do Not:** Never render raw proportional `Inter` digits in ticking timers or omit `"What NOT to do"` safety callouts on emergency protocol steps.

---

## 5. 3D Asset & Accessibility Rules
1. **Zero Framelock:** Render 3D anatomical scans at `min-h-[320px]` or `aspect-[16/9]`, never squished into `48px` thumbnails. Flank 3D models with floating glass pills rather than covering the torso in dark scrims (`opacity > 0.25`).
2. **WCAG Minimums:** Body text `>= 4.5:1`, large text & UI controls `>= 3:1`. Status must never rely on color alone — always pair with text label or `StatusMark` (`C8`) glyph.
