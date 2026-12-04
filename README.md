# Northstar Commerce — React Performance Lab

A deliberately overbuilt, intentionally unoptimized commerce admin dashboard. Your task is to profile it, identify bottlenecks, and improve it without changing user-visible behavior.

## Run locally

```bash
yarn install
yarn run dev
```

Open the local URL printed by Vite. Production bundle:

```bash
yarn run build
yarn run preview
```

## What is included

- Dashboard with KPI cards, revenue chart, activity feed and recent orders
- Product catalog with 2,400 generated records, search, category/status filters, sorting, selection and pagination
- Orders with search, status filtering and pagination
- Customers with search, sorting and pagination
- Analytics with charts
- Responsive sidebar, theme toggle, notification toast and basic navigation
- Generated local data; no API key or backend required

## Deliberate optimization opportunities

This app is intentionally not a model implementation. Find and validate the problems rather than blindly changing code.

1. **Bundle** — several overlapping chart/icon/UI/date/utility libraries are installed. Some imports are unused or unnecessarily broad. Inspect the production bundle and dependency graph.
2. **Rendering** — large datasets are filtered/sorted during render; table rows and dashboard children are recreated frequently; state is held high in the component tree.
3. **Lists** — product catalog has 2,400 records and customers/orders have hundreds. No virtualization.
4. **Images** — product thumbnails are eagerly rendered with no lazy loading, responsive sizing, or explicit dimensions.
5. **Charts** — charting code is loaded with the main app instead of being isolated behind route-level loading.
6. **Routing** — routes are not lazy-loaded.
7. **Assets** — remote font import blocks/affects rendering; no local font strategy.
8. **UX/perf** — search updates on every keystroke; no debounce; no loading/empty/error states; no performance instrumentation.
9. **Data** — random data is generated at module evaluation and image URLs are remote.
10. **Accessibility** — inspect labels, table semantics, keyboard behavior, focus states and controls.

## Suggested challenge sequence

- Capture a baseline Lighthouse report and Chrome Performance recording.
- Run `yarn run build` and record JS/CSS chunk sizes.
- Use React DevTools Profiler to find expensive commits.
- Optimize one issue at a time and record before/after evidence.
- Keep behavior and accessibility intact while improving performance.

## Important

This is a local frontend demo only. Data and actions are simulated in memory; there is no authentication, persistence, payment processing, or real commerce backend. Randomized demo values will change on refresh.
