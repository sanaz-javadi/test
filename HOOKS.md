# Git Hooks Configuration

This project uses Husky to manage git hooks for code quality and consistency.

## Installed Hooks

### 1. **pre-commit**

Runs before every commit to ensure code quality:

- **lint-staged**: Runs ESLint and Prettier on staged files
- **format:check**: Verifies all files are properly formatted

```bash
npx lint-staged
npm run format:check
```

✅ Automatically fixes ESLint errors and formats code

### 2. **pre-push**

Runs before pushing to prevent bad code from being pushed:

- **lint**: Full project linting check
- **test**: Runs all tests

```bash
npm run lint
npm test
```

⚠️ Will block push if linting fails or tests fail

### 3. **commit-msg**

Validates commit message format:

- Commit message cannot be empty
- Minimum 10 characters required

## Lint-Staged Configuration

Automatically runs formatters on staged files:

- `*.{js,jsx}`: ESLint + Prettier
- `*.{json,md,css}`: Prettier

## Skipping Hooks (Use with Caution)

If you absolutely need to skip hooks:

```bash
# Skip pre-commit hook
git commit --no-verify -m "message"

# Skip pre-push hook
git push --no-verify
```

⚠️ **Note**: Only skip hooks in emergency situations. Always ensure code quality before pushing.

## Manual Hook Commands

```bash
# Run linting
npm run lint
npm run lint:fix

# Format code
npm run format
npm run format:check

# Run tests
npm test
```

## Troubleshooting

**Hook failed on first commit?**

- Run `npm run lint:fix && npm run format` to auto-fix issues
- Then commit again

**Node modules not found?**

- Run `npm install` to ensure all dependencies are installed
- Husky requires node_modules to be present

**Hooks not running?**

- Run `npx husky install` to reinstall hooks

---

For more info: https://typicode.github.io/husky/
