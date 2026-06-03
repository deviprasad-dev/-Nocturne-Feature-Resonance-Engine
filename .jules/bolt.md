## 2024-06-03 - Optimize cafe atmosphere statistics calculation
**Learning:** `midnightCafe.reduce` and `new Set(midnightCafe.map)` operations inside React component rendering block cause significant overhead as they recompute on every keystroke in input fields.
**Action:** Extract operations over useQuery data that calculate derived UI state into a single pass loop wrapped inside `useMemo` to minimize iteration and computation overhead during re-renders.
