---
name: StaffDesk
description: "A cobalt light workspace for staff assignments and leave decisions."
colors:
  ink: "#141b2d"
  muted: "#536078"
  brand: "#3155d9"
  brand-strong: "#2442b8"
  brand-soft: "#edf2ff"
  navigation: "#f8fafe"
  navigation-text: "#536078"
  navigation-rule: "#e2e7f0"
  navigation-active: "#edf2ff"
  navigation-focus: "#3155d9"
  canvas: "#f4f6fb"
  surface: "#ffffff"
  surface-hover: "#f5f7fd"
  line: "#e2e7f0"
  input-line: "#8290aa"
  focus: "#3155d9"
  success: "#2442b8"
  success-bg: "#edf2ff"
  warning: "#775210"
  warning-bg: "#fff3d8"
  danger: "#932947"
  danger-bg: "#fcecf1"
  scrim: "rgb(20 27 45 / 38%)"
typography:
  headline:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-.035em"
  title:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 650
    lineHeight: 1.5
  body:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 650
    lineHeight: 1.5
  action:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: ".9375rem"
    fontWeight: 650
    lineHeight: 1.35
  status:
    fontFamily: "Segoe UI, system-ui, sans-serif"
    fontSize: ".8125rem"
    fontWeight: 650
    lineHeight: 1.4
rounded:
  surface: "8px"
  card: "12px"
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
    rounded: "{rounded.card}"
    padding: "1.5rem"
    width: "min(100%, 27rem)"
  confirmation-dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.5rem"
    width: "min(calc(100% - 2rem), 26rem)"
---

# Design System: StaffDesk

## Overview

StaffDesk is a light workspace for employee leave and staff administration. The slate text, cobalt actions, cool gray canvas, and compact navigation keep requests and decisions easy to find.

## Colors

Use cobalt for primary actions and keyboard focus. Use soft cobalt for the selected record and current navigation. White cards sit on a cool gray canvas with fine dividers. Pair Pending with amber, Approved with blue, and Declined with rose. Each status has a written label.

## Typography

Use Segoe UI with system sans-serif fallbacks. Page and authentication titles are 28–32 px and bold. Panel headings are 18–19 px and semibold. Body text is 14–16 px. Dates, durations, and secondary labels are 13 px, with tabular numerals for dates and durations.

## Layout

Use the 4 px spacing grid. Align the page title and primary action. Cap workspace content at 75rem. At 70rem and wider, put the request table and selected details on one bordered surface with a vertical divider. Mark the selected record with a cobalt edge and tint. When space is tighter, use a full-width list and open details on the dedicated route. At 48rem and below, the 13rem rail becomes top navigation. At 36rem and below, place dates and duration beneath the record title and keep the status visible beside the title.

## Elevation & Depth

Group related information on white surfaces with one-pixel borders. Use a subtle cool tint for table headers, the leave schedule, and recorded decisions. Give the reason for leave its own heading and separate the actions with a divider. Use a dim slate backdrop for confirmations.

## Shapes

Use 12 px corners for cards and dialogs. Controls and status labels use 8 px corners.

## Components

Use a filled cobalt button for the main action and outlined buttons for alternatives. Confirm destructive actions in a native dialog with Cancel first and a filled rose action. Keep tap targets at least 44 px. Draw a visible focus outline for fields and links. Place date errors next to the end date. Keep feedback motion brief and respect reduced-motion preferences.

## Do's and Don'ts

- Keep the next permitted action easy to find.
- Keep the selected row and its details in view on wide screens.
- Keep dates, duration, and status visible at narrow widths.
- Avoid gradients, decorative shadows, and containers that interrupt record scanning.
