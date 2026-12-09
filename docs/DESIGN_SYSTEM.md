# Sangillence Design System

Centralized visual language, semantic token architecture, and styling guidelines for the Sangillence web application.

**Authoritative source files:**
- [src/theme/design-tokens.css](../src/theme/design-tokens.css) — Theme-invariant typography, spacing, layout, border radius, motion, breakpoint, and z-index tokens.
- [src/theme/theme.css](../src/theme/theme.css) — Independently calibrated Light (`:root, [data-theme="light"]`) and Dark (`[data-theme="dark"], .dark`) semantic palettes, glassmorphism variants, and elevation shadows.
- [src/styles/components.css](../src/styles/components.css) — Centralized reusable glassmorphism & layout component styles.
- [src/index.css](../src/index.css) — Global entry CSS importing tokens, mapping Tailwind CSS v4 `@theme` utilities, unifying the `Givonic` `@font-face` family, and preserving legacy utilities.
- [docs/GLASS_COMPONENTS.md](./GLASS_COMPONENTS.md) — API, variant, accessibility, and usage reference for the reusable UI component library.

---

## 1. Design Philosophy

- **Minimalist & Premium:** Clear typographic hierarchy, generous whitespace, and zero decorative clutter.
- **Refined Glassmorphism:** Controlled translucency with crisp translucent borders and restrained backdrop blur so foreground copy stays legible.
- **Consistent Dual-Theme Architecture:** Identical layout, typography, and semantic token names across Light (clean white / soft neutral) and Dark (matte graphite / charcoal) themes.
- **Restrained Accents:** Sangillence navy/slate foundation paired with high-contrast electric blue and emerald green accents — no excessive neon glows or saturated gradients.

---

## 2. Brand Palette

| Semantic Purpose | Token | Light Value | Dark Value |
|---|---|---|---|
| Primary brand | `--sg-brand-primary` | `#1E3366` | `#2563EB` |
| Secondary brand | `--sg-brand-secondary` | `#0F172A` | `#1E293B` |
| Accent blue | `--sg-accent-blue` | `#0057D9` | `#60A5FA` |
| Accent blue (hover) | `--sg-accent-blue-hover` | `#0046B3` | `#93C5FD` |
| Accent green | `--sg-accent-green` | `#047857` | `#34D399` |
| Accent green (hover) | `--sg-accent-green-hover` | `#065F46` | `#6EE7B7` |
| Interactive highlight | `--sg-interactive-highlight` | `#0057D9` | `#60A5FA` |
| Brand gradient | `--sg-brand-gradient` | `linear-gradient(135deg, #1E3366 0%, #0057D9 58%, #047857 100%)` | `linear-gradient(135deg, #2563EB 0%, #38BDF8 55%, #10B981 100%)` |
| Subtle blue tint | `--sg-brand-tint` | `rgba(0, 87, 217, 0.08)` | `rgba(96, 165, 250, 0.14)` |
| Subtle green tint | `--sg-brand-tint-green` | `rgba(4, 120, 87, 0.08)` | `rgba(52, 211, 153, 0.14)` |

---

## 3. Semantic Color Tokens (Light & Dark Palettes)

### Backgrounds
| Token | Light Value | Dark Value | Intended Surface |
|---|---|---|---|
| `--sg-bg-primary` | `#F8FAFC` | `#0D0F12` | Main page canvas |
| `--sg-bg-secondary` | `#F1F5F9` | `#13161B` | Secondary page/band surface |
| `--sg-bg-elevated` | `#FFFFFF` | `#1A1E25` | Solid elevated cards & panels |
| `--sg-bg-section` | `#EEF2F6` | `#161920` | Alternating content sections |
| `--sg-bg-glass` | `rgba(255, 255, 255, 0.72)` | `rgba(26, 30, 37, 0.72)` | Default glass surface |
| `--sg-bg-glass-hover` | `rgba(255, 255, 255, 0.88)` | `rgba(34, 39, 48, 0.84)` | Interactive glass hover state |
| `--sg-bg-overlay` | `rgba(15, 23, 42, 0.42)` | `rgba(5, 7, 10, 0.72)` | Modal/drawer backdrop |

### Text
| Token | Light Value | Dark Value | Intended Use |
|---|---|---|---|
| `--sg-text-primary` | `#0F172A` | `#F3F5F7` | Headings & primary copy |
| `--sg-text-secondary` | `#334155` | `#C4CBD4` | Supporting body copy |
| `--sg-text-muted` | `#475569` | `#8E98A4` | Captions, metadata, labels |
| `--sg-text-disabled` | `#64748B` | `#646E7A` | Disabled controls |
| `--sg-text-on-dark` | `#F8FAFC` | `#F3F5F7` | Text over dark surfaces/buttons |
| `--sg-text-on-light` | `#0F172A` | `#0F172A` | Text over light surfaces |
| `--sg-text-link` | `#0057D9` | `#60A5FA` | Inline links |
| `--sg-text-link-hover` | `#0046B3` | `#93C5FD` | Link hover state |

### Borders
| Token | Light Value | Dark Value |
|---|---|---|
| `--sg-border-standard` | `rgba(15, 23, 42, 0.12)` | `rgba(255, 255, 255, 0.11)` |
| `--sg-border-subtle` | `rgba(15, 23, 42, 0.07)` | `rgba(255, 255, 255, 0.06)` |
| `--sg-border-glass` | `rgba(15, 23, 42, 0.10)` | `rgba(255, 255, 255, 0.12)` |
| `--sg-border-strong` | `#768394` | `#647082` |
| `--sg-border-focus` | `#0057D9` | `#60A5FA` |
| `--sg-border-active` | `#1E3366` | `#93C5FD` |

### Semantic Status Colors
| Status | Foreground (`--sg-status-*`) | Background (`--sg-status-*-bg`) | Border (`--sg-status-*-border`) |
|---|---|---|---|
| Success (Light / Dark) | `#047857` / `#34D399` | `#ECFDF5` / `#0F2922` | `rgba(4,120,87,0.28)` / `rgba(52,211,153,0.30)` |
| Warning (Light / Dark) | `#92400E` / `#FBBF24` | `#FFFBEB` / `#261D0D` | `rgba(146,64,14,0.28)` / `rgba(251,191,36,0.30)` |
| Error (Light / Dark) | `#B91C1C` / `#F87171` | `#FEF2F2` / `#2A1215` | `rgba(185,28,28,0.28)` / `rgba(248,113,113,0.30)` |
| Info (Light / Dark) | `#0369A1` / `#38BDF8` | `#F0F9FF` / `#0E2233` | `rgba(3,105,161,0.28)` / `rgba(56,189,248,0.30)` |

---

## 4. Glassmorphism Variants

| Variant | Background Token | Border Token | Blur Token | Usage |
|---|---|---|---|---|
| Subtle Glass | `--sg-glass-subtle-bg` | `--sg-glass-subtle-border` | `10px` (`--sg-glass-subtle-blur`) | Secondary info panels |
| Standard Glass | `--sg-glass-standard-bg` | `--sg-glass-standard-border` | `14px` (`--sg-glass-standard-blur`) | Primary content cards |
| Elevated Glass | `--sg-glass-elevated-bg` | `--sg-glass-elevated-border` | `18px` (`--sg-glass-elevated-blur`) | Highlighted / active cards |
| Strong Glass | `--sg-glass-strong-bg` | `--sg-glass-strong-border` | `20px` (`--sg-glass-strong-blur`) | High-contrast panels |
| Navigation Glass | `--sg-glass-nav-bg` | `--sg-glass-nav-border` | `16px` (`--sg-glass-nav-blur`) | Sticky navbar & sidebars |
| Modal Glass | `--sg-glass-modal-bg` | `--sg-glass-modal-border` | `22px` (`--sg-glass-modal-blur`) | Dialogs, drawers & popovers |

---

## 5. Shadow & Elevation Levels

| Level | Token | Light Calibration | Dark Calibration | Intended Use |
|---|---|---|---|---|
| Level 0 | `--sg-shadow-0` | `none` | `none` | Flat surfaces |
| Level 1 | `--sg-shadow-1` | Crisp `1px`/`3px` neutral drop shadow | Deep shadow + `1px` top inner highlight (`0.04`) | Small cards, inputs |
| Level 2 | `--sg-shadow-2` | Soft `4px`–`12px` elevation | Calibrated depth + `1px` top highlight (`0.06`) | Primary & glass cards (`--sg-glass-shadow`) |
| Level 3 | `--sg-shadow-3` | Floating `10px`–`28px` elevation | Floating depth + `1px` top highlight (`0.08`) | Floating nav & card hover (`--sg-glass-hover-shadow`) |
| Level 4 | `--sg-shadow-4` | Deep `20px`–`48px` overlay shadow | Deep overlay + `1px` top highlight (`0.10`) | Modals & dialogs |

---

## 6. Typography Scale

- **Primary Sans:** `--sg-font-sans` (`'Givonic'`, fallback system sans)
- **Display:** `--sg-font-display` (`'Givonic'`, fallback system sans)
- **Monospace:** `--sg-font-mono` (`'JetBrains Mono'`, system monospace)

| Role | Size Token | Line Height | Letter Spacing |
|---|---|---|---|
| Display | `--sg-text-display-size` (`clamp(2.25rem, 4.5vw + 0.75rem, 4rem)`) | `1.08` (`--sg-leading-display`) | `-0.03em` |
| Main Heading (`h1`) | `--sg-text-h1-size` (`clamp(1.875rem, 3vw + 0.75rem, 3rem)`) | `1.15` (`--sg-leading-h1`) | `-0.025em` |
| Section Heading (`h2`) | `--sg-text-h2-size` (`clamp(1.5rem, 2vw + 0.75rem, 2.25rem)`) | `1.22` (`--sg-leading-h2`) | `-0.02em` |
| Subheading (`h3`) | `--sg-text-h3-size` (`clamp(1.25rem, 1vw + 0.875rem, 1.5rem)`) | `1.3` (`--sg-leading-h3`) | `-0.015em` |
| Body | `--sg-text-body-size` (`1rem` / `16px`) | `1.625` (`--sg-leading-body`) | `0em` |
| Small Body | `--sg-text-body-sm-size` (`0.875rem` / `14px`) | `1.55` (`--sg-leading-body-sm`) | `0em` |
| Caption | `--sg-text-caption-size` (`0.75rem` / `12px`) | `1.4` (`--sg-leading-caption`) | `0.01em` |
| Label | `--sg-text-label-size` (`0.75rem` / `12px`) | `1.33` (`--sg-leading-label`) | `0.06em` |
| Button | `--sg-text-button-size` (`0.9375rem` / `15px`) | `1.2` (`--sg-leading-button`) | `0.005em` |
| Navigation | `--sg-text-nav-size` (`0.875rem` / `14px`) | `1.25` (`--sg-leading-nav`) | `0.01em` |

---

## 7. Spacing, Layout, Radius & Motion

- **Spacing Scale (`4px` base):** `--sg-space-1` (`4px`) through `--sg-space-24` (`96px`), with semantic aliases `--sg-space-xs` (`8px`), `--sg-space-sm` (`16px`), `--sg-space-md` (`24px`), `--sg-space-lg` (`40px`), `--sg-space-xl` (`64px`), section vertical spacing (`--sg-space-section-sm`, `--sg-space-section`, `--sg-space-section-lg`), and container/card padding (`--sg-space-container-x`, `--sg-space-card-pad`).
- **Layout Widths:** `--sg-container-narrow` (`768px`), `--sg-container-std` (`1152px`), `--sg-container-max` (`1280px`), `--sg-container-wide` (`1440px`), `--sg-navbar-height` (`72px`), `--sg-sidebar-width` (`280px`), `--sg-mobile-pad-x` (`16px`).
- **Border Radius:** Scale `--sg-radius-xs` (`6px`), `--sg-radius-sm` (`8px`), `--sg-radius-md` (`12px`), `--sg-radius-lg` (`16px`), `--sg-radius-xl` (`20px`), `--sg-radius-2xl` (`24px`), `--sg-radius-pill` (`9999px`). Component tokens: `--sg-radius-card` (`16px`), `--sg-radius-button` (`12px`), `--sg-radius-input` (`12px`), `--sg-radius-modal` (`20px`).
- **Motion:** `--sg-duration-fast` (`150ms`), `--sg-duration-standard` (`240ms`), `--sg-duration-slow` (`400ms`), paired with `--sg-ease-standard`, `--sg-ease-in-out`, `--sg-ease-spring`, component transitions (`--sg-transition-card`, `--sg-transition-button`, `--sg-transition-nav`, `--sg-transition-modal`), and `@media (prefers-reduced-motion: reduce)` overrides.

---

## 8. Responsive Breakpoints

Aligned 1:1 with Tailwind CSS v4 breakpoints (no competing custom breakpoints):

| Tier | Token | Min Width | Tailwind Prefix |
|---|---|---|---|
| Mobile (large) | `--sg-bp-mobile` | `640px` | `sm:` |
| Tablet | `--sg-bp-tablet` | `768px` | `md:` |
| Laptop | `--sg-bp-laptop` | `1024px` | `lg:` |
| Desktop | `--sg-bp-desktop` | `1280px` | `xl:` |
| Large Desktop | `--sg-bp-desktop-lg` | `1536px` | `2xl:` |

---

## 9. Usage Examples

### Using Tailwind CSS v4 `@theme` Utilities
```jsx
<section className="bg-sg-bg-primary text-sg-text-primary font-sg-sans">
  <div className="bg-sg-bg-elevated border border-sg-border rounded-sg-card shadow-sg-2 p-6">
    <h2 className="text-sg-text-primary">Card Heading</h2>
    <p className="text-sg-text-secondary">Supporting description with AA+ contrast.</p>
  </div>
</section>
```

### Using Semantic CSS Variables (Glassmorphism & Transitions)
```css
.sg-glass-card {
  background: var(--sg-glass-standard-bg);
  border: 1px solid var(--sg-glass-standard-border);
  backdrop-filter: blur(var(--sg-glass-standard-blur));
  -webkit-backdrop-filter: blur(var(--sg-glass-standard-blur));
  border-radius: var(--sg-radius-card);
  box-shadow: var(--sg-glass-shadow);
  padding: var(--sg-space-card-pad);
  transition: var(--sg-transition-card);
}
```
