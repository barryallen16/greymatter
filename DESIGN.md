---
name: Grey Matter — Newsroom Wire Desk
description: High-contrast slate-charcoal daily study and job-search cockpit with 1px hairline grids and action-only teal.
colors:
  desk-bg: "#12151A"
  desk-bar: "#161A21"
  desk-pulse: "#151920"
  desk-card: "#1A1F27"
  desk-hover: "#202630"
  desk-border: "#262C36"
  desk-border-strong: "#38414F"
  desk-text: "#F1F5F9"
  desk-muted: "#94A3B8"
  desk-dim: "#8E9DB2"
  desk-teal: "#14B8A6"
  desk-teal-hover: "#0D9488"
  desk-amber: "#E59922"
  desk-red: "#EF4444"
typography:
  display:
    fontFamily: "GeistPixel, Geist, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.desk-teal}"
    textColor: "{colors.desk-bg}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.desk-teal-hover}"
  button-secondary:
    backgroundColor: "{colors.desk-bar}"
    textColor: "{colors.desk-text}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "44px"
  desk-card:
    backgroundColor: "{colors.desk-card}"
    textColor: "{colors.desk-text}"
    rounded: "{rounded.none}"
    padding: "24px"
---

# Grey Matter Design System

## Overview

Grey Matter uses the **Newsroom Wire Desk** visual system across all six surfaces (`/`, `/roadmaps/`, `/tracker/`, `/jobs/`, `/docs/`, `/archive/`).
It pairs deep slate-charcoal grounds with crisp 1px hairline rules, tabular monospace metrics, and a single saturated teal reserved strictly for primary actions and live status.

## Colors

- **Grounds:** `#12151A` (`desk-bg`) base canvas, `#161A21` (`desk-bar`) navigation and directory cells, `#151920` (`desk-pulse`) live status strip, `#1A1F27` (`desk-card`) elevated work panels.
- **Rules:** `#262C36` (`desk-border`) 1px structural dividers, `#38414F` (`desk-borderStrong`) interactive hover borders.
- **Ink:** `#F1F5F9` (`desk-text`) primary text, `#94A3B8` (`desk-muted`) secondary copy, `#8E9DB2` (`desk-dim`) metadata (WCAG AA compliant >=4.5:1 on all grounds).
- **Accent & Semantic:** `#14B8A6` (`desk-teal`) primary actions and live counts; `#E59922` (`desk-amber`) due follow-ups and local-only warnings; `#EF4444` (`desk-red`) destructive/rejected states.

## Typography

- **Display:** `GeistPixel` (`pixel`) for top-level page headings and brand mark.
- **UI & Body:** `Geist` (`font-sans`) for all body copy, card titles, and controls.
- **Data & Metrics:** `Geist Mono` (`mono`) with `font-variant-numeric: tabular-nums` for counts, dates, and status tags.

## Layout

- Persistent `56px` (`h-14`) sticky top navigation bar with horizontal scroll on mobile and `44px` minimum tap targets.
- `/` opens with a 4-column Today's Pulse strip, an asymmetric 7:5 hero + Recent Pipeline row, and a 3-column `1px` hairline-divided 6-surface directory grid.
- All multi-column grids collapse cleanly to single-column on narrow viewports with zero horizontal overflow.

## Elevation & Depth

- Depth is communicated exclusively through surface value stepping (`#12151A` -> `#161A21` -> `#1A1F27`) and `1px` `#262C36` borders.
- No drop shadows, no backdrop-blur glassmorphism, no neon glows.

## Shapes

- Sharp `0px` corners across buttons, cards, inputs, and badges to match the Newsroom Wire Desk grid.

## Components

- **Primary CTA:** `#14B8A6` fill, `#12151A` bold label, `44px` minimum height, `#0D9488` hover.
- **Inputs & Selects:** `#12151A` background, `1px solid #262C36`, `16px` font size on mobile to prevent iOS zoom, `#14B8A6` focus border.
- **Browser Surfaces:** Custom `::selection`, `caret-color: #14B8A6`, `:focus-visible` `2px solid #14B8A6` outline, and `prefers-reduced-motion` guard in `static/css/input.css`.

## Do's and Don'ts

- **Do** keep `#14B8A6` reserved for primary actions and live operational status.
- **Do** verify every contrast change and rebuild `static/css/tailwind.css` via `npm run build:css` (removing `node_modules/` afterward).
- **Don't** add kickers/eyebrows above headings, emojis in UI, or `cdn.tailwindcss.com`.
