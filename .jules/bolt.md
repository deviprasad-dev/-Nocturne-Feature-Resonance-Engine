
## 2024-07-08 - Fast Single-Pass Calculation with useMemo
**Learning:** In the Bun 1.2.14 environment, combining multiple array calculations into a single `for...of` pass inside a `useMemo` block provides a significant performance boost over chaining multiple array methods (`reduce`, `map`), reducing total recalculation time and preventing expensive operations from running on every keystroke in components with input state.
**Action:** When calculating multiple derived metrics from the same `useQuery` array (like total replies and unique authors), consolidate the iterations into a single `for...of` pass within a `useMemo` hook.
