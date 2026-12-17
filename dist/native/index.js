import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useColorScheme, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { contentWidth, dark, light, radius, space, touch, type } from "../tokens";
/** The color scheme's tokens: light or dark, following the device. */
export function useColors() {
    return useColorScheme() === "dark" ? dark : light;
}
export function Screen({ children }) {
    const c = useColors();
    return (_jsx(SafeAreaView, { style: [styles.fill, { backgroundColor: c.background }], children: _jsx(ScrollView, { contentContainerStyle: styles.screen, keyboardShouldPersistTaps: "handled", children: children }) }));
}
export function Title({ children }) {
    const c = useColors();
    return (_jsx(Text, { accessibilityRole: "header", style: [type.title, { color: c.text }], children: children }));
}
export function Heading({ children }) {
    const c = useColors();
    return (_jsx(Text, { accessibilityRole: "header", style: [type.heading, { color: c.text }], children: children }));
}
export function Body({ children, muted }) {
    const c = useColors();
    return _jsx(Text, { style: [type.body, { color: muted ? c.muted : c.text }], children: children });
}
export function Button({ label, onPress, kind = "primary", busy, disabled, }) {
    const c = useColors();
    const primary = kind === "primary";
    return (_jsx(Pressable, { accessibilityRole: "button", accessibilityLabel: label, accessibilityState: { disabled: disabled || busy, busy }, disabled: disabled || busy, onPress: onPress, style: ({ pressed }) => [
            styles.button,
            {
                backgroundColor: primary ? c.accent : "transparent",
                borderColor: c.accent,
                opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
            },
        ], children: busy ? (_jsx(ActivityIndicator, { color: primary ? c.onAccent : c.accent })) : (_jsx(Text, { style: [type.body, styles.buttonText, { color: primary ? c.onAccent : c.accent }], children: label })) }));
}
export function Field({ label, ...input }) {
    const c = useColors();
    return (_jsxs(View, { style: styles.field, children: [_jsx(Text, { style: [type.small, { color: c.muted }], children: label }), _jsx(TextInput, { accessibilityLabel: label, placeholderTextColor: c.muted, style: [
                    type.body,
                    styles.input,
                    { color: c.text, borderColor: c.border, backgroundColor: c.surface },
                ], ...input })] }));
}
export function Notice({ tone, children }) {
    const c = useColors();
    return (_jsx(View, { accessible: true, accessibilityRole: "alert", accessibilityLiveRegion: "polite", style: [styles.notice, { backgroundColor: tone === "warning" ? c.warningSurface : c.dangerSurface }], children: _jsx(Text, { style: [type.small, { color: tone === "warning" ? c.warning : c.danger }], children: children }) }));
}
export function Card({ children }) {
    const c = useColors();
    return _jsx(View, { style: [styles.card, { backgroundColor: c.surface, borderColor: c.border }], children: children });
}
/** Nothing to show yet: say what would be here, and the one action that fills it. */
export function EmptyState({ title, children, action, }) {
    return (_jsxs(View, { style: styles.state, accessibilityRole: "summary", children: [_jsx(Heading, { children: title }), children ? _jsx(Body, { muted: true, children: children }) : null, action] }));
}
/** Something failed: what happened in plain words, and a way to try again. Never raw errors. */
export function ErrorState({ title = "Something went wrong", children, onRetry, }) {
    return (_jsxs(View, { style: styles.state, accessibilityRole: "alert", children: [_jsx(Heading, { children: title }), children ? _jsx(Body, { muted: true, children: children }) : null, onRetry ? _jsx(Button, { label: "Try again", kind: "secondary", onPress: onRetry }) : null] }));
}
const styles = StyleSheet.create({
    fill: { flex: 1 },
    screen: { padding: space.md, gap: space.md, maxWidth: contentWidth, width: "100%", alignSelf: "center" },
    button: {
        minHeight: touch,
        borderRadius: radius.md,
        borderWidth: 1,
        paddingHorizontal: space.md,
        alignItems: "center",
        justifyContent: "center",
    },
    buttonText: { fontWeight: "600" },
    field: { gap: space.xs },
    input: {
        minHeight: touch,
        borderWidth: 1,
        borderRadius: radius.sm,
        paddingHorizontal: space.sm + space.xs,
    },
    notice: { padding: space.sm + space.xs, borderRadius: radius.sm },
    card: { borderWidth: 1, borderRadius: radius.md, padding: space.md, gap: space.sm },
    state: { gap: space.sm, paddingVertical: space.lg },
});
