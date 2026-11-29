# 04_MOTION.md — Motion Tokens, Named Animations & Reduced-Motion

> **Depends on:** `AGENTS.md`, `02_DESIGN_RULES.md`, `02b_tokens.json`

---

## 1. Motion Engine & Tokens
- **Libraries:** `motion/react` (component springs & gestures), `gsap` (entrance & scroll-float reveals), `lenis` (smooth scrolling).
- **Duration Tokens:**
  - `dur-micro`: `160ms` (button press scale `0.97`, chip toggle)
  - `dur-ui`: `260ms` (modal fade, card elevation lift)
  - `dur-reveal`: `550ms` (GSAP scroll-float unblur & rise)
  - `dur-hero`: `750ms` (initial landing entrance stagger)
- **Easing Tokens:**
  - `ease-out-quint`: `[0.22, 1, 0.36, 1]` (card transitions & `SignaturePad` fold)
  - `ease-snappy`: `[0.23, 1, 0.32, 1]` (`SlideCommit`, `CodeSlots`, `StatusMark`)
  - `spring-tactile`: `{ stiffness: 220, damping: 24, mass: 0.6 }` (`TearTicket`, `Folder`)

---

## 2. Named Animations (`src/lib/motion.ts` & `src/lib/scrollAnimation.ts`)
1. **`animateHeroEntrance(root)`:** Staggers `.hero-reveal` nodes `y: 24 -> 0`, `opacity: 0 -> 1` over `dur-hero`.
2. **`animateScrollFloat(root)`:** Reveals `.scroll-float` cards from `filter: blur(8px)`, `y: 28` to crisp `blur(0px)`, `y: 0` as they scroll past the floating bottom dock.
3. **`animateScreenEnter(root)`:** Subtle `opacity: 0 -> 1`, `y: 12 -> 0` over `dur-ui` on route transitions.

---

## 3. Reduced Motion Rule
- When `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`, disable all GSAP/Lenis parallax, skip spring overshoot in `C1`–`C9`, and switch to `0ms` instant state transitions.
