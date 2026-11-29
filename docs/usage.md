# Usage Guide

## Requirements

The project requires:

- Node.js 24 or later
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/AndriySmoliak02/Lab1-AI-Agent-TypeScript.git
cd Lab1-AI-Agent-TypeScript
```

Install dependencies:

```bash
npm ci
```

## Running the Application

Build the TypeScript project:

```bash
npm run build
```

Start the application:

```bash
npm start
```

Expected output:

```text
Hello, World!
```

## Running Tests

Run automated tests:

```bash
npm test
```

Run the complete verification:

```bash
npm run check
```

## Available Commands

| Command | Description |
|---|---|
| `npm run build` | Compiles TypeScript |
| `npm start` | Starts the application |
| `npm test` | Runs automated tests |
| `npm run test:watch` | Runs tests in watch mode |
| `npm run check` | Builds the project and runs tests |

## AI Agent

The AI agent configuration is located in `.github/`.

It includes:
- Agent manifest in `.github/agents/`
- Prompt commands in `.github/prompts/`
- Skills in `.github/skills/`
- CI/CD workflow in `.github/workflows/`