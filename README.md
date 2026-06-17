# App Graph Builder

A reactive "App Graph Builder" UI for visualizing and managing service infrastructure graphs.

## Tech Stack

- **React 18 + Vite** — fast HMR dev experience  
- **TypeScript** (strict mode) — full type safety  
- **ReactFlow (@xyflow/react)** — canvas with draggable service nodes  
- **TanStack Query v5** — data fetching with loading/error/caching  
- **Zustand v5** — minimal UI state  
- **Tailwind CSS v4** — utility-first styling  

## Setup

```bash
npm install
npm run dev       # dev server at localhost:5173
npm run build     # production build
npm run preview   # preview production build
npm run lint      # ESLint
npm run typecheck # tsc --noEmit
```

## Features

- **Layout** — Top bar · Left icon rail · Dotted canvas · Right panel (apps + node inspector)
- **ReactFlow** — Drag nodes · Click to select · Delete/Backspace removes selected node · Zoom/Pan · Fit View button
- **Node Inspector** — Status pill (Healthy/Degraded/Down) · Config & Runtime tabs · Synced slider + numeric input · Editable name/description/cost fields
- **TanStack Query** — Mock `/apps` + `/apps/:id/graph` with simulated latency · Loading skeletons · Error state · "Simulate Error" toggle in top bar
- **Zustand** — `selectedAppId` · `selectedNodeId` · `isMobilePanelOpen` · `activeInspectorTab` · `isErrorSimulated`  
- **Responsive** — Right panel slides in as a drawer on mobile (controlled by Zustand `isMobilePanelOpen`)
- **Add Node** — Button in top bar adds a new service node at a random position

## Key Decisions

1. **Tailwind CSS v4** — Used `@tailwindcss/vite` plugin (v4 approach) since v4 was resolved by npm
2. **Simple mock API** — Chose `setTimeout`-based in-memory mocks over MSW to avoid service worker setup complexity
3. **Error simulation** — Toggling "Simulate Error" in the top bar flips a module-level flag and invalidates TanStack Query cache
4. **`window.__addNode` bridge** — Pragmatic pattern to call canvas's `addNode` from TopBar without deep context plumbing; fine for demo scope
5. **Strict TypeScript** — All files pass `tsc --strict --noEmit`

## Known Limitations

- Inspector edits update local state only; a real app would call a mutation endpoint
- MSW is installed as a dependency but not configured — raw `setTimeout` mocks used instead
- `window.__addNode` is a demo-only bridge pattern
