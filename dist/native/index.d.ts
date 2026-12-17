/**
 * React Native components for the mobile apps. Accessible by default: roles, labels and states
 * for screen readers, 48 dp targets, both color schemes.
 */
import type { ReactNode } from "react";
import { type TextInputProps } from "react-native";
import { type Colors } from "../tokens";
export type { Colors };
/** The color scheme's tokens: light or dark, following the device. */
export declare function useColors(): Colors;
export declare function Screen({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Title({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Heading({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Body({ children, muted }: {
    children: ReactNode;
    muted?: boolean;
}): import("react").JSX.Element;
export declare function Button({ label, onPress, kind, busy, disabled, }: {
    label: string;
    onPress: () => void;
    kind?: "primary" | "secondary";
    busy?: boolean;
    disabled?: boolean;
}): import("react").JSX.Element;
export declare function Field({ label, ...input }: TextInputProps & {
    label: string;
}): import("react").JSX.Element;
export declare function Notice({ tone, children }: {
    tone: "warning" | "danger";
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Card({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/** Nothing to show yet: say what would be here, and the one action that fills it. */
export declare function EmptyState({ title, children, action, }: {
    title: string;
    children?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
/** Something failed: what happened in plain words, and a way to try again. Never raw errors. */
export declare function ErrorState({ title, children, onRetry, }: {
    title?: string;
    children?: ReactNode;
    onRetry?: () => void;
}): import("react").JSX.Element;
