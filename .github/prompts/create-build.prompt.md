
---
name: create-build
description: Configure TypeScript build scripts and Vitest automated testing.
---

# Create Build and Test Configuration

## Objective
Configure a reliable build and automated testing process.

## Instructions
1. Inspect package.json and tsconfig.json.
2. Verify that TypeScript and Vitest are installed.
3. Configure the following npm scripts:
   - `build`: compile TypeScript.
   - `test`: run Vitest tests.
   - `test:watch`: run tests in watch mode.
   - `check`: run build and tests.
4. Configure Vitest to discover only files matching `tests/**/*.test.ts`.
5. Exclude generated files in dist from testing.
6. Preserve existing source code.
7. Do not report success before verification.

## Verification
Run:
- `npm run build`
- `npm test`
- `npm run check`

## Expected Result
The TypeScript project builds successfully and all unit tests pass.

## Error Handling
Inspect compiler and test errors.
Explain the cause and propose a safe correction.
