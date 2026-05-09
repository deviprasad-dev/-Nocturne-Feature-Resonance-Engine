## 2025-02-20 - Combined reduce is significantly faster for derivation

**Learning:** In the Bun 1.2.14 runtime, combining a scalar accumulator (like counting total replies) and a Set accumulator (like adding unique authors) within a single `Array.reduce` pass (~484ms for 10000 runs of 1000 items) is significantly faster than chaining multiple array iterations (e.g. `reduce` + `map` + `Set`) which took ~1106ms. Surprisingly, it is also ~40% faster than a standard `for...of` loop with manual variable tracking (~809ms) for the same operations.

**Action:** When calculating multiple derived metrics from the same array (especially inside a React component tracking derived state via `useMemo`), use a single `reduce` pass containing both scalar updates and data structure manipulations.