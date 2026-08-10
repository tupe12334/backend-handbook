# Backend Handbook

A step-by-step guide to writing backends - from a mess to a masterpiece.

Built with [Docusaurus](https://docusaurus.io/).

## Development

```bash
# Install dependencies
pnpm install

# Start dev server
pnpm start

# Build for production
pnpm build

# Serve production build locally
pnpm serve
```

## Code Quality

This project uses [husky](https://typicode.github.io/husky/) with [lint-staged](https://github.com/lint-staged/lint-staged) to run spell checking on staged files before each commit.

```bash
# Run spell check on all files
pnpm spell

# Run spell check with suggestions
pnpm spell:check
```

## Deployment

Deploy to GitHub Pages:

```bash
GIT_USER=<username> pnpm run deploy
```

Each markdown file should have frontmatter:

```md
---
sidebar_position: 2
title: Chapter Title
---
```

## Related projects

- [moadim](https://moadim.io/) — loop engineering: build, schedule & run agent loops (from the same author).
