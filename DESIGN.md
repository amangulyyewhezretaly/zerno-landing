---
# Design system for "Зерно" (coffee roastery landing).
version: "1.0"
meta:
  name: "Зерно — лендинг обжарочной"
  description: "Адаптивный лендинг кофейной обжарочной: меню, процесс, отзывы, форма заказа."
  mode: "light"
  source: "Template skeleton, light warm palette."

color:
  primitive:
    cream-50:       "#FBF7F2"
    cream-100:      "#F3EBE0"
    white:          "#FFFFFF"
    brown-900:      "#2B1D14"
    brown-700:      "#5A3E2B"
    taupe-500:      "#7A6E66"
    sand-200:       "#E4D9CC"
    sand-300:       "#CDBEAD"
    terracotta-600: "#A8432E"
    terracotta-700: "#8C3524"
    amber-300:      "#E9B872"
    green-600:      "#3F7D58"
    red-600:        "#B42318"

  # Semantic roles (components use ONLY these, via CSS variables)
  primary:          "#A8432E"   # terracotta-600
  primary-hover:    "#8C3524"   # terracotta-700
  secondary:        "#2B1D14"   # brown-900 (dark sections)
  secondary-hover:  "#5A3E2B"
  accent:           "#3F7D58"   # green-600 — distinct from primary/secondary
  background:       "#FBF7F2"
  surface:          "#FFFFFF"
  surface-raised:   "#F3EBE0"
  border:           "#E4D9CC"
  border-strong:    "#CDBEAD"
  text-primary:     "#2B1D14"   # ≈ 16:1 on background
  text-secondary:   "#5A3E2B"   # ≈ 9.1:1
  text-muted:       "#7A6E66"   # ≈ 4.6:1 (AA)
  # on-* : white passes AA on these DARK fills (primary ≈ 6.0:1, primary-hover ≈ 7.9:1, accent ≈ 4.9:1)
  on-primary:       "#FFFFFF"
  on-secondary:     "#FBF7F2"
  on-accent:        "#FFFFFF"
  focus-ring:       "#A8432E"
  success:          "#3F7D58"
  warning:          "#E9B872"
  error:            "#B42318"
  info:             "#5A3E2B"

typography:
  family:
    sans: "Manrope"          # has Cyrillic (Plus Jakarta Sans does not)
    mono: "JetBrains Mono"   # labels / eyebrows, has Cyrillic
  scale:
    display-lg: { family: sans, size: "64px", weight: 700, lineHeight: "1.04", letterSpacing: "-0.02em" }
    display-md: { family: sans, size: "48px", weight: 700, lineHeight: "1.10", letterSpacing: "-0.01em" }
    heading-lg: { family: sans, size: "32px", weight: 700, lineHeight: "1.20", letterSpacing: "-0.01em" }
    heading-md: { family: sans, size: "24px", weight: 600, lineHeight: "1.30", letterSpacing: "0" }
    body-lg:    { family: sans, size: "18px", weight: 400, lineHeight: "1.60", letterSpacing: "0" }
    body-md:    { family: sans, size: "16px", weight: 400, lineHeight: "1.60", letterSpacing: "0" }
    body-sm:    { family: sans, size: "14px", weight: 400, lineHeight: "1.50", letterSpacing: "0" }
    label-md:   { family: mono, size: "12px", weight: 600, lineHeight: "1.20", letterSpacing: "0.08em" }
    caption:    { family: sans, size: "12px", weight: 400, lineHeight: "1.40", letterSpacing: "0" }

spacing: { base: "8px", gap: "16px", card-padding: "24px", section-padding: "80px" }
radius:  { sm: "4px", md: "8px", lg: "16px", xl: "24px", pill: "9999px" }
elevation:
  sm: "0 1px 2px rgba(43,29,20,0.08)"
  md: "0 4px 12px rgba(43,29,20,0.10)"
  lg: "0 12px 32px rgba(43,29,20,0.14)"
motion:
  duration: { fast: "150ms", base: "250ms", slow: "400ms" }
  easing:   { standard: "cubic-bezier(0.4, 0, 0.2, 1)", entrance: "cubic-bezier(0.16, 1, 0.3, 1)" }
---

# Зерно — design notes

- Tokens above are mapped 1:1 to CSS custom properties in `css/style.css` (`:root`).
  Components use semantic variables only (`--color-primary`, never a raw hex).
- Light mode. White text is used on filled brand buttons because the brand fills are dark
  enough to pass WCAG AA (ratios noted next to each `on-*` token).
- Every interactive element has hover / active / focus-visible / disabled states and a visible
  focus ring. Non-essential motion (reveal on scroll, hover lift) is disabled under
  `prefers-reduced-motion: reduce`.
- Spacing stays on the 4px grid; layout is mobile-first with breakpoints at 768px and 1024px.
