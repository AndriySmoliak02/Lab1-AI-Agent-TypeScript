# Laboratory Work No. 1 — AI Agent and CI/CD Automation

## Student Information

- **Student:** Смоляк Андрій Володимирович
- **Group:** КІ-403
- **Variant:** 18 (table variant 6)
- **Technology:** TypeScript
- **Package manager:** npm
- **Testing framework:** Vitest

## Project Description

This project demonstrates an AI agent designed to automate TypeScript project development and CI/CD configuration.

The agent provides instructions for project scaffolding, build and test configuration, and GitHub Actions workflow creation.

## Technologies

- Node.js 24
- TypeScript
- npm
- Vitest
- Git
- GitHub Actions

## Application

The application implements a simple greeting function:

`greet(name)`

It returns a greeting for the specified name. If no name is provided, it uses `World` by default.

## Available Commands

| Command | Purpose |
|---|---|
| git-init | Initialize and verify Git |
| create-project | Create TypeScript project |
| create-build | Configure build and tests |
| create-actions | Configure GitHub Actions |
| check | Verify project |
| init | Run the complete setup sequence |

## Agent Skills

1. project-scaffold
2. build-and-test
3. github-actions

## Installation

```bash
npm ci
```

## Running the Application

```bash
npm run build
npm start
```

## Running Tests

```bash
npm test
```

## Complete Verification

```bash
npm run check
```

## CI/CD

GitHub Actions is configured to run build and unit tests on:

- Ubuntu
- Windows
- macOS

## Repository Structure

The `.github` directory contains the agent manifest, prompts, skills, and CI workflow.

The `src` directory contains the application source code.

The `tests` directory contains automated unit tests.

The `docs` directory contains project documentation.
## Laboratory Work Status

- [x] TypeScript application created
- [x] Automated tests implemented
- [x] AI agent manifest created
- [x] Three agent skills created
- [x] GitHub Actions configured for Windows, Linux, and macOS
- [x] Documentation completed