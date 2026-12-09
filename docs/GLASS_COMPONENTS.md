# Sangillence Glassmorphism Component Library

Reusable, theme-aware UI primitives built on [design-tokens.css](../src/theme/design-tokens.css), [theme.css](../src/theme/theme.css), and [components.css](../src/styles/components.css).

**Import path:** `import { GlassCard, GlassPanel, GlassButton, GlassIconButton, SectionContainer, SectionHeader, GlassDivider } from '../components/ui';`

---

## 1. `GlassCard` ([GlassCard.jsx](../src/components/ui/GlassCard.jsx))

- **Purpose:** Compact-to-medium glassmorphic content card for feature cards, KPIs, testimonials, and summary items. Strictly non-clickable; place interactive controls inside via `GlassButton` or Router `Link`.
- **Available Variants:** `subtle`, `standard` *(default)*, `elevated`, `strong`
- **Supported Props (`forwardRef` supported):**
  - `as` (`React.ElementType`, default `'div'`) — Semantic tag (e.g., `'article'`, `'li'`, `'div'`)
  - `variant` (`'subtle' | 'standard' | 'elevated' | 'strong'`, default `'standard'`)
  - `padding` (`'none' | 'sm' | 'md' | 'lg' | 'xl'`, default `'md'`)
  - `radius` (`'sm' | 'md' | 'lg' | 'xl'`, default `'lg'`)
  - `hoverable` (`boolean`, default `false`) — Subtle hover lift (`-2px`), border highlight, and `--sg-glass-hover-shadow`
  - `className` (`string`, default `''`)
  - `children`, `...rest`
- **Accessibility:** Non-interactive surface container (`min-width: 0` prevents flex/grid overflow); uses `--sg-text-primary` for WCAG AA contrast.
- **Light Mode:** Translucent crisp white (`0.54`–`0.92` alpha) over light backgrounds, fine slate border, natural drop shadow.
- **Dark Mode:** Translucent matte graphite (`rgba(22–34, 25–39, 32–48, 0.58–0.90)`), fine `1px` white-alpha border, calibrated shadow with subtle top inner highlight.
- **Example:**
```jsx
<GlassCard as="article" variant="standard" padding="md" hoverable>
  <h3>Workflow Intelligence</h3>
  <p>Structured cognitive telemetry across every workflow stage.</p>
</GlassCard>
```

---

## 2. `GlassPanel` ([GlassPanel.jsx](../src/components/ui/GlassPanel.jsx))

- **Purpose:** Large architectural surface for multi-block sections, dashboards, product tours, galleries, and timeline containers. Unlike `GlassCard`, `GlassPanel` does not apply card hover lift and defaults to larger radius (`--sg-radius-card-lg`) and padding (`lg`).
- **Available Variants:** `subtle`, `standard` *(default)*, `elevated`, `strong`
- **Supported Props (`forwardRef` supported):**
  - `as` (`React.ElementType`, default `'div'`)
  - `variant` (`'subtle' | 'standard' | 'elevated' | 'strong'`, default `'standard'`)
  - `padding` (`'none' | 'sm' | 'md' | 'lg' | 'xl'`, default `'lg'`)
  - `bordered` (`boolean`, default `true`)
  - `elevated` (`boolean`, default `false`) — Applies `--sg-shadow-3` elevation when true
  - `className` (`string`, default `''`)
  - `children`, `...rest`
- **Accessibility:** Semantic structural container with `min-width: 0` for responsive grids.
- **Light / Dark Mode:** Inherits the four calibrated glass levels from `theme.css` with optional borderless full-bleed panel mode.
- **Example:**
```jsx
<GlassPanel variant="elevated" padding="xl" elevated>
  {/* Multi-column product tour or dashboard content */}
</GlassPanel>
```

---

## 3. `GlassButton` ([GlassButton.jsx](../src/components/ui/GlassButton.jsx))

- **Purpose:** Semantic `<button>` action control with consistent hierarchy, icon slots, focus ring, and disabled states. Navigation links should remain `<Link>` / `<a>`.
- **Available Variants:** `primary` *(default)*, `secondary`, `outline`, `ghost`
- **Available Sizes:** `small` (`min-height: 36px`), `medium` *(default, `42px`)*, `large` (`48px`)
- **Supported Props (`forwardRef` supported):**
  - `variant` (`'primary' | 'secondary' | 'outline' | 'ghost'`, default `'primary'`)
  - `size` (`'small' | 'medium' | 'large'`, default `'medium'`)
  - `type` (`'button' | 'submit' | 'reset'`, default `'button'`)
  - `disabled` (`boolean`, default `false`)
  - `fullWidth` (`boolean`, default `false`)
  - `leftIcon` / `rightIcon` (`ReactNode`, default `null`, wrapped in `aria-hidden="true"`)
  - `className` (`string`, default `''`)
  - `children`, `...rest`
- **Accessibility:** Native `<button type="button">` semantics, keyboard focus ring (`--sg-border-focus` + `--sg-focus-ring`), WCAG AA text contrast on all variants, `cursor: not-allowed` when disabled, respects `prefers-reduced-motion`.
- **Light Mode:** `primary` uses Sangillence navy (`#1E3366`) with crisp white text (`#F8FAFC`); `secondary` uses elevated white glass; `outline` uses `--sg-border-strong` (`#768394`).
- **Dark Mode:** `primary` uses calibrated electric blue (`#2563EB`) with near-white text (`#F3F5F7`); `secondary` uses elevated graphite glass; `outline` uses `--sg-border-strong` (`#647082`).
- **Example:**
```jsx
<GlassButton variant="primary" size="large" rightIcon={<ArrowRight size={18} />} onClick={handleDemo}>
  Book a Demo
</GlassButton>
```

---

## 4. `GlassIconButton` ([GlassIconButton.jsx](../src/components/ui/GlassIconButton.jsx))

- **Purpose:** Compact square icon-only `<button>` for utility controls (theme, mobile menu, close, carousel arrows).
- **Available Variants:** `subtle`, `standard` *(default)*, `elevated`, `ghost`
- **Available Sizes:** `small` (`36×36px`), `medium` *(default, `40×40px`)*, `large` (`44×44px`)
- **Supported Props (`forwardRef` supported):**
  - `aria-label` (`string`, **required** — emits dev warning if missing)
  - `variant` (`'subtle' | 'standard' | 'elevated' | 'ghost'`, default `'standard'`)
  - `size` (`'small' | 'medium' | 'large'`, default `'medium'`)
  - `shape` (`'circle' | 'rounded'`, default `'circle'`)
  - `type` (`'button' | 'submit' | 'reset'`, default `'button'`)
  - `disabled` (`boolean`, default `false`)
  - `className`, `children`, `...rest`
- **Accessibility:** Mandatory `aria-label`, inner icon marked `aria-hidden="true"`, native keyboard support, `--sg-focus-ring`, accessible touch targets (`36px`–`44px`).
- **Light / Dark Mode:** Adapts glass fill, border, hover tint, and icon color via `--sg-*` tokens.
- **Example:**
```jsx
<GlassIconButton aria-label="Close modal" variant="elevated" onClick={onClose}>
  <X size={18} />
</GlassIconButton>
```

---

## 5. `SectionContainer` ([SectionContainer.jsx](../src/components/ui/SectionContainer.jsx))

- **Purpose:** Standardizes section vertical rhythm, horizontal responsive padding, and content max-width across pages.
- **Supported Props (`forwardRef` supported):**
  - `as` (`React.ElementType`, default `'section'`)
  - `width` (`'narrow' | 'standard' | 'wide' | 'full'`, default `'standard'`)
  - `padding` (`'none' | 'sm' | 'md' | 'lg'`, default `'md'`)
  - `innerClassName` (`string`, default `''`)
  - `className` (`string`, default `''`)
  - `children`, `...rest`
- **Accessibility & Responsive Behavior:** Semantic `<section>` wrapper, fluid vertical clamping (`--sg-space-section-*`), horizontal container padding (`--sg-space-container-x`), zero horizontal overflow.
- **Light / Dark Mode:** Transparent wrapper inheriting page theme background and text tokens.
- **Example:**
```jsx
<SectionContainer width="wide" padding="lg">
  <SectionHeader eyebrow="Platform" title="NaiviSense" alignment="center" />
</SectionContainer>
```

---

## 6. `SectionHeader` ([SectionHeader.jsx](../src/components/ui/SectionHeader.jsx))

- **Purpose:** Consistent typographic block for section eyebrows, headings, descriptions, and optional supporting actions.
- **Supported Props (`forwardRef` supported):**
  - `eyebrow` (`string`, default `''`)
  - `title` (`ReactNode`)
  - `description` (`ReactNode`, default `''`)
  - `supporting` (`ReactNode`, default `null`)
  - `alignment` (`'left' | 'center' | 'right'`, default `'left'`)
  - `as` (`'h1' | 'h2' | 'h3' | 'h4'`, default `'h2'`)
  - `className`, `...rest`
- **Accessibility:** Explicit heading level via `as` preserves document outline hierarchy; `max-width: 62ch` keeps line lengths comfortable; `text-wrap: balance` on titles.
- **Light / Dark Mode:** Eyebrow uses `--sg-accent-blue`, title uses `--sg-text-primary`, description uses `--sg-text-secondary`.
- **Example:**
```jsx
<SectionHeader
  as="h2"
  alignment="center"
  eyebrow="Archive"
  title="SOBO Historical Overview"
  description="Cognitive dimensions, awards, and student outcomes from SOBO."
/>
```

---

## 7. `GlassDivider` ([GlassDivider.jsx](../src/components/ui/GlassDivider.jsx))

- **Purpose:** Restrained horizontal or vertical hairline separator.
- **Available Variants:** `subtle` *(default)*, `standard`
- **Supported Props (`forwardRef` supported):**
  - `orientation` (`'horizontal' | 'vertical'`, default `'horizontal'`)
  - `variant` (`'subtle' | 'standard'`, default `'subtle'`)
  - `spacing` (`'none' | 'sm' | 'md' | 'lg'`, default `'md'`)
  - `className`, `...rest`
- **Accessibility:** Uses semantic `<hr>` for horizontal dividers and `<div role="separator" aria-orientation="vertical">` for vertical dividers.
- **Light / Dark Mode:** Consumes `--sg-border-subtle` / `--sg-border-standard`.
- **Example:**
```jsx
<GlassDivider orientation="horizontal" variant="subtle" spacing="md" />
```
