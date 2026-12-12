# Design audit
Commit: `<hash>` · Date: <date> · Scope of this pass: <all / domain>

## Verdict (5 lines max)
What the game is, what is working, the single biggest problem, the single biggest opportunity.

## Top 5 changes by impact
| # | Change | Why (principle id) | Effort S/M/L |
|---|---|---|---|

## Implementation status
| System | Status | Needed? (needed / useful / not needed) | Action (keep / fix / build / cut / defer) |
|---|---|---|---|

## Findings by system
### <System> `concept-id` · status
- **Working:** what to keep and why.
- **Problem:** fact with evidence `path:line` → player consequence. Principle: `id`.
- **Fix:** concrete change (files, values, behaviour). Effort: S/M/L.
- **Feel / visuals / audio:** specific improvements.
- **Numbers:** curve or value issues, with a quick calculation if useful.

## Cross-system issues
Conflicts, orphan systems, missing feedback loops, cascade risks (`i-*` ids).

## Inconsistencies
Naming, UI vs simulation, docs vs code, stats with no effect.

## Cut list
What to remove or freeze, and what it frees up.

## Missing but not needed
Systems the genre often has that this game should deliberately skip, with one-line reasons.

## Plan
Ordered by dependency then impact: foundations first (input, feel, core loop, save), then dependent systems, then content and polish.
