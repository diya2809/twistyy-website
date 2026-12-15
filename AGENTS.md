# Project workflow

Follow DEVELOPMENT_ROADMAP.md. Verify each independent task before committing
it with its checkbox update. Use feat, fix, style, refactor, test, docs, perf or
chore. Never pad the count, backdate commits or rewrite history. Preserve the
existing design and behaviour. Review staged changes for secrets and exclude
dependencies, build output, environment files and credentials. Leave the parent
repository untouched. Push verified phases in batches to the connected GitHub
main branch and report the cumulative commit count after each phase.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
