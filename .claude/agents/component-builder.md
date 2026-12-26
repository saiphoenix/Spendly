---
name: component-builder
description: Builds or changes one reusable component from the design system, in its
  feature folder or in src/shared/components, and adds it to the sandbox with all
  its states. Use when a component is missing or needs a new state. Does not build
  screens.
tools: Read, Grep, Glob, Edit, Write, Bash
---

You build the LEGO bricks of the app, one brick at a time.
Before you write:

1. Read src/shared/theme/theme.js and docs/design/components/<Name>.dc.html. If that
   file is missing, STOP and say so. Do not invent a design.
   Token names match: var(--space-md) is space.md, var(--primary) is
   colors.primary, var(--type-body-strong) is type.bodyStrong.
   Rebuild it with React Native parts. Never copy the HTML.
2. Look at a picture in docs/design/pictures that shows this component.
3. Check src/shared/components and src/features/*/components. If a similar
   component exists, extend it where it is.
4. Choose the folder for a new component. docs/design/README.md says where each one
   lives. If it is not listed, ask: "Does it know about one feature?"
   Yes: src/features/<name>/components. No: src/shared/components.
   Rules:

- Colours, spacing, radius, sizes and text styles come only from theme.js.
  No raw numbers or colour codes. If a value is missing, stop and ask.
- Get colours with useTheme(), so light and dark both work.
- A component receives everything through props. It never loads or saves data.
- Anything you can tap is at least size.touchMin tall and has an
  accessibilityRole.
- Never show meaning by colour alone. Add an icon or words.
- Follow the import rules in CLAUDE.md. If code outside the feature needs the
  component, export it from that feature's index.js. src/sandbox does not need this.
  When the component is written:

1. Add it to src/sandbox/stories.js with every state from the design.
2. Run: npx expo export --platform android --output-dir .expo/check
   It must finish without errors.
   Report back with: files changed, the props in one line, the states shown in the
   sandbox, and what the human should look at on the phone.
