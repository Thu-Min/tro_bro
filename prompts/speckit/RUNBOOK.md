# Spec-Driven Prompt Runbook (Tro Bro)

Use these prompts in order with the Speckit commands.

## Important: Where Commands Run

- `/speckit.*` commands run in Codex chat input, not in terminal (`zsh`).
- In terminal, `/speckit.constitution ...` is interpreted as an absolute file path and fails.
- Keep terminal at repo root only for reading/copying prompt files, then paste into Codex chat.

## Codex CLI Fallback (No `/speckit.*` Available)

If your Codex CLI does not list `speckit` commands, use plain chat prompts that reference files directly.

Use this sequence in Codex chat:

1. `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/00-constitution.md and apply it to /Volumes/BulkStorage/geek/tro_bro/.specify/memory/constitution.md.`
2. `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/01-specify.md and execute the specification workflow to create/update the feature spec.`
3. `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/02-clarify.md and run a clarification pass on the active spec.`
4. `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/03-plan.md and generate plan artifacts.`
5. `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/04-tasks.md and generate /tasks.md for the active feature.`
6. Optional: `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/06-checklist.md and generate a requirements checklist.`
7. Optional: `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/07-analyze.md and analyze spec/plan/tasks consistency.`
8. `Read /Volumes/BulkStorage/geek/tro_bro/prompts/speckit/05-implement.md and start implementation from tasks.md.`

## 1) Set Constitution

Command:
`/speckit.constitution <paste contents of prompts/speckit/00-constitution.md>`

## 2) Create Feature Spec

Command:
`/speckit.specify <paste contents of prompts/speckit/01-specify.md>`

## 3) Clarify Critical Decisions

Command:
`/speckit.clarify <paste contents of prompts/speckit/02-clarify.md>`

## 4) Generate Technical Plan

Command:
`/speckit.plan <paste contents of prompts/speckit/03-plan.md>`

## 5) Generate Tasks

Command:
`/speckit.tasks <paste contents of prompts/speckit/04-tasks.md>`

## 6) Optional Quality Gates Before Implementation

Commands:

- `/speckit.checklist <paste contents of prompts/speckit/06-checklist.md>`
- `/speckit.analyze <paste contents of prompts/speckit/07-analyze.md>`

## 7) Implement

Command:
`/speckit.implement <paste contents of prompts/speckit/05-implement.md>`

## Prompt Files

- `prompts/speckit/00-constitution.md`
- `prompts/speckit/01-specify.md`
- `prompts/speckit/02-clarify.md`
- `prompts/speckit/03-plan.md`
- `prompts/speckit/04-tasks.md`
- `prompts/speckit/05-implement.md`
- `prompts/speckit/06-checklist.md`
- `prompts/speckit/07-analyze.md`
