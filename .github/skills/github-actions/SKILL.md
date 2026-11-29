
---
name: github-actions
description: Create and configure cross-platform GitHub Actions workflows for TypeScript projects.
---

# GitHub Actions Skill

## When to Use
Use this skill when setting up or updating continuous integration workflows.

## Inputs
- package.json.
- package-lock.json.
- TypeScript configuration.
- Build and test scripts.

## Procedure
1. Check that npm scripts are available.
2. Create the `.github/workflows` directory if necessary.
3. Create the `ci.yml` workflow.
4. Configure triggers for push and pull requests.
5. Configure a matrix for:
   - Ubuntu.
   - Windows.
   - macOS.
6. Check out the repository.
7. Set up Node.js.
8. Install dependencies using `npm ci`.
9. Run the build.
10. Run unit tests.

## Outputs
- GitHub Actions CI workflow.
- Cross-platform build and test results.

## Verification
- Check that the workflow YAML is valid.
- Confirm that all three operating systems are included.
- Confirm that build and test commands are executed.
- Inspect the GitHub Actions results.

## Error Handling
If a workflow fails, inspect the failed job and its logs.
Report the operating system and failing command.
Never store passwords, access tokens, or private keys in the workflow.
