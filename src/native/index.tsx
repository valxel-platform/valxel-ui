/**
 * React Native components for the mobile apps. Accessible by default: roles, labels and states
 * for screen readers, 48 dp targets, both color schemes.
 */
import type { ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { contentWidth, dark, light, radius, space, touch, type, type Colors } from "../tokens";

export type { Colors };

/** The color scheme's tokens: light or dark, following the device. */
export function useColors(): Colors {
  return useColorScheme() === "dark" ? dark : light;
}

export function Screen({ children }: { children: ReactNode }) {
  const c = useColors();
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.background }]}>
      <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Title({ children }: { children: ReactNode }) {
  const c = useColors();
  return (
    <Text accessibilityRole="header" style={[type.title, { color: c.text }]}>
      {children}
    </Text>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  const c = useColors();
  return (
    <Text accessibilityRole="header" style={[type.heading, { color: c.text }]}>
      {children}
    </Text>
  );
}

export function Body({ children, muted }: { children: ReactNode; muted?: boolean }) {
  const c = useColors();
  return <Text style={[type.body, { color: muted ? c.muted : c.text }]}>{children}</Text>;
}

export function Button({
  label,
  onPress,
  kind = "primary",
  busy,
  disabled,
}: {
  label: string;
  onPress: () => void;
  kind?: "primary" | "secondary";
  busy?: boolean;
  disabled?: boolean;
}) {
  const c = useColors();
  const primary = kind === "primary";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || busy, busy }}
      disabled={disabled || busy}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: primary ? c.accent : "transparent",
          borderColor: c.accent,
          opacity: disabled ? 0.5 : pressed ? 0.8 : 1,
        },
      ]}
    >
      {busy ? (
        <ActivityIndicator color={primary ? c.onAccent : c.accent} />
      ) : (
        <Text style={[type.body, styles.buttonText, { color: primary ? c.onAccent : c.accent }]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

export function Field({ label, ...input }: TextInputProps & { label: string }) {
  const c = useColors();
  return (
    <View style={styles.field}>
      <Text style={[type.small, { color: c.muted }]}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={c.muted}
        style={[
          type.body,
          styles.input,
          { color: c.text, borderColor: c.border, backgroundColor: c.surface },
        ]}
        {...input}
      />
    </View>
  );
}

export function Notice({ tone, children }: { tone: "warning" | "danger"; children: ReactNode }) {
  const c = useColors();
  return (
    <View
      accessible
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.notice, { backgroundColor: tone === "warning" ? c.warningSurface : c.dangerSurface }]}
    >
      <Text style={[type.small, { color: tone === "warning" ? c.warning : c.danger }]}>{children}</Text>
    </View>
  );
}

export function Card({ children }: { children: ReactNode }) {
  const c = useColors();
  return <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.border }]}>{children}</View>;
}

/** Nothing to show yet: say what would be here, and the one action that fills it. */
export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <View style={styles.state} accessibilityRole="summary">
      <Heading>{title}</Heading>
      {children ? <Body muted>{children}</Body> : null}
      {action}
    </View>
  );
}

/** Something failed: what happened in plain words, and a way to try again. Never raw errors. */
export function ErrorState({
  title = "Something went wrong",
  children,
  onRetry,
}: {
  title?: string;
  children?: ReactNode;
  onRetry?: () => void;
}) {
  return (
    <View style={styles.state} accessibilityRole="alert">
      <Heading>{title}</Heading>
      {children ? <Body muted>{children}</Body> : null}
      {onRetry ? <Button label="Try again" kind="secondary" onPress={onRetry} /> : null}
    </View>
  );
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
