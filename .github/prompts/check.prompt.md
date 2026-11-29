
---
name: check
description: Validate the TypeScript project, build process, tests, and CI configuration.
---

# Project Verification

## Objective
Perform a complete verification of the project.

## Instructions
1. Inspect the repository structure.
2. Check that the AI agent manifest exists.
3. Check that all three Skills exist.
4. Check that all five individual commands and the init orchestrator exist.
5. Verify package.json and TypeScript configuration.
6. Verify the Hello World application.
7. Verify the Vitest configuration and test files.
8. Verify the GitHub Actions workflow.
9. Check that the workflow includes Windows, Linux, and macOS.
10. Check that no secrets are stored in the repository.
11. Run `npm run check`.
12. Report all results accurately.

## Expected Result
A verification report containing:
- Project structure status.
- Agent and Skills status.
- Commands status.
- Build result.
- Unit test result.
- CI workflow status.
- Detected problems.

## Error Handling
If any check fails, identify the problem and suggest a safe correction.
Never report an unverified result as successful.
