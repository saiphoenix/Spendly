@AGENTS.md

## Design rules (read before any design or UI task)

Product: Spendly, an expense tracker for students in India. Money in ₹, Indian
number style (₹1,20,000). Plan: docs/planning/spendly-v1-plan.pdf.
Design: "Spendly app design" artifact (20 screens, light and dark, 11 components).

- Design comes before code. Don't write screen code until the
  "design done" checklist passes.
- Use only design tokens: colours, spacing (4, 8, 12, 16, 24, 32, 48),
  radius, type styles, shadows. No raw numbers or colour codes in screens.
- One main colour. Light and dark versions of every colour.
- Text contrast at least 4.5:1. Touch targets at least 44pt.
- Never show meaning by colour alone (for example, over budget = text + icon).
- Reuse the existing components before making a new one.
- Add no features that are not in the plan. Ask first.

## How to explain your work to me

- I am learning. Explain each decision in simple words, without jargon.
- Before changing more than one file, show a short plan and wait for my OK.
- End with: what changed, why, and how I can check it.
