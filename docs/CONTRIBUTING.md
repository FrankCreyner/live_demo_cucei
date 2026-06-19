# Contributing to TechStore

Thank you for contributing to the TechStore demo project.

## Goals

Contributions should preserve the repository's value as a realistic sample for:
- code navigation
- debugging practice
- documentation updates
- schema and seed data review
- testing examples

## Workflow

1. Create a feature branch from `develop`.
2. Keep commits focused and descriptive.
3. Update related documentation when behavior changes.
4. Add or adjust tests for modified logic.
5. Open a pull request with a concise summary and validation notes.

## Coding guidelines

- Prefer TypeScript for application logic.
- Keep domain models in `models/`.
- Keep API-like behavior in `services/`.
- Reuse helpers from `utils/` before adding new ones.
- Use realistic sample data and meaningful names.
- Avoid placeholder text such as `lorem ipsum` unless explicitly needed.

## Pull request checklist

- [ ] Code builds locally
- [ ] Tests were added or updated
- [ ] Documentation reflects the change
- [ ] Seed data remains internally consistent
- [ ] No secrets were committed

## Reporting issues

When reporting bugs, include:
- affected file paths
- expected behavior
- actual behavior
- reproduction steps
- screenshots or logs when relevant