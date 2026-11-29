
---
name: init
description: Orchestrate the complete TypeScript project setup and CI/CD automation process.
---

# Project Initialization Orchestrator

## Objective
Coordinate all project automation commands in the correct order.

## Commands
Execute the following commands sequentially:

1. `git-init`
   - Verify the Git repository and working tree.

2. `create-project`
   - Create and configure the TypeScript Hello World application.

3. `create-build`
   - Configure TypeScript compilation, npm scripts, and Vitest.

4. `create-actions`
   - Create the GitHub Actions CI workflow for Windows, Linux, and macOS.

5. `check`
   - Verify the complete project and run all available checks.

## Execution Rules
- Execute commands in the specified order.
- Check the result of each command before continuing.
- Stop if a critical operation fails.
- Do not overwrite existing files without inspecting them.
- Do not delete user source files.
- Do not rewrite Git history.
- Do not expose secrets or credentials.
- Make repeated execution safe.

## Expected Result
A complete TypeScript project with:
- Git repository.
- Hello World application.
- Automated unit tests.
- Build configuration.
- GitHub Actions CI workflow.
- Verification report.

## Error Handling
If a command fails:
1. Stop the orchestration process.
2. Identify the failed command.
3. Explain the error.
4. Suggest a safe correction.
5. Resume only after the problem is resolved.
