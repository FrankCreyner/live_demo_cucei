# TechStore Demo Scenarios

This document prepares the repository for guided Bob demonstrations. The project intentionally contains a few safe, repairable issues so participants can practice reading, searching, editing, testing, and reviewing code.

## Important

These issues are intentional and limited to demo-safe behavior. They must never be copied into production systems.

## Scenario map

### 1. Analyze project structure
Use:
- `list_files`
- `read_file`

Suggested targets:
- `package.json`
- `tsconfig.json`
- `.env.example`
- `README.md`
- `config/vitest.config.ts`

Expected findings:
- The app is a React + TypeScript demo storefront.
- Tests and builds depend on packages that may not yet be installed.
- The repository is organized to support navigation across UI, services, models, docs, tests, and database files.

### 2. Search for TODOs and function usage
Use:
- `search_files`
- `list_code_definition_names`

Suggested searches:
- `TODO`
- `calculateInventoryValue`
- `getFeaturedProductNames`
- `processPayment`
- `slugify`

Intentional findings:
- `services/productService.ts` contains a TODO about category normalization.
- `calculateInventoryValue` is defined for search/definition demos.
- `getFeaturedProductNames` calls `listProducts`, making it useful for “find where a function is used”.

### 3. Simple edit tasks
Use:
- `apply_diff`
- `insert_content`
- `write_to_file`

Suggested demo edits:
- Update a version or config value in `package.json` or `.env.example`
- Fix a typo-style rename in `services/authService.ts`
- Add an important note to `README.md`

### 4. Command execution demos
Use:
- `execute_command`

Suggested commands:
- `npm test`
- `node -p "require('./package.json').version"`
- `npm ls --depth=0`

Intentional findings:
- Tests fail before dependencies are installed.
- Dependency listing shows unmet packages in a fresh workspace.

### 5. Combined locate-read-modify-validate flow
Suggested target:
- `utils/formatters.ts` -> `slugify`

Suggested flow:
1. Search for `slugify`
2. Read `utils/formatters.ts` and `tests/unit/formatters.test.ts`
3. Improve behavior
4. Validate with a focused command

### 6. High-level explanation and improvement review
Ask Bob to explain:
- module responsibilities
- data flow between models, services, and components
- likely improvement areas

Good improvement targets:
- case-sensitive category filtering in `services/productService.ts`
- missing dependency installation
- incomplete runtime setup for tests/build
- mock payment logic that lacks stronger validation

### 7. Security review demo
Suggested target:
- `services/paymentService.ts`

Intentional review angle:
- The payment service is simplistic and does not validate billing email format or payment method structure deeply.
- Participants can ask Bob to identify risks and propose safer validation.

### 8. Repairable failing test scenario
Suggested target:
- add or update a test around category filtering in `services/productService.ts`

Intentional issue:
- `listProducts({ category: 'laptops' })` will not match `Laptops` because filtering is case-sensitive.

### 9. Auto-approval guidance
Safe candidates:
- `list_files`
- `read_file`
- `search_files`
- `list_code_definition_names`
- read-only `execute_command`

Avoid auto-approval for:
- `apply_diff`
- `write_to_file`
- `insert_content`
- install commands
- database-changing commands

## Facilitator notes

Recommended order:
1. Structure analysis
2. Search and definitions
3. Small edits
4. Commands
5. Combined bug fix
6. Explanation and architecture review
7. Security review
8. Mode switching demos

Keep the repo in a semi-broken but understandable state so participants can watch Bob diagnose and repair issues incrementally.