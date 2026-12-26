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

(keep your existing "Design rules" and "How to explain your work to me" sections)

## Development rules (read before writing any code)

- Version 1 is JavaScript, one Home screen, and forms in React Native's Modal.
  Do not add Expo Router or TypeScript yet, even though AGENTS.md mentions them.
- Folders are vertical slices (one folder per feature):
  - src/features/<name> holds everything for one feature: components, screens,
    utils, constants. The features are expenses, home and budget (budget comes
    later).
  - src/shared holds components, theme and utils that know nothing about one
    feature.
  - src/sandbox stays where it is.
  - To place a file, ask: "Does it know about one feature?" Yes: that feature.
    No: shared.
- Import rules:
  - Each feature has an index.js, its front door. Code outside the feature imports
    only from that index.js. Files inside the feature never import their own
    index.js.
  - shared never imports from features. expenses and budget never import from each
    other. home may use other features through their index.js.
  - src/sandbox is the one exception: it may import any file directly.
- Order of work: tokens, then component, then sandbox, then screen.
- Every component has an entry in src/sandbox/stories.js showing all its states.
  No entry means the component is not finished.
- Screens are built only from finished components: the same feature's components,
  src/shared/components or, for home, another feature's index.js. If a piece is
  missing, stop and say so. Never draw a one-off copy inside a screen.
- The approved design is in docs/design. Start with its README.md. Pictures show
  how it looks. The .dc.html files show the exact token names and states.
  They are for reading only: never import them or copy their HTML into the app.
- If a picture and a .dc.html file disagree, stop and ask me.
- src/shared/theme/theme.js is the only place where colours and sizes are raw values.
- One small step at a time. After each step the app must still open.

## How to explain your work to me

- I am learning. Explain each decision in simple words, without jargon.
- Before changing more than one file, show a short plan and wait for my OK.
- End with: what changed, why, and how I can check it.
