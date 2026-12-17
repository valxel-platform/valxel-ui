import { dark, light, type Colors } from "../src/tokens";

// WCAG 2.2 relative luminance and contrast ratio.
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe.each([
  ["light", light],
  ["dark", dark],
] as [string, Colors][])("%s tokens", (_, c) => {
  it.each([
    ["text", "background"],
    ["text", "surface"],
    ["muted", "background"],
    ["muted", "surface"],
    ["onAccent", "accent"],
    ["accent", "surface"],
    ["warning", "warningSurface"],
    ["danger", "dangerSurface"],
    ["danger", "surface"],
  ] as [keyof Colors, keyof Colors][])("%s on %s meets AA (4.5:1)", (fg, bg) => {
    expect(contrast(c[fg], c[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it("has the same names in both schemes", () => {
    expect(Object.keys(c)).toEqual(Object.keys(light));
  });
});
