# Claude Code Hooks Configuration

This file documents the hooks configured in `settings.json` for automated code quality checks and permission prompts.

## Overview

Three levels of hooks are configured:

1. **On Save** - Format and lint code automatically
2. **Before Commit** - Show changes and ask for confirmation
3. **Before Push** - Run tests and ask for confirmation

## Hook Configuration

### 1. When Saved (`whenSaved`)
Automatically runs after every file save:
- **Format code** - Runs Prettier to format all files
- **Check linting** - Runs ESLint to check for issues

```bash
npm run format
npm run lint
```

✅ Automatic - no confirmation needed

### 2. Before Commit (`beforeCommit`)
Runs when you're about to commit:

**What you'll see:**
- 📝 List of all files being committed
- 📊 Statistics of changes (lines added/removed)
- Read-only display of detailed changes

**Then you'll be asked:**
```
✅ Do you want to proceed with these changes? (y/n):
```

**If you say YES (y):**
- lint-staged runs (auto-fixes ESLint issues and formats)
- format:check verifies formatting is correct
- Commit proceeds

**If you say NO (n):**
- Commit is cancelled
- Changes remain staged for you to fix

### 3. Before Push (`beforePush`)
Runs when you try to push to remote:

**What you'll see:**
- 📋 Commits that will be pushed
- Read-only information about what's being pushed

**Then you'll be asked:**
```
✅ Proceed with push? (y/n):
```

**If you say YES (y):**
- Full linting check runs
- All tests run
- If everything passes → push proceeds

**If you say NO (n):**
- Push is cancelled
- Commits stay on your local branch

## Claude Code Settings Reference

**File location:** `.claude/settings.json`

**Key sections:**
- `hooks` - Defines what commands run at each stage
- `permissions` - Controls what Claude can do (read/write)
- `codeReviewOnCommit` - Enables code review before commits

## Manual Commands

**Review changes before committing:**
```bash
npm run review
```

**Run all linting:**
```bash
npm run lint
npm run lint:fix
```

**Format code:**
```bash
npm run format
```

**Run tests:**
```bash
npm test
```

## Workflow Example

```bash
# 1. Make changes to files
# 2. Save file (auto-formats and lints)
# 3. Stage changes
#    git add .

# 4. Commit changes
#    git commit -m "message"
#    → Hooks show summary and ask permission
#    → You review and confirm (y/n)
#    → If yes: linting checks run, then commits
#    → If no: commit cancelled

# 5. Push to remote
#    git push
#    → Hooks show what will be pushed
#    → You review and confirm (y/n)
#    → If yes: tests and linting run, then pushes
#    → If no: push cancelled
```

## Skipping Hooks (Emergency Only)

If you need to bypass these hooks in an emergency:

```bash
# Skip pre-commit hook
git commit --no-verify -m "message"

# Skip pre-push hook
git push --no-verify
```

⚠️ **Use only in emergencies!** Skipping hooks can let bad code into your repository.

## Customization

To modify hook behavior, edit:
- **Git Hooks:** `.husky/pre-commit`, `.husky/pre-push`
- **Claude Hooks:** `.claude/settings.json`
- **Helper Scripts:** `scripts/review-changes.sh`

## Troubleshooting

**Q: Hooks not asking for confirmation?**
A: Make sure you're running in an interactive terminal. Some IDEs may need configuration.

**Q: Commit cancelled but I didn't answer?**
A: Hooks default to "NO" if no response is given within timeout.

**Q: Can I see changes without committing?**
A: Yes! Run `npm run review` or `git diff --staged`

---

For more info on Husky: https://typicode.github.io/husky/
