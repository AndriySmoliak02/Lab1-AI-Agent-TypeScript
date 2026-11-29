
---
name: create-actions
description: Create a cross-platform GitHub Actions CI workflow.
---

# Create GitHub Actions Workflow

## Objective
Automate project build and testing on Windows, Linux, and macOS.

## Instructions
1. Inspect package.json and package-lock.json.
2. Verify that build and test scripts exist.
3. Create `.github/workflows/ci.yml`.
4. Configure workflow triggers for:
   - Push events.
   - Pull requests.
5. Use a matrix with:
   - ubuntu-latest
   - windows-latest
   - macos-latest
6. Check out the repository.
7. Set up Node.js 24.
8. Install dependencies using `npm ci`.
9. Run `npm run build`.
10. Run `npm test`.
11. Do not use passwords, tokens, or private keys.

## Expected Result
GitHub Actions automatically builds and tests the project on all three operating systems.

## Verification
Inspect the workflow configuration and verify its execution in GitHub Actions.

## Error Handling
Report failed jobs, operating systems, and command output.
