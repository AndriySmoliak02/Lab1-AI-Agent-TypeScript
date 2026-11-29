
---
name: git-init
description: Initialize and verify the Git repository safely.
---

# Git Repository Initialization

## Objective
Prepare the current project repository for development.

## Instructions
1. Check whether the current directory is a Git repository.
2. If it is not, initialize Git.
3. Check the current branch.
4. Check the Git working tree status.
5. Verify that `.gitignore` exists.
6. Never overwrite existing Git configuration.
7. Never rewrite Git history.
8. Never delete existing commits or branches.

## Verification
Run:
- `git status`
- `git branch --show-current`

## Expected Result
A valid Git repository with a clearly reported branch and working tree status.

## Error Handling
If Git initialization or verification fails, explain the error and suggest a safe correction.
