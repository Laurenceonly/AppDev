---
name: StaffDesk
description: "A premium workspace in the Paco amber and brown palette."
colors:
  paco-50: "#fcf9ee"
  paco-100: "#f7edce"
  paco-200: "#eed999"
  paco-300: "#e5c164"
  paco-400: "#dfab40"
  paco-500: "#d68e2a"
  paco-600: "#bd6d22"
  paco-700: "#9e501f"
  paco-800: "#813f1f"
  paco-900: "#6a351d"
  paco-950: "#3e1b0c"
  ink: "#3e1b0c"
  muted: "#6a351d"
  brand: "#9e501f"
  brand-strong: "#813f1f"
  brand-soft: "#f7edce"
  navigation: "#fcf9ee"
  navigation-text: "#813f1f"
  navigation-rule: "#eed999"
  navigation-active: "#f7edce"
  navigation-focus: "#9e501f"
  canvas: "#fcf9ee"
  surface: "#fffdf9"
  surface-hover: "#fcf9ee"
  line: "#f7edce"
  input-line: "#bd6d22"
  focus: "#9e501f"
  success: "#28614b"
  success-bg: "#e9f4ed"
  warning: "#6a351d"
  warning-bg: "#f7edce"
  danger: "#9b3540"
  danger-bg: "#fcebed"
  scrim: "rgb(62 27 12 / 42%)"
typography:
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.035em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.5
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 650
    lineHeight: 1.5
  action:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 650
    lineHeight: 1.35
  status:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: ".8125rem"
    fontWeight: 650
    lineHeight: 1.4
  small:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: ".875rem"
    fontWeight: 400
    lineHeight: 1.5
  brand:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 720
    lineHeight: 1.25
  section:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 650
    lineHeight: 1.35
  stat:
    fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.1
rounded:
  surface: "10px"
  card: "16px"
spacing:
  space-1: ".25rem"
  space-2: ".5rem"
  space-3: ".75rem"
  space-4: "1rem"
  space-5: "1.25rem"
  space-6: "1.5rem"
  space-8: "2rem"
  space-10: "2.5rem"
  space-12: "3rem"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.surface}"
    typography: "{typography.action}"
    rounded: "{rounded.surface}"
    padding: ".5rem 1rem"
  button-primary-hover:
    backgroundColor: "{colors.brand-strong}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.surface}"
    padding: ".5rem 1rem"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.brand}"
    typography: "{typography.action}"
    rounded: "{rounded.surface}"
    padding: ".5rem 1rem"
  button-danger:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
    typography: "{typography.action}"
    rounded: "{rounded.surface}"
    padding: ".5rem 1rem"
  text-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
    padding: ".5rem .75rem"
  workspace-navigation:
    backgroundColor: "{colors.navigation}"
    textColor: "{colors.navigation-text}"
    padding: "1.25rem .75rem 1rem"
    width: "13rem"
  workspace-navigation-current:
    backgroundColor: "{colors.navigation-active}"
    textColor: "{colors.brand-strong}"
    rounded: "{rounded.surface}"
  status-pending:
    backgroundColor: "{colors.warning-bg}"
    textColor: "{colors.warning}"
    typography: "{typography.status}"
    rounded: "{rounded.surface}"
    padding: ".25rem .5rem"
  status-approved:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success}"
    typography: "{typography.status}"
    rounded: "{rounded.surface}"
    padding: ".25rem .5rem"
  status-declined:
    backgroundColor: "{colors.danger-bg}"
    textColor: "{colors.danger}"
    typography: "{typography.status}"
    rounded: "{rounded.surface}"
    padding: ".25rem .5rem"
  record-sheet:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
  authentication-panel:
    backgroundColor: "{colors.surface}"
    rounded: "24px"
    width: "min(100%, 68rem)"
  confirmation-dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
    width: "min(calc(100% - 2rem), 26rem)"
---

# Design System: StaffDesk

## Overview

StaffDesk is a premium light workspace for employee leave and staff administration. Warm neutral surfaces, charcoal text, and restrained amber actions create a composed interface while keeping records and decisions easy to scan. Use the supplied transparent S logo in authentication, workspace navigation, and browser/app icons. The authentication brand panel shows the supplied office desk photo in full color without overlay copy.

## Colors

Use Paco 700 for primary actions, links, and keyboard focus; use Paco 800 for hover states. Use Paco 50 and 100 for the canvas, navigation, and selection. Use the middle amber tones for small emphasis and brand details, with Paco 900 and 950 for readable text. Warm white cards sit on the ivory canvas with fine dividers. Pair Pending with Paco 900 on Paco 100, Approved with green, and Declined with rose. Each status has a written label.

## Typography

Use the Apple system font stack with Segoe UI and system sans-serif fallbacks in the workspace. Authentication uses locally installed Arial to match the supplied reference's compact sans-serif hierarchy; use a small bold heading, 13 px supporting copy, and restrained placeholders. Page titles are 28–32 px and bold. Panel headings are 18–19 px and semibold. Body text is 14–16 px. Dates, durations, and secondary labels are 13 px, with tabular numerals for dates and durations.

## Layout

Use the 4 px spacing grid. Align the page title and primary action. Cap workspace content at 75rem. Authentication uses a roomy split white form and full-color desk photo on desktop with a 90vw card capped at 88rem; stack the photo above the form at 48rem and below. Keep the form column at 20rem maximum on desktop. At 70rem and wider, put the request table and selected details on one bordered surface with a vertical divider. Mark the selected record with an amber tint. When space is tighter, use a full-width list and open details on the dedicated route. At 48rem and below, the 13rem rail becomes a compact header with a menu button and accessible navigation panel. At 36rem and below, place dates and duration beneath the record title and keep the status visible beside the title.

## Elevation & Depth

Group related information on warm white surfaces with one-pixel borders. Use a subtle warm tint for table headers, the leave schedule, and recorded decisions. Give the reason for leave its own heading and separate the actions with a divider. Use a dim slate backdrop for confirmations.

## Shapes

Use 16 px corners for cards and dialogs. Controls and status labels use 10 px corners.

## Components

Use a filled amber button for the main action and outlined buttons for alternatives. Confirm destructive actions in a native dialog with Cancel first and a filled rose action. Keep tap targets at least 44 px. Draw a visible focus outline for fields and links. Place date errors next to the end date. Keep feedback motion brief and respect reduced-motion preferences.

## Do's and Don'ts

- Keep the next permitted action easy to find.
- Keep the selected row and its details in view on wide screens.
- Keep dates, duration, and status visible at narrow widths.
- Avoid gradients, decorative shadows, and containers that interrupt record scanning.
