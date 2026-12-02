---
name: "CampusConnect Design System"
description: "A clean, modern, light-mode academic event discovery and registration system built on an 8px grid with Electric Violet accents."
---

## Overview

CampusConnect is a modern, clean web application for university students to discover campus events, inspect session details, and manage their event registrations. The interface feels welcoming, organized, and effortlessly scannable—balancing vibrant campus energy with crisp academic clarity.

The visual direction pairs a bright Light Slate canvas (`#F8FAFC`) and crisp white card surfaces (`#FFFFFF`) with Dark Navy (`#111827`) typography and an Electric Violet (`#6D5EF8`) primary brand color. Subtle hairline borders and soft ambient shadows create clear hierarchy without visual clutter.

## Colors

The color system preserves the exact CampusConnect brand and semantic palette in light mode, using tonal surface containers and high-contrast text pairings for effortless legibility.

- **Primary (`#6D5EF8`):** Electric Violet reserved for primary actions, active navigation states, and selected filter chips.
- **Background (`#F8FAFC`) & Surface (`#FFFFFF`):** Light Slate page canvas paired with pure white elevated cards and navigation bars.
- **Text (`#111827` & `#475569`):** Dark Navy for headings and primary content; Slate for secondary metadata, dates, and locations.
- **Semantic Status (`#10B981` & `#F97360`):** Emerald Green exclusively for confirmed registrations and success states; Coral for capacity warnings and full-event alerts.

```yaml
colors:
  primary: "#6D5EF8"
  on-primary: "#FFFFFF"
  primary-hover: "#5543DF"
  primary-container: "#F3EEFF"
  on-primary-container: "#2600A1"
  background: "#F8FAFC"
  on-background: "#111827"
  surface: "#FFFFFF"
  on-surface: "#111827"
  surface-container-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  on-surface-variant: "#475569"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  success: "#10B981"
  on-success: "#062E22"
  success-container: "#ECFDF5"
  on-success-container: "#065F46"
  danger: "#F97360"
  on-danger: "#3B0A04"
  danger-container: "#FFF1EE"
  on-danger-container: "#9A2B1D"
```

## Typography

CampusConnect uses **Alata** for geometric, approachable display and section headings paired with **Instrument Sans** for crisp, legible UI labels and body copy, and **Source Code Pro** for monospace identifiers or capacity figures where needed.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The layout follows a **Fixed-Max-Width Grid** (`1200px` max container width) on desktop, collapsing smoothly to a **Fluid Grid** on tablet and mobile viewports. All spacing adheres strictly to an **8px grid** (`8px`, `16px`, `24px`, `32px`), with `4px` reserved for tight icon-to-label micro-gaps.

On desktop (`>= 1024px`), event catalogs use a 3-column grid with `24px` gutters. On tablet (`>= 640px`), grids reflow to 2 columns, and on mobile (`< 640px`), they stack into a single column with `16px` page margins.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on clean **tonal surface separation** and **low-contrast hairline outlines** (`1px solid #E2E8F0`) rather than heavy drop shadows. Primary cards sit on pure white (`#FFFFFF`) over the Light Slate (`#F8FAFC`) canvas, using subtle ambient shadows (`0 1px 3px rgba(17, 24, 39, 0.06)`) on interactive cards and slightly lifted shadows on hover.

## Shapes

Corner radii communicate clear interactive hierarchy: **12px** (`rounded-card` / `rounded-lg`) for all event cards, confirmation panels, and content containers; **8px** (`rounded-DEFAULT` / `rounded-button`) for buttons, inputs, and search bars; and full pill (`9999px`) for category filter chips, status badges, and the student email pill.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp, responsive, and unobtrusive. Button hover states, filter chip selections, and card border highlights transition quickly (`150ms ease-out`) without layout-shifting animations.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

CampusConnect speaks in a **friendly, direct, and student-centric** voice. Copy is concise and action-oriented:

- **Capitalisation:** Title Case for navigation links, button labels, and event titles; sentence case for descriptions and confirmation messages.
- **Action Labels:** Use clear verb phrases (`Register Now`, `View Details →`, `Go to My Registrations`).
- **Dates & Capacity:** Format dates concisely (`Apr 12, 2025` or `12 Nov`) and capacity with explicit remaining counts (`8 seats left`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
