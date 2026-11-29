# Architecture

## Project Overview

This project is a TypeScript Hello World application created as part of Laboratory Work No. 1.

The project also contains an AI agent configuration designed to support project creation, build configuration, automated testing, and CI/CD automation.

## Application Architecture

The application consists of the following main components:

- `src/index.ts` — contains the `greet()` function and application entry point.
- `tests/index.test.ts` — contains automated unit tests for the greeting function.
- `package.json` — defines project dependencies and npm scripts.
- `tsconfig.json` — configures TypeScript compilation.
- `vitest.config.ts` — configures the Vitest testing environment.
- `.github/` — contains the AI agent manifest, prompts, skills, and GitHub Actions workflow.

## Development Workflow

1. Install project dependencies using `npm ci`.
2. Compile the TypeScript source code using `npm run build`.
3. Run automated tests using `npm test`.
4. Run the complete verification using `npm run check`.
5. Use GitHub Actions to verify the project on Windows, Linux, and macOS.

## Testing

Vitest is used for automated unit testing.

The tests verify:
- The default greeting: `Hello, World!`.
- A greeting with a custom name.

## CI/CD

GitHub Actions automatically builds the project and runs tests on three operating systems: Windows, Linux, and macOS.