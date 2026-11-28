# GoldenHour AI — Design Rules & Token Specification (v2.0)

> Canonical visual style specification derived from forensic analysis of 37 assets in `hackathon_3d_assets/` (31 root images + 6 variations).
> This document governs visual style, tokens, layout geometry, typography, and component styling. It does not prescribe screen content or functional information architecture.

---

## 1. Overview

**Direction:** Frosted and floating with softly rounded, balanced, high, gradient-led, and a clinical feel.

**Personality:** Clinical · Calm · Minimal

---

## 2. Token Table

### 2.1 Colour Tokens

| Token | Role | Light Value | Dark Value | Notes |
|---|---|---|---|---|
| `bg-canvas` | Viewport background | `#F8FAFC` | `#070B12` | Porcelain light canvas vs pitch dark obsidian canvas |
| `surface-card` | Standard card surface | `#FFFFFF` | `#0F172A` | Pure white opaque surface |
| `surface-glass` | Translucent glass surface | `rgba(255, 255, 255, 0.82)` | `rgba(15, 23, 42, 0.85)` | Blur radius 24 px with specular rim |
| `surface-obsidian` | High-contrast focal card | `#0B0F17` | `#020617` | Pitch black contrast container |
| `text-primary` | Headings & primary values | `#0F172A` | `#F8FAFC` | Contrast: 17.85:1 on light, 18.33:1 on dark |
| `text-secondary` | Metadata & labels | `#475569` | `#94A3B8` | Contrast: 7.58:1 on light, 7.48:1 on dark |
| `border-subtle` | Card hairlines & inputs | `rgba(15, 23, 42, 0.08)` | `rgba(255, 255, 255, 0.14)` | Hairline width 1 px |
| `border-specular` | Frosted glass specular edge | `rgba(255, 255, 255, 0.75)` | `rgba(255, 255, 255, 0.20)` | Inner rim highlight 1 px |
| `shadow-ambient` | Standard card elevation | `rgba(15, 23, 42, 0.06)` | `rgba(0, 0, 0, 0.40)` | Soft neutral shadow |
| `accent-primary` | Active progress & counts | `#D4F933` | `#D4F933` | Neon-lime active indicator; contrast 15.89:1 on obsidian |
| `accent-cta` | Primary non-alert button fill | `#0B0F17` | `#FFFFFF` | Solid high-contrast fill |
| `status-danger` | Critical alert & trauma zone | `#F43F5E` | `#FB7185` | Rose-red; contrast 3.67:1 on white (large text/badge) |
| `status-warning` | Transit ETA & caution | `#F59E0B` | `#FBBF24` | Warm amber; contrast 2.12:1 (pair with dark glyph) |
| `status-success` | Normal vitals & bay clear | `#10B981` | `#34D399` | Emerald green; contrast 2.45:1 (pair with dark glyph) |
| `status-info` | Telemetry & secondary actions | `#3B82F6` | `#60A5FA` | Cobalt blue; contrast 4.54:1 on white |
| `ai-highlight` | AI triage & holographic glow | `#06B6D4` | `#22D3EE` | Electric cyan; contrast 3.28:1 on dark surfaces |

### 2.2 Gradient Stops

| Token | Stops | Angle / Type | Usage |
|---|---|---|---|
| `grad-mesh-radiant` | `#FDE8EF` (0%), `#E8DFF5` (50%), `#E0F2FE` (100%) | 135deg radial mesh | Viewport aura & presentation headers |
| `grad-obsidian` | `#141014` (0%), `#0B0F17` (100%) | 180deg linear | Focal telemetry cards & hero containers |
| `grad-glass-shine` | `rgba(255,255,255,0.40)` (0%), `rgba(255,255,255,0.00)` (100%) | 180deg linear | Top specular highlight on frosted cards |
| `grad-cardiac-glow` | `rgba(244,63,94,0.35)` (0%), `rgba(244,63,94,0.00)` (70%) | Radial center | Trauma hotspot illumination |

### 2.3 Glass Values

| Property | Value | Notes |
|---|---|---|
| Backdrop Filter Blur | `24px` | Gaussian blur on background layer |
| Surface Opacity | `82%` (`0.82`) | Translucent white or dark fill |
| Border Width | `1px` | Specular hairline |
| Border Color | `rgba(255, 255, 255, 0.75)` | Specular top-light reflection |
| Inner Shadow | `inset 0 1px 1px 0 rgba(255, 255, 255, 0.60)` | Tactile edge refraction |

### 2.4 Radius Scale

| Token | Value | Applied To |
|---|---|---|
| `radius-xs` | `8px` | Inner tags, micro-badges, checkbox frames |
| `radius-sm` | `12px` | Small metric tiles, priority tag frames |
| `radius-md` | `16px` | Inputs, dropdown menus, alert callouts, list rows |
| `radius-lg` | `24px` | Standard cards, telemetry containers, map frames |
| `radius-xl` | `28px` | Featured obsidian cards, hero 3D asset enclosures |
| `radius-2xl` | `32px` | Bottom sheets, modal dialogs, floating docks |
| `radius-pill` | `9999px` | Action buttons, filter chips, status badges, sliders |

### 2.5 Elevation Levels

| Level | Box Shadow | Role |
|---|---|---|
| `elev-0` | `none` | Background canvas |
| `elev-1` | `0 4px 16px -4px rgba(15, 23, 42, 0.06)` | Standard cards & input fields |
| `elev-2` | `0 12px 28px -6px rgba(15, 23, 42, 0.10)` | Floating glass pills & hover cards |
| `elev-3` | `0 24px 56px -12px rgba(15, 23, 42, 0.22)` | Modals, bottom sheets & navigation docks |

### 2.6 Typography Scale (Ratio: ~1.25 Major Third)

| Token | Typeface | Size | Weight | Line Height | Tracking | Case |
|---|---|---|---|---|---|---|
| `display-lg` | `Plus Jakarta Sans` | `32px` | `700` | `38px` (`1.19`) | `-0.02em` | Sentence / Title |
| `heading-md` | `Plus Jakarta Sans` | `24px` | `700` | `30px` (`1.25`) | `-0.02em` | Title Case |
| `heading-sm` | `Plus Jakarta Sans` | `18px` | `700` | `24px` (`1.33`) | `-0.01em` | Title Case |
| `body-md` | `Inter` | `14px` | `400` / `500` | `21px` (`1.50`) | `0em` | Sentence case |
| `body-sm` | `Inter` | `12px` | `500` | `18px` (`1.50`) | `0em` | Sentence case |
| `label-xs` | `Inter` | `11px` | `700` | `14px` (`1.27`) | `0.04em` | UPPERCASE |
| `metric-lg` | `JetBrains Mono` | `28px` | `800` | `32px` (`1.14`) | `-0.02em` | Tabular Nums |
| `metric-sm` | `JetBrains Mono` | `12px` | `700` | `16px` (`1.33`) | `0.02em` | Tabular Nums |

### 2.7 Spacing Scale (Base Unit: `4px`)

| Token | Value | Primary Usage |
|---|---|---|
| `space-1` | `4px` | Micro gaps between icon and count dot |
| `space-2` | `8px` | Gap between icon and text inside pills |
| `space-3` | `12px` | Tight gap between stacked list rows |
| `space-4` | `16px` | Mobile horizontal viewport padding, card inner padding |
| `space-5` | `20px` | Featured card padding, gap between grouped modules |
| `space-6` | `24px` | Desktop card padding, section vertical margins |
| `space-8` | `32px` | Major zone separation |
| `space-12` | `48px` | Hero container vertical margin |
| `space-24` | `96px` | Bottom clearance above floating navigation dock |

### 2.8 Iconography & Control Geometry

| Token | Value | Usage |
|---|---|---|
| `icon-sm` | `16px` (`stroke-width: 2px`) | Inline button and badge icons |
| `icon-md` | `20px` (`stroke-width: 2px`) | Navigation and toolbar controls |
| `icon-lg` | `24px` (`stroke-width: 1.75px`) | Header utility and modal dismiss icons |
| `control-h-primary` | `48px` | Primary action button height |
| `control-h-compact` | `36px` | Compact button & pill filter height |
| `control-h-chip` | `32px` | Status chip and tag height |
| `control-icon-circle` | `40px` | Circular icon-only button container |

### 2.9 Tailwind CSS Configuration Block

```json
{
  "theme": {
    "extend": {
      "colors": {
        "canvas": { "light": "#F8FAFC", "dark": "#070B12" },
        "card": { "light": "#FFFFFF", "dark": "#0F172A" },
        "obsidian": { "light": "#0B0F17", "dark": "#020617" },
        "text": {
          "primary": { "light": "#0F172A", "dark": "#F8FAFC" },
          "secondary": { "light": "#475569", "dark": "#94A3B8" }
        },
        "border": {
          "subtle": "rgba(15, 23, 42, 0.08)",
          "specular": "rgba(255, 255, 255, 0.75)"
        },
        "accent": {
          "lime": "#D4F933",
          "cta": "#0B0F17"
        },
        "status": {
          "danger": "#F43F5E",
          "warning": "#F59E0B",
          "success": "#10B981",
          "info": "#3B82F6",
          "ai": "#06B6D4"
        }
      },
      "fontFamily": {
        "display": ["Plus Jakarta Sans", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"]
      },
      "spacing": {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "8": "32px",
        "12": "48px",
        "24": "96px"
      },
      "borderRadius": {
        "xs": "8px",
        "sm": "12px",
        "md": "16px",
        "lg": "24px",
        "xl": "28px",
        "2xl": "32px",
        "pill": "9999px"
      },
      "boxShadow": {
        "elev-1": "0 4px 16px -4px rgba(15, 23, 42, 0.06)",
        "elev-2": "0 12px 28px -6px rgba(15, 23, 42, 0.10)",
        "elev-3": "0 24px 56px -12px rgba(15, 23, 42, 0.22)"
      }
    }
  }
}
```

---

## 3. Colour Rules

1. Set viewport background to `#F8FAFC` in light mode and `#070B12` in dark mode `[Ref 22, Ref 29, Ref 30]` *(measured)*.
2. Maintain a contrast ratio of `>= 17:1` between primary text (`#0F172A`) and light canvas (`#F8FAFC`) `[Ref 30]` *(measured)*.
3. Maintain a contrast ratio of `>= 7:1` between secondary text (`#475569`) and card background (`#FFFFFF`) `[Ref 30]` *(measured)*.
4. Restrict `accent-primary` (`#D4F933`) strictly to active progress rings, metronome bars, and active count pills `[Ref 22, Ref 30]` *(measured)*.
5. Render dark text (`#0F172A`) whenever text sits inside a neon-lime (`#D4F933`) fill to maintain `14.79:1` contrast `[Ref 30]` *(measured)*.
6. Restrict `status-danger` (`#F43F5E`) strictly to emergency actions, critical trauma indicators, and contraindication warning boxes `[Ref 01, Ref 07, Ref 12]` *(measured)*.
7. Restrict `status-warning` (`#F59E0B`) to transit status, ETA timers, and caution banners `[Ref 11, Ref 29]` *(measured)*.
8. Restrict `status-success` (`#10B981`) to confirmed clearance badges and stable range markers `[Ref 22, Ref 29]` *(measured)*.
9. Restrict `ai-highlight` (`#06B6D4`) to AI recommendation chips, neural indicators, and automated triage orbs `[Ref 14, Ref 31]` *(measured)*.
10. **Do not** use neon-lime (`#D4F933`) as text color on light porcelain (`#F8FAFC`) or white (`#FFFFFF`) backgrounds due to severe contrast failure (`1.21:1`) `[Ref 30]` *(measured)*.

---

## 4. Gradient and Background Rules

1. Render ambient viewports with a 3-stop radial mesh gradient (`#FDE8EF` 0%, `#E8DFF5` 50%, `#E0F2FE` 100%) at `80px` blur `[Ref 31]` *(measured)*.
2. Render high-contrast focal cards with a 2-stop linear gradient (`#141014` top to `#0B0F17` bottom) at 180 degrees `[Ref 22, Ref 30]` *(measured)*.
3. Apply a top specular glass gradient (`rgba(255,255,255,0.40)` to `rgba(255,255,255,0.00)`) with `1px` height on cards `[Ref 23, Ref 30]` *(measured)*.
4. Limit decorative background mesh gradients to a maximum opacity of `0.30` behind text-bearing card layers `[Ref 31]` *(estimated)*.
5. Render localized trauma hotspots with a radial gradient (`rgba(244,63,94,0.35)` center to `0%` at `70%` radius) `[Ref 12, Ref 13]` *(measured)*.
6. Use pure untextured `#FAFAFA` or `#F8FAFC` backgrounds behind isolated 3D medical procedure cards `[Ref 01, Ref 04]` *(measured)*.
7. Anchor presentation showcases on a centered radial glow with a minimum spread of `400px` `[Ref 08, Ref 31]` *(estimated)*.
8. **Do not** place dark vignette gradients (`opacity > 0.25`) across 3D anatomical structures `[Ref 12, Ref 13]` *(measured)*.

---

## 5. Glass and Translucency Rules

1. Set `backdrop-filter: blur(24px)` on all floating translucent surfaces `[Ref 23, Ref 29, Ref 31]` *(estimated)*.
2. Enforce a surface fill opacity of `82%` (`rgba(255, 255, 255, 0.82)`) on light frosted containers `[Ref 29, Ref 31]` *(measured)*.
3. Apply a `1px` solid border using `border-specular` (`rgba(255, 255, 255, 0.75)`) on frosted cards `[Ref 30, Ref 31]` *(measured)*.
4. Add an inner edge highlight of `inset 0 1px 1px 0 rgba(255, 255, 255, 0.60)` to simulated glass pills `[Ref 17, Ref 31]` *(estimated)*.
5. Apply glass treatments exclusively over background gradients or blurred imagery, never over plain solid white `[Ref 31]` *(measured)*.
6. Set drop shadow on floating glass pills to `0 8px 24px -4px rgba(15, 23, 42, 0.08)` `[Ref 31]` *(measured)*.
7. **Do not** stack more than `2` translucent glass surfaces directly on top of each other `[Ref 29, Ref 31]` *(estimated)*.

---

## 6. Corner Radius Rules

1. Apply `24px` radius (`radius-lg`) to all standard content cards and telemetry panels `[Ref 23, Ref 30]` *(measured)*.
2. Apply `28px` radius (`radius-xl`) to featured obsidian cards and hero asset containers `[Ref 22, Ref 30]` *(measured)*.
3. Apply `32px` radius (`radius-2xl`) to bottom sheets, modal dialogs, and floating navigation docks `[Ref 28, Ref 30]` *(measured)*.
4. Apply `16px` radius (`radius-md`) to text input boxes, dropdown containers, and list row containers `[Ref 29, Ref 30]` *(measured)*.
5. Apply `12px` radius (`radius-sm`) to inner status indicators and metric tiles `[Ref 29, Ref 30]` *(measured)*.
6. Apply `9999px` radius (`radius-pill`) to all interactive buttons, filter chips, and segmented controls `[Ref 22, Ref 30, Ref 31]` *(measured)*.
7. Keep corner radii symmetrical on all four corners of cards unless docked to a viewport edge `[Ref 30]` *(measured)*.
8. Set top corners to `32px` and bottom corners to `0px` on docked bottom sheets `[Ref 28, Ref 30]` *(measured)*.
9. **Do not** use sharp (`0px`) or small boxy (`4px`–`8px`) corners on cards or action buttons `[Ref 22, Ref 30]` *(measured)*.

---

## 7. Typography Rules

1. Use `Plus Jakarta Sans` for all headings, screen titles, and section headers `[Ref 22, Ref 30]` *(measured)*.
2. Use `Inter` for all body text, descriptive labels, and button labels `[Ref 29, Ref 30]` *(measured)*.
3. Use `JetBrains Mono` with `tabular-nums` for all numeric counters, timers, and clinical metrics `[Ref 29, Ref 30]` *(measured)*.
4. Set display headings (`display-lg`) to `32px` with a line height of `38px` (`1.19`) and tracking of `-0.02em` `[Ref 30]` *(measured)*.
5. Set section headings (`heading-md`) to `24px` with a line height of `30px` (`1.25`) and tracking of `-0.02em` `[Ref 30]` *(measured)*.
6. Set standard body text (`body-md`) to `14px` with a line height of `21px` (`1.50`) and normal tracking `[Ref 30]` *(measured)*.
7. Set micro eyebrow labels (`label-xs`) to `11px` uppercase with `0.04em` letter-spacing and `700` weight `[Ref 01, Ref 30]` *(measured)*.
8. Enforce a minimum line-height multiplier of `1.65` for Telugu (`te`) and Hindi (`hi`) localized scripts `[Ref 01]` *(estimated)*.
9. Limit the type scale to a maximum of `2` font weights (`700` bold and `400`/`500` regular) per visual block `[Ref 30]` *(measured)*.
10. **Do not** use italic or oblique styling on emergency instructions or numeric metrics `[Ref 01, Ref 30]` *(measured)*.

---

## 8. Layout and Spacing Rules

1. Align all layout coordinates, paddings, and gaps to a strict `4px` base grid `[Ref 29, Ref 30]` *(measured)*.
2. Set horizontal outer margins on mobile viewports (`390px`) to `16px` `[Ref 30]` *(measured)*.
3. Set desktop outer margins (`1440px` frame) to `24px` with a `20px` column gutter `[Ref 29]` *(measured)*.
4. Enforce an internal padding of `16px` on standard mobile cards `[Ref 30]` *(measured)*.
5. Enforce an internal padding of `20px` to `24px` on featured obsidian cards and desktop containers `[Ref 22, Ref 29, Ref 30]` *(measured)*.
6. Maintain an `8px` gap between related elements (such as icon and text label) `[Ref 30]` *(measured)*.
7. Maintain a `16px` to `20px` gap between distinct content cards `[Ref 30]` *(measured)*.
8. Leave a mandatory `96px` bottom content clearance above floating navigation docks `[Ref 30]` *(measured)*.
9. Divide desktop command layouts into 3 vertical columns: 25% nav/queue, 50% hero visual, 25% telemetry `[Ref 23, Ref 29]` *(measured)*.
10. **Do not** use arbitrary odd pixel values (such as `13px` or `27px`) for spacing or margins `[Ref 29, Ref 30]` *(measured)*.

---

## 9. Component Rules

### 9.1 Buttons
- **Anatomy:** Stadium capsule (`radius-pill`, `9999px`) with centered label and optional leading `16px` icon `[Ref 30, Ref 31]`.
- **Sizes:** Primary height `48px` (`px-6`), Compact height `36px` (`px-4`), Two-tone pill height `52px` (`px-6`) `[Ref 30, Ref 31]`.
- **States:** Default primary fill `#0B0F17` (`#FFFFFF` text); Pressed scales to `0.97` with `elev-1`; Destructive uses `#F43F5E` `[Ref 22, Ref 30]`.
- **Do not** use rectangular or square buttons with corner radius under `16px` `[Ref 30, Ref 31]`.

### 9.2 Chips and Tags
- **Anatomy:** Stadium pill container (`9999px` radius) with `12px` medium text, `6px` status dot, and optional circular count badge `[Ref 30]`.
- **Sizes:** Standard height `32px` (`px-3`), Compact height `28px` (`px-2.5`) `[Ref 30]`.
- **States:** Inactive uses `#FFFFFF` with `1px` subtle border; Active uses `#0B0F17` fill with `#FFFFFF` text; Filter count badge uses `#D4F933` `[Ref 30]`.
- **Do not** allow chip labels to wrap onto multiple lines `[Ref 30]`.

### 9.3 Cards
- **Anatomy:** Outer container with `24px` corner radius, `1px` specular border (`rgba(255,255,255,0.75)`), and `elev-1` shadow `[Ref 23, Ref 30]`.
- **Sizes:** Standard card padding `16px` (mobile) / `24px` (desktop); minimum card height `80px` `[Ref 29, Ref 30]`.
- **States:** Default opaque `#FFFFFF`; Focal card uses `#0B0F17`; Hover applies `elev-2` with `1.01` scale `[Ref 22, Ref 30]`.
- **Do not** nest more than `2` container cards within a single group `[Ref 23, Ref 30]`.

### 9.4 Sliders and Progress Indicators
- **Anatomy:** Circular gauge (outer diameter `96px`, stroke `8px`) or horizontal bar (height `8px`, radius `4px`) `[Ref 03, Ref 30]`.
- **Sizes:** Circular progress diameter `96px`; Horizontal swipe track height `52px` with `44px` thumb pill `[Ref 27, Ref 30]`.
- **States:** Inactive track `rgba(255,255,255,0.15)` on dark, `rgba(15,23,42,0.06)` on light; Active stroke `#D4F933` `[Ref 30]`.
- **Do not** use squared slider thumbs or jagged progression bars `[Ref 27, Ref 30]`.

### 9.5 Toggles and Segmented Controls
- **Anatomy:** Full-width rounded track (`radius-pill`) enclosing floating active indicator pills `[Ref 29, Ref 30]`.
- **Sizes:** Segmented container height `44px` (`p-1`); Active pill thumb height `36px` `[Ref 30]`.
- **States:** Inactive option uses transparent background; Active option uses `#0B0F17` fill with `#FFFFFF` text `[Ref 30]`.
- **Do not** use sharp tabs with underline indicators in mobile views `[Ref 30]`.

### 9.6 Navigation Chrome
- **Anatomy:** Floating frosted glass capsule (`radius-2xl`, `32px`) containing icon-label navigation items `[Ref 29, Ref 30]`.
- **Sizes:** Mobile bottom dock height `64px` (`px-4`); Desktop left vertical dock width `64px` `[Ref 29, Ref 30]`.
- **States:** Inactive item uses `#475569` icon; Active item uses dark pill background (`#0B0F17`) with `#FFFFFF` icon `[Ref 30]`.
- **Do not** fix navigation bars flush to viewport edges without a floating offset margin `[Ref 30]`.

### 9.7 Sheets and Dialogs
- **Anatomy:** Floating overlay sheet with `32px` top corner radius and centered top drag handle (`36px × 4px`, radius `2px`) `[Ref 28, Ref 30]`.
- **Sizes:** Mobile bottom sheet takes max `90vh`; Inner content padding `24px` `[Ref 30]`.
- **States:** Backdrop applies `rgba(15, 23, 42, 0.40)` with `backdrop-filter: blur(8px)` `[Ref 28, Ref 30]`.
- **Do not** render modal close controls as raw text links; use `36px` circular icon buttons `[Ref 30]`.

---

## 10. Iconography Rules

1. Use consistent `2px` stroke line icons for all system and navigation controls `[Ref 29, Ref 30]` *(measured)*.
2. Enforce rounded stroke line caps (`stroke-linecap="round"`) and line joins (`stroke-linejoin="round"`) `[Ref 29, Ref 30]` *(measured)*.
3. Size primary toolbar icons to `20px × 20px` inside a `40px × 40px` touch target `[Ref 30]` *(measured)*.
4. Size inline button and chip icons to `16px × 16px` `[Ref 30]` *(measured)*.
5. Size standalone modal header dismiss and confirm icons to `24px × 24px` `[Ref 30]` *(measured)*.
6. Enclose standalone utility icons inside `40px` circular containers (`radius-pill`) with `border-subtle` `[Ref 30]` *(measured)*.
7. Pair icons with adjacent text labels using an `8px` horizontal gap `[Ref 30]` *(measured)*.
8. Enclose AI and algorithmic cues inside a circular glowing badge with an `ai-highlight` (`#06B6D4`) motif `[Ref 14, Ref 31]` *(measured)*.
9. **Do not** mix solid filled icons and outline stroke icons inside the same navigation group `[Ref 29, Ref 30]` *(measured)*.

---

## 11. 3D and Imagery Rules

1. Light all 3D assets with top-left studio key lighting and warm porcelain ambient fill (`#FAFAFA`) `[Ref 11, Ref 12, Ref 13]` *(measured)*.
2. Render anatomical structures with translucent frosted borosilicate glass physics and internal illumination `[Ref 12, Ref 13, Ref 14]` *(measured)*.
3. Render pharmaceutical assets in glossy bicolored translucent gelatin with caustic ground refractions `[Ref 17]` *(measured)*.
4. Isolate procedural 3D instruction steps on pure off-white studio backdrops (`#FAFAFA` / `#F8FAFC`) `[Ref 01, Ref 04]` *(measured)*.
5. Render hero anatomical twins at a minimum height of `320px` or full vertical viewport proportion `[Ref 12, Ref 25]` *(measured)*.
6. Position telemetry data on floating frosted stadium pills flanking the 3D model, never covering the central trauma point `[Ref 12, Ref 25]` *(measured)*.
7. Set 3D vehicle renders to an elevated `3/4` isometric camera perspective with soft shadow contact planes `[Ref 11, Ref 21]` *(measured)*.
8. **Do not** crop the head or cardiac region of 3D anatomical models inside viewport frames `[Ref 12, Ref 13]` *(measured)*.

---

## 12. Motion Hints (Static Implications)

1. Floating card drop shadows (`elev-1` to `elev-2`) imply an elevated lift state on press or hover `[Ref 29, Ref 30]` *(static hint)*.
2. Chevron slider tracks with directional arrows (`>>`) imply continuous horizontal swipe-to-confirm interaction `[Ref 27, Ref 31]` *(static hint)*.
3. Stacked and overlapping list cards imply horizontal drag actions to reveal contextual controls `[Ref 23, Ref 29]` *(static hint)*.
4. Blurred content partially visible beneath floating navigation bars implies upward vertical scroll flow `[Ref 30, Ref 31]` *(static hint)*.
5. Concentric circular rings radiating around pulse points and AED beacons imply rhythmic radial expansion `[Ref 13, Ref 21]` *(static hint)*.
6. **Do not** imply sudden non-linear layout shifts that displace critical action buttons `[Ref 30]` *(static hint)*.

---

## 13. Copy Style Rules

1. Word action button labels as concise 1–3 word imperative verb phrases (`Create Task`, `Confirm`, `Swipe to Confirm`) `[Ref 27, Ref 30]` *(measured)*.
2. Write step headers as paired action statements (`Assess & Alert`, `Hand Position`, `Compress & Recoil`) `[Ref 01, Ref 02, Ref 03]` *(measured)*.
3. Word live status metrics as concise noun-value pairs (`15 min`, `72% Completed`, `100–120 BPM`) `[Ref 03, Ref 30]` *(measured)*.
4. Prefix contraindication and safety callouts with the direct command `"Don't..."` `[Ref 01, Ref 07]` *(measured)*.
5. Format titles in Title Case, body descriptions in sentence case, and micro eyebrow tags in all-caps `[Ref 01, Ref 30]` *(measured)*.
6. Enforce a maximum line width of `65` characters for instructional body copy `[Ref 01, Ref 30]` *(estimated)*.
7. **Do not** end button labels or badge tags with periods or trailing punctuation `[Ref 30, Ref 31]` *(measured)*.

---

## 14. Accessibility Rules

1. Enforce a minimum WCAG contrast ratio of `4.5:1` for all body text against its background surface `[Ref 30]` *(measured)*.
   - `#0F172A` on `#FFFFFF` = `17.85:1` (Passes AAA).
   - `#0F172A` on `#F8FAFC` = `17.06:1` (Passes AAA).
   - `#475569` on `#FFFFFF` = `7.58:1` (Passes AAA).
2. Enforce a minimum contrast ratio of `3:1` for large text (`>= 18px` bold / `24px` regular) and UI component boundaries `[Ref 30]` *(measured)*.
   - `#F43F5E` (Danger Rose) on `#FFFFFF` = `3.67:1` (Passes AA for large text & UI badges).
3. Ensure translucent frosted glass surfaces achieve a minimum computed opacity of `82%` behind text to guarantee contrast `[Ref 30, Ref 31]` *(measured)*.
4. Never use color as the sole indicator of status or priority; pair every color tag with a text label or icon glyph `[Ref 30]` *(measured)*.
5. Ensure all interactive touch targets meet or exceed a minimum size of `44px × 44px` `[Ref 30]` *(measured)*.
6. Maintain legible font sizes with an absolute minimum of `12px` for metadata and `14px` for body copy `[Ref 30]` *(measured)*.
7. **Do not** render text using light grey (`< #475569`) on white surfaces or dark grey (`> #94A3B8`) on dark surfaces `[Ref 30]` *(measured)*.

---

## 15. Anti-Patterns

1. **Neon Text on Light Surfaces:** Never render `#D4F933` text directly on `#FFFFFF` or `#F8FAFC` (contrast is `1.21:1`, severe failure).
2. **Sharp Rectangular Geometry:** Never use `0px` or `4px` corner radii on buttons, chips, or cards; all controls must use `9999px` pills or `16px`–`32px` soft curves.
3. **Heavy Dark Vignettes:** Never obscure 3D medical assets with opaque dark scrims (`opacity > 0.25`) to force white text legibility.
4. **Squished 3D Thumbnails:** Never compress full-body volumetric 3D models into `48px × 48px` thumbnail boxes; models require unconstrained card height (`>= 320px`).
5. **Color-Only Status Indicators:** Never display a status solely through a colored circle without an accompanying text label or distinct icon shape.
6. **Mixed Icon Styles:** Never combine solid glyphs and outline stroke icons within the same header or navigation row.
7. **Proportional Numerics in Timers:** Never render live countdowns or medical metrics with variable-width fonts; always enforce tabular numeric figures (`JetBrains Mono`).

---

## 16. Source Map & Asset Inventory

### 16.1 Step 1: Asset Inventory (37 Files)

| Ref # | File Name | Resolution | File Size | Description | Classification | Status |
|---|---|---|---|---|---|---|
| `Ref 01` | `cpr-step-01-assess-alert.jpg` | 1376×768 | 519 KB | Step 1 CPR card: supine crystal anatomy, open airway vector, obsidian badge | UI Component | Primary |
| `Ref 02` | `cpr-step-02-hand-placement.jpg` | 1376×768 | 578 KB | Step 2 CPR card: interlocking hands on sternum, 90° arm lock, target ring | UI Component | Primary |
| `Ref 03` | `cpr-step-03-chest-compressions.jpg` | 1376×768 | 527 KB | Step 3 CPR card: vertical compression arrow, metronome bar, soundwaves | UI Component | Primary |
| `Ref 04` | `cpr-step-04-aed-defibrillation.jpg` | 1376×768 | 446 KB | Step 4 CPR card: electrode pad placement, conduction vector, AED unit | UI Component | Primary |
| `Ref 05` | `emergency-rescue-heimlich-choking.jpg` | 1376×768 | 557 KB | Choking rescue card: upward J-thrust vector, navel target, stadium pills | UI Component | Primary |
| `Ref 06` | `emergency-rescue-recovery-position.jpg` | 1376×768 | 507 KB | Recovery position card: 90° bent knee, cheek support, fluid drain angle | UI Component | Primary |
| `Ref 07` | `emergency-rescue-tourniquet-bleeding.jpg` | 1376×768 | 654 KB | Severe bleeding card: windlass rod lock, 2-3 inch above wound, occlusion | UI Component | Primary |
| `Ref 08` | `goldenhour-ui-triptych-citizen-sos.jpg` | 1376×768 | 597 KB | Triple mobile showcase: citizen onboarding, pain scan, CPR pacer | UI Screen | Primary |
| `Ref 09` | `goldenhour-ui-triptych-doctor-command.jpg` | 1376×768 | 629 KB | Triple mobile showcase: triage intake, telemetry strip, alert takeover | UI Screen | Primary |
| `Ref 10` | `goldenhour-ui-triptych-paramedic-volunteer.jpg` | 1376×768 | 622 KB | Triple mobile showcase: ambulance tracker, AED radar, landmark tagging | UI Screen | Primary |
| `Ref 11` | `mivo-ambulance-transit-3d.jpg` | 1200×896 | 537 KB | 3D porcelain ambulance with chevrons on frosted elevated glass track | 3D Asset | Primary |
| `Ref 12` | `mivo-anatomical-scan.jpg` | 896×1200 | 607 KB | Full-height 3D crystalline human torso with glowing ribs and cardiac trauma | 3D Asset | Primary |
| `Ref 13` | `mivo-cardiac-cpr-3d.jpg` | 1024×1024 | 591 KB | 3D crystal chest with pulsating heart radiating concentric acoustic ripples | 3D Asset | Primary |
| `Ref 14` | `mivo-cranial-neural-3d.jpg` | 1024×1024 | 607 KB | 3D crystal skull and cervical spine with glowing neural synapse networks | 3D Asset | Primary |
| `Ref 15` | `mivo-diagnostic-dossier-3d.jpg` | 1200×896 | 600 KB | Floating rose-glass medical folder with wrapping 12-lead ECG ribbon and vial | 3D Asset | Primary |
| `Ref 16` | `mivo-drplus-centre.jpg` | 1024×768 | 89 KB | Mivo desktop command dashboard preview with 3-zone layout and dock | UI Screen | Supporting |
| `Ref 17` | `mivo-jelly-medications.jpg` | 1376×768 | 527 KB | Floating bicolored translucent gelatin medication capsules with caustic glow | 3D Asset | Primary |
| `Ref 18` | `mivo-pill-capsule.jpg` | 736×552 | 68 KB | Single floating translucent pill render | 3D Asset | Flagged (Low Res) |
| `Ref 19` | `mivo-skeleton-phone.jpg` | 1024×768 | 55 KB | Transparent skeletal twin rendered inside a mobile device viewport | 3D Asset | Supporting |
| `Ref 20` | `mivo-sos-mobile.jpg` | 1024×768 | 86 KB | Mobile SOS view preview with concentric pulse ring and emergency triggers | UI Screen | Supporting |
| `Ref 21` | `mivo-volunteer-aed-radar-3d.jpg` | 1200×896 | 664 KB | 3D crystal AED unit hovering over concentric topographic radar terrain | 3D Asset | Primary |
| `Ref 22` | `original-001c0341c31a7f262e1ee6bc0e80dbe2.png` | 1504×1128 | 783 KB | Master presentation board: dark ambulance cards, stadium buttons, lime counts | UI Screen | Primary |
| `Ref 23` | `original-32843b85235a0c77067266e39c3a651b.png` | 1596×1200 | 724 KB | Desktop triage command deck with 3-column bento grid and vertical dock | UI Screen | Primary |
| `Ref 24` | `original-4d63561d94547b461f09200062d84df3.png` | 1504×1128 | 904 KB | Mobile screen sequence showing floating glass telemetry chips and rows | UI Screen | Supporting |
| `Ref 25` | `original-59b6625b3e998d5893c4952c77a26fcf.png` | 1504×1131 | 917 KB | Mobile patient intake view with crystalline torso and stadium pill vital stats | UI Screen | Primary |
| `Ref 26` | `original-59b6625b3e998d5893c4952c77a26fcf.webp` | 1024×770 | 42 KB | Duplicate of Ref 25 in WebP format | UI Screen | Flagged (Duplicate) |
| `Ref 27` | `original-d683073dca1315d2dad76e167c1821ee.png` | 1504×1128 | 1155 KB | Ambulance dispatch cards with swipe-to-confirm chevron slider | UI Component | Primary |
| `Ref 28` | `original-ff3d16540cfaa54c0e9c944a29763c88.png` | 1504×1128 | 1068 KB | UI overview with modal bottom sheets and floating action pills | UI Screen | Supporting |
| `Ref 29` | `reference-01-drplus-ambulance-control-centre.jpg` | 1024×768 | 99 KB | Desktop control center: 3-column layout, left dock, swipe-to-confirm | UI Screen | Primary |
| `Ref 30` | `reference-02-mobile-productivity-progress-screens.jpg` | 1024×768 | 92 KB | 3-screen mobile UI: dark progress card, 72% lime gauge, timeline, task sheet | UI Screen | Primary |
| `Ref 31` | `reference-03-ethereal-onboarding-holographic-orb-screens.jpg` | 892×640 | 55 KB | 3-screen mobile AI onboarding: pastel mesh, glowing orb, floating 3D pills | UI Screen | Primary / Supporting |
| `Ref 32` | `variations/cpr-step-01-variation-1.jpg` | 1376×768 | 507 KB | Alternative variation of Step 1 CPR card | UI Component | Supporting |
| `Ref 33` | `variations/cpr-step-02-variation-1.jpg` | 1376×768 | 574 KB | Alternative variation of Step 2 CPR card | UI Component | Supporting |
| `Ref 34` | `variations/cpr-step-02-variation-2.jpg` | 1376×768 | 551 KB | Alternative camera perspective of Step 2 CPR card | UI Component | Supporting |
| `Ref 35` | `variations/cpr-step-04-variation-1.jpg` | 1376×768 | 499 KB | Alternative variation of Step 4 CPR card | UI Component | Supporting |
| `Ref 36` | `variations/emergency-rescue-tourniquet-variation-1.jpg` | 1376×768 | 652 KB | Alternative variation of Tourniquet application card | UI Component | Supporting |
| `Ref 37` | `variations/goldenhour-ui-showcase-variation-1.jpg` | 1376×768 | 600 KB | Alternative variation of UI presentation showcase | UI Screen | Supporting |

### 16.2 Step 2: Vocabulary Classification Table

| Ref # | Surface | Depth | Shape | Density | Contrast | Colour Mood | Typography Feel | Personality | Motion Hint |
|---|---|---|---|---|---|---|---|---|---|
| `Ref 01`–`04` | sculpted, frosted | layered, floating | softly rounded, pill | balanced | high | single-accent, neutral | geometric, quiet | clinical, calm | still, fluid |
| `Ref 05`–`07` | sculpted, matte | layered | softly rounded, pill | balanced | high | single-accent | geometric | clinical, bold | still |
| `Ref 08`–`10` | glassy, frosted | floating, luminous | softly rounded, pill | balanced | high | gradient-led, pastel | geometric, tight | futuristic, clinical | floating, fluid |
| `Ref 11`–`15` | translucent, glossy | luminous, glowing | organic, sculpted | airy | high | single-accent, warm | quiet | clinical, futuristic | fluid, floating |
| `Ref 17` | glossy, translucent | luminous | pill, organic | airy | medium | pastel, warm | quiet | premium, playful | floating |
| `Ref 22`–`23` | opaque, matte | layered, elevated | softly rounded, pill | bento, dense | high | single-accent | geometric, tight | clinical, minimal | snappy |
| `Ref 27`–`29` | frosted, opaque | layered, floating | softly rounded, pill | balanced | high | single-accent | geometric | clinical, calm | fluid, springy |
| `Ref 30` | opaque, frosted | layered, elevated | softly rounded, pill | balanced | high | single-accent, pastel | geometric, tight | minimal, calm | snappy, floating |
| `Ref 31` | glassy, frosted | floating, luminous | pill, softly rounded | airy | medium | gradient-led, pastel | geometric, large-display | futuristic, soft | floating, springy |

### 16.3 Step 4: Rule-to-Reference Source Mapping

| `DESIGN_RULES.md` Section | Supporting References |
|---|---|
| **Section 3: Colour Rules** | `Ref 01`–`07`, `Ref 11`–`14`, `Ref 22`, `Ref 29`, `Ref 30`, `Ref 31` |
| **Section 4: Gradient and Background Rules** | `Ref 01`, `Ref 04`, `Ref 08`, `Ref 12`, `Ref 13`, `Ref 22`, `Ref 23`, `Ref 30`, `Ref 31` |
| **Section 5: Glass and Translucency Rules** | `Ref 17`, `Ref 23`, `Ref 29`, `Ref 30`, `Ref 31` |
| **Section 6: Corner Radius Rules** | `Ref 22`, `Ref 23`, `Ref 28`, `Ref 29`, `Ref 30`, `Ref 31` |
| **Section 7: Typography Rules** | `Ref 01`, `Ref 22`, `Ref 29`, `Ref 30` |
| **Section 8: Layout and Spacing Rules** | `Ref 22`, `Ref 23`, `Ref 29`, `Ref 30` |
| **Section 9: Component Rules** | `Ref 03`, `Ref 22`, `Ref 23`, `Ref 27`, `Ref 28`, `Ref 29`, `Ref 30`, `Ref 31` |
| **Section 10: Iconography Rules** | `Ref 14`, `Ref 29`, `Ref 30`, `Ref 31` |
| **Section 11: 3D and Imagery Rules** | `Ref 01`, `Ref 04`, `Ref 11`, `Ref 12`, `Ref 13`, `Ref 14`, `Ref 17`, `Ref 21`, `Ref 25` |
| **Section 12: Motion Hints** | `Ref 13`, `Ref 21`, `Ref 23`, `Ref 27`, `Ref 29`, `Ref 30`, `Ref 31` |
| **Section 13: Copy Style Rules** | `Ref 01`–`07`, `Ref 27`, `Ref 30`, `Ref 31` |
| **Section 14: Accessibility Rules** | `Ref 01`, `Ref 07`, `Ref 12`, `Ref 30`, `Ref 31` |

### 16.4 Conflicts Resolved

1. **Light vs Dark Background Dominance:**
   - *References:* `Ref 22`, `Ref 29`, `Ref 30` present primary white/porcelain canvases (`#F8FAFC`); `Ref 08`, `Ref 09`, `Ref 10` present dark showcases.
   - *Resolution:* Light Porcelain (`#F8FAFC`) is the default canvas to ensure outdoor visibility; Deep Obsidian (`#0B0F17`) is reserved for high-contrast progress cards and dark mode.
2. **Card Corner Radius Variance (`20px` vs `24px` vs `28px` vs `32px`):**
   - *References:* `Ref 29` shows 20px on list rows; `Ref 30` shows 24px on standard cards; `Ref 22` shows 28px on featured containers; `Ref 30` shows 32px on sheets.
   - *Resolution:* Scaled hierarchically: `16px` inputs, `24px` standard cards, `28px` featured obsidian cards, `32px` sheets/docks, `9999px` buttons/chips.
3. **Primary Accent Hierarchy:**
   - *References:* `Ref 30` uses neon-lime (`#D4F933`) for active rings; `Ref 01` uses rose (`#F43F5E`) for critical status; `Ref 30` uses solid black (`#0B0F17`) for primary CTAs.
   - *Resolution:* Separated by semantic role: `#0B0F17` for primary action buttons, `#D4F933` exclusively for active progress/metronomes, `#F43F5E` strictly for critical warnings.
