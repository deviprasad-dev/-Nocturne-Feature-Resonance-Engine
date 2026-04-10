## 2024-05-18 - [Optimization] Array Iterations Inside React Components
**Learning:** Avoid chaining array methods (`reduce`, `map` to `Set`) to calculate derived metrics directly within the render body of a component that frequently updates (e.g., from text inputs). Each state update triggers these O(n) or worse calculations, leading to performance bottlenecks as data grows.
**Action:** Consolidate multiple derived metric calculations into a single iteration loop and memoize the result using `useMemo` so that the calculation only runs when the source data actually changes.
