# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

React + TypeScript geospatial logistics dashboard. Interactive map with markers (warehouses, vehicles, pickups) and polygons (delivery zones, restricted areas) loaded from a mock Express API as GeoJSON. Centered on São Paulo, Brazil.

## Commands

### Frontend
- `npm install` — install frontend dependencies
- `npm run dev` — start Vite dev server (port 5173)
- `npm run build` — production build (`tsc -b && vite build`)
- `npx tsc --noEmit` — type check without building

### Backend (from server/)
- `cd server && npm install` — install backend dependencies
- `cd server && npm run dev` — start Express mock API (port 3001, tsx watch)

### Both
Start backend first, then frontend. Frontend fetches from `http://localhost:3001/api`.

## Architecture

- **Frontend:** React 18, Vite, React Leaflet v4, MUI v5, Axios
- **Backend:** Express v4 in `server/` subfolder (separate package.json), serves static GeoJSON
- **State:** All state in `Dashboard` component, passed down via props (no Redux)
- **Layout:** Fixed 320px left sidebar + map filling remaining space
- **Types:** Use `type` not `interface` — project convention. GeoJSON types in `src/types/geojson.ts`

### API Endpoints
- `GET /api/markers` — GeoJSON FeatureCollection of Points
- `GET /api/polygons` — GeoJSON FeatureCollection of Polygons
- `GET /api/all-geojson` — combined FeatureCollection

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
