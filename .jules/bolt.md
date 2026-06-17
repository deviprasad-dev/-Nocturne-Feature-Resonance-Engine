## 2024-06-17 - React State Metrics Computation
**Learning:** In pages with local input state like `midnight-cafe.tsx`, inline array iterations (`reduce`, `map` over query results) get aggressively recomputed on every keystroke, leading to wasted CPU cycles since query data hasn't changed.
**Action:** Always wrap heavy metrics calculations derived from `useQuery` data in `useMemo` specifically when the component contains local user input state that frequently triggers re-renders. Combine metrics into single loops to minimize iteration passes.
