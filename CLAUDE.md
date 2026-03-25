# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

React-based geospatial map dashboard. The project is in early stages — no source code has been written yet.

## Agent Workflow

The `agents/` directory defines a multi-agent workflow for development:

- **Architect** (`agents/architect.md`) — Plans implementations with explicit before/after states and acceptance criteria. Splits work into phases when changes exceed ~15 files or ~1000 lines. Does not write code.
- **Coder** (`agents/coder.md`) — Implements plans phase-by-phase. Writes tests first when specs exist. Never commits — commits happen after review.
- **Reviewer** (`agents/reviewer.md`) — Reviews code, plans, and docs. Issues pass/partial-pass/fail verdicts with confidence scores.
- **Contextualizer** (`agents/contextuatilizer.md`) — Produces `.context.md` files per directory as orientation notes for newcomers.
- **Tester E2E** (`agents/tester-e2e.md`) — Writes Playwright end-to-end tests. Must navigate the live app via Playwright MCP before writing any test. Uses semantic selectors (roles, labels, text) — never CSS classes.

### Key conventions from agent definitions

- Complex work requires an architect plan before coding begins.
- Tests must fail before implementation (test-first when specs exist).
- E2E tests live in `e2e/`, reusable flows in `e2e/routines/`.
- Scope creep is explicitly forbidden — implement only what's planned.
- Never skip or disable tests to make the suite pass.
