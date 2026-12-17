/**
 * The design tokens every Valxel screen uses, web and mobile alike. Screens use tokens only, never
 * literal colors or sizes, so a product restyles every app by changing this one design system.
 * Text and its surface meet WCAG 2.2 AA contrast (4.5:1) in both schemes (tests/tokens.test.ts).
 */
export declare const light: {
    background: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
    accent: string;
    onAccent: string;
    warning: string;
    warningSurface: string;
    danger: string;
    dangerSurface: string;
};
export type Colors = typeof light;
export declare const dark: Colors;
export declare const space: {
    readonly xs: 4;
    readonly sm: 8;
    readonly md: 16;
    readonly lg: 24;
    readonly xl: 32;
};
export declare const radius: {
    readonly sm: 6;
    readonly md: 10;
};
export declare const type: {
    readonly title: {
        readonly fontSize: 28;
        readonly lineHeight: 34;
        readonly fontWeight: "700";
    };
    readonly heading: {
        readonly fontSize: 18;
        readonly lineHeight: 24;
        readonly fontWeight: "600";
    };
    readonly body: {
        readonly fontSize: 16;
        readonly lineHeight: 22;
        readonly fontWeight: "400";
    };
    readonly small: {
        readonly fontSize: 14;
        readonly lineHeight: 20;
        readonly fontWeight: "400";
    };
};
/** Touch targets: at least 44 points (Apple), 48 dp (Android) and 24 CSS px (WCAG 2.2). */
export declare const touch = 48;
/** The widest a column of reading or form content gets. */
export declare const contentWidth = 640;
