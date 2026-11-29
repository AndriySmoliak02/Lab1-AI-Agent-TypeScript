
---
name: build-and-test
description: Configure TypeScript compilation, npm scripts, and automated unit testing with Vitest.
---

# Build and Test Skill

## When to Use
Use this skill when configuring the project build process or automated tests.

## Inputs
- package.json.
- tsconfig.json.
- TypeScript source files.
- Unit test files.

## Procedure
1. Check the installed TypeScript and Vitest versions.
2. Configure the TypeScript compiler.
3. Configure npm scripts:
   - `npm run build`
   - `npm test`
   - `npm run check`
4. Create or update Vitest configuration.
5. Run the TypeScript build.
6. Run all unit tests.
7. Report the results.

## Outputs
- Working TypeScript build configuration.
- npm scripts.
- Vitest configuration.
- Automated test results.

## Verification
- Run `npm run build`.
- Run `npm test`.
- Run `npm run check`.
- Confirm that all tests pass.
- Confirm that generated files in `dist` are not executed as tests.

## Error Handling
If compilation fails, inspect the TypeScript configuration.
If tests fail, identify the failing test and explain the reason.
Never report success when a command has failed.
