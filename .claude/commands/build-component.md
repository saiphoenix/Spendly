---
description: Build one design-system component and show it in the sandbox
---

Context: Spendly. Rules are in CLAUDE.md. The approved design is in docs/design;
start with its README.md.
Agenda: Use the component-builder agent to build $ARGUMENTS.
Tell it which file in docs/design/components to read.
When it reports back, use the code-reviewer agent on the files it changed.
If the reviewer finds problems, send them back to component-builder once.
Success criteria: the component is in the sandbox with every state from the
design, and the reviewer says "Ready to save". Then stop and tell me what to
check on my phone. Do not commit until I say OK.
