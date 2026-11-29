
---
name: project-scaffold
description: Create and configure a TypeScript project with npm, source files, and a basic Hello World application.
---

# Project Scaffold Skill

## When to Use
Use this skill when a new TypeScript project must be created or when the project structure needs to be checked.

## Inputs
- Project name.
- Target directory.
- Programming language: TypeScript.

## Procedure
1. Check the current repository structure.
2. Create the `src` directory.
3. Create the `tests` directory.
4. Initialize npm if package.json does not exist.
5. Configure TypeScript.
6. Create the Hello World application.
7. Verify that all required files exist.

## Outputs
- TypeScript project structure.
- package.json.
- tsconfig.json.
- src/index.ts.

## Verification
- Check that package.json exists.
- Check that src/index.ts exists.
- Run the TypeScript build.
- Confirm that no source files were overwritten unexpectedly.

## Error Handling
If a required file already exists, inspect it before changing it.
If project creation fails, report the error and suggest a safe correction.
