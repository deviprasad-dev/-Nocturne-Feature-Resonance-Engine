## 2024-05-29 - Array Operations in React components
**Learning:** Chaining array methods like `.map()` followed by `new Set()` or using `.reduce()` directly within the render loop of a React component creates intermediate arrays and forces the iteration to occur on every single render (e.g., keystrokes in a form).
**Action:** When calculating derived statistics from query data (e.g., total replies and unique authors), use `useMemo` combined with a single-pass `for...of` loop. This avoids intermediate array allocations and prevents recalculation during frequent local state updates.
