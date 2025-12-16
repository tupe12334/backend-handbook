# Backend Handbook

A step-by-step guide to writing backends - from a mess to a masterpiece.

Built with [Docusaurus](https://docusaurus.io/).

## Development

```bash
# Install dependencies
bun install

# Start dev server
bun start

# Build for production
bun run build

# Serve production build locally
bun run serve
```

## Deployment

Deploy to GitHub Pages:

```bash
GIT_USER=<username> bun run deploy
```

Each markdown file should have frontmatter:

```md
---
sidebar_position: 2
title: Chapter Title
---
```
