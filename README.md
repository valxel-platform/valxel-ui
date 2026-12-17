# valxel-ui

The Valxel platform's design system: tokens and accessible components, shared by every product's
web app (React) and mobile app (React Native).

| Entry                       | What it is                                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `@valxel/ui/tokens`         | Colors (light and dark, WCAG AA contrast checked), spacing, radius, type, touch size                               |
| `@valxel/ui/web`            | `Page`, `Heading`, `Button`, `TextField`, `Notice`, `Card`, `EmptyState`, `ErrorState`, `Table`                    |
| `@valxel/ui/web/styles.css` | Their stylesheet, written from the tokens (import it once)                                                         |
| `@valxel/ui/native`         | `useColors`, `Screen`, `Title`, `Heading`, `Body`, `Button`, `Field`, `Notice`, `Card`, `EmptyState`, `ErrorState` |

Accessible by default: every control has a label tied to it, errors and failures are announced,
focus is visible, targets are at least 48 px, tables have captions and column headers.

## Use

Pinned to a release tag, one version per product (the repo standards check it):

```json
"dependencies": { "@valxel/ui": "github:valxel-platform/valxel-ui#v0.1.0" }
```

`dist/` is committed (CI checks it matches `src/` after `npm run build`), so installing by tag runs no scripts.

## Develop and release

```bash
npm ci && npm test        # tests, 90% coverage floor
npm run typecheck && npm run format:check
npm run css               # after changing the tokens or the web components' styles
git tag v0.2.0 && git push origin v0.2.0
```

A product restyles by changing the tokens in its own fork of this design system, never by
writing colors or sizes in screens. A breaking change to a component's props is a major version.
