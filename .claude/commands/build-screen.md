---
description: Plan, build and review one screen, using the agents in order
---

Context: Spendly. Rules are in CLAUDE.md. The approved design is in docs/design;
start with its README.md.
Agenda: Build the $ARGUMENTS screen. Do these in order, and wait for each report
before you start the next step:

1. planning-agent: make the plan. Show it to me and wait for my OK.
2. component-builder: build missing components, one at a time.
3. screen-builder: build the screen from its design.
4. code-reviewer: check everything that changed.
5. If there are problems, send them to the agent that wrote that file, once.
   Success criteria: every state of the screen opens in the sandbox in light and
   dark, and the reviewer says "Ready to save". End with: what changed, why, and how
   I can check it on my phone. Do not commit until I say OK.
