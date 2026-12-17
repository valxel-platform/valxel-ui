/**
 * The design tokens every Valxel screen uses, web and mobile alike. Screens use tokens only, never
 * literal colors or sizes, so a product restyles every app by changing this one design system.
 * Text and its surface meet WCAG 2.2 AA contrast (4.5:1) in both schemes (tests/tokens.test.ts).
 */
export const light = {
  background: "#F5F7F8",
  surface: "#FFFFFF",
  text: "#1C262B",
  muted: "#5B6A72",
  border: "#D5DDE1",
  accent: "#0B6475",
  onAccent: "#FFFFFF",
  warning: "#8A5300",
  warningSurface: "#FFF3DF",
  danger: "#A3261D",
  dangerSurface: "#FCE9E7",
};

export type Colors = typeof light;

export const dark: Colors = {
  background: "#11181B",
  surface: "#1A2328",
  text: "#E8EEF0",
  muted: "#9AABB3",
  border: "#2E3B41",
  accent: "#5BC0D3",
  onAccent: "#0B1C21",
  warning: "#F2B95C",
  warningSurface: "#3A2C12",
  danger: "#F28B82",
  dangerSurface: "#3B1D1A",
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radius = { sm: 6, md: 10 } as const;
export const type = {
  title: { fontSize: 28, lineHeight: 34, fontWeight: "700" },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: "600" },
  body: { fontSize: 16, lineHeight: 22, fontWeight: "400" },
  small: { fontSize: 14, lineHeight: 20, fontWeight: "400" },
} as const;
/** Touch targets: at least 44 points (Apple), 48 dp (Android) and 24 CSS px (WCAG 2.2). */
export const touch = 48;
/** The widest a column of reading or form content gets. */
export const contentWidth = 640;
