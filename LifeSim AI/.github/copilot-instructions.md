- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Clarify Project Requirements

- [x] Scaffold the Project
  - Use '.' as the working directory and scaffold with the chosen projectType. If no generator exists, create the structure manually.

- [x] Customize the Project
  - Plan modifications based on requirements and apply them. Skip only for trivial hello-worlds.

- [x] Install Required Extensions
  - Install only extensions specified by get_project_setup_info; otherwise mark as not needed.

- [x] Compile the Project
  - Install missing dependencies, run diagnostics/build, resolve issues, and check any repo docs for guidance.

- [x] Create and Run Task
  - Create a tasks.json entry if the project needs it per VS Code guidance; otherwise note that no task is needed.

- [ ] Launch the Project
  - Prompt before launching in debug mode; launch only if confirmed.

- [ ] Ensure Documentation is Complete
  - Confirm README and this file are present and current.

Execution Guidelines
- Use a todo tracker if available and update after each step.
- Keep communication concise; if a step is skipped, state it briefly.
- Use '.' as the working directory and avoid unnecessary folders.
- Only install required extensions; avoid extra media or links unless requested.
- Features must be purposeful; ask for clarification when uncertain.
- Completion means: project scaffolded and compiled, this file exists, README is current, and debug/launch instructions are provided.
