/**
 * The web components' stylesheet, written from the tokens: CSS variables for both color schemes,
 * then the components' rules. `npm run css` writes it to styles.css, which apps import once
 * (`import "@valxel/ui/web/styles.css"`): a file, because the apps' CSP allows no inline styles.
 */
import { contentWidth, dark, light, radius, space, touch, type, type Colors } from "../tokens";

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const vars = (colors: Colors) =>
  Object.entries(colors)
    .map(([name, value]) => `  --vx-${kebab(name)}: ${value};`)
    .join("\n");
const font = (t: (typeof type)[keyof typeof type]) =>
  `font-size: ${String(t.fontSize)}px; line-height: ${String(t.lineHeight)}px; font-weight: ${t.fontWeight};`;

export function css(): string {
  return `/* Written by src/web/css.ts from the tokens (npm run css). Don't edit by hand. */
:root {
${vars(light)}
  color-scheme: light dark;
}
@media (prefers-color-scheme: dark) {
  :root {
${vars(dark).replace(/^ {2}/gm, "    ")}
  }
}
.vx-page { min-height: 100vh; background: var(--vx-background); color: var(--vx-text); font-family: system-ui, sans-serif; ${font(type.body)} }
.vx-page-header { display: flex; align-items: center; justify-content: space-between; gap: ${String(space.md)}px; padding: ${String(space.sm)}px ${String(space.md)}px; border-bottom: 1px solid var(--vx-border); background: var(--vx-surface); }
.vx-page-main { max-width: ${String(contentWidth)}px; margin: 0 auto; padding: ${String(space.md)}px; display: flex; flex-direction: column; gap: ${String(space.md)}px; }
.vx-page-main.vx-wide { max-width: none; }
.vx-title { ${font(type.title)} margin: 0; }
.vx-heading { ${font(type.heading)} margin: 0; }
.vx-muted { color: var(--vx-muted); }
.vx-button { min-height: ${String(touch)}px; min-width: ${String(touch)}px; padding: 0 ${String(space.md)}px; border-radius: ${String(radius.md)}px; border: 1px solid var(--vx-accent); font: inherit; font-weight: 600; cursor: pointer; }
.vx-button[data-kind="primary"] { background: var(--vx-accent); color: var(--vx-on-accent); }
.vx-button[data-kind="secondary"] { background: transparent; color: var(--vx-accent); }
.vx-button:disabled, .vx-button[aria-busy="true"] { opacity: 0.5; cursor: not-allowed; }
.vx-button:focus-visible, .vx-input:focus-visible { outline: 3px solid var(--vx-accent); outline-offset: 2px; }
.vx-field { display: flex; flex-direction: column; gap: ${String(space.xs)}px; }
.vx-label { ${font(type.small)} color: var(--vx-muted); }
.vx-input { min-height: ${String(touch)}px; padding: 0 ${String(space.sm + space.xs)}px; border: 1px solid var(--vx-border); border-radius: ${String(radius.sm)}px; background: var(--vx-surface); color: var(--vx-text); font: inherit; }
.vx-input[aria-invalid="true"] { border-color: var(--vx-danger); }
.vx-error { ${font(type.small)} color: var(--vx-danger); }
.vx-notice { padding: ${String(space.sm + space.xs)}px; border-radius: ${String(radius.sm)}px; ${font(type.small)} }
.vx-notice[data-tone="warning"] { background: var(--vx-warning-surface); color: var(--vx-warning); }
.vx-notice[data-tone="danger"] { background: var(--vx-danger-surface); color: var(--vx-danger); }
.vx-card { border: 1px solid var(--vx-border); border-radius: ${String(radius.md)}px; padding: ${String(space.md)}px; background: var(--vx-surface); display: flex; flex-direction: column; gap: ${String(space.sm)}px; }
.vx-state { display: flex; flex-direction: column; align-items: flex-start; gap: ${String(space.sm)}px; padding: ${String(space.lg)}px 0; }
.vx-table { width: 100%; border-collapse: collapse; }
.vx-table caption { text-align: left; ${font(type.heading)} padding-bottom: ${String(space.sm)}px; }
.vx-table th, .vx-table td { text-align: left; padding: ${String(space.sm)}px; border-bottom: 1px solid var(--vx-border); }
.vx-table th { ${font(type.small)} color: var(--vx-muted); }
`;
}
