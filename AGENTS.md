# Working on valxel-ui

The design system every web and mobile template depends on. Read README.md's table first.

- Commands: `npm ci`, `npm test`, `npm run typecheck`, `npm run format:check`; `npm run css` after
  changing `src/tokens.ts` or `src/web/css.ts` (a test fails if `styles.css` is stale).
- Screens use tokens only: no literal colors or sizes in components.
- Every component stays accessible: a label tied to each control, roles for alerts and status,
  visible focus, 48 px targets. Add a test for the role or label a change touches.
- Contrast: a new color pair a component uses gets a case in `tests/tokens.test.ts` (4.5:1).
- Changing a prop or removing a component is a breaking change (major version). Prefer adding.
