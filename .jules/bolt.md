## 2025-02-12 - Memoizing derived data over useQuery state
**Learning:** Computing derived data (like map/reduce/Sets) directly inline with JSX over large `useQuery` arrays creates O(N) operations on every keystroke when rendering standard form inputs alongside lists.
**Action:** Always wrap derived metrics over `useQuery` lists in `useMemo`, ensuring variables handle the initial undefined state safely inside the memo block.
