/**
 * Web components (React). Accessible by default: every control has a visible label tied to it,
 * errors are announced, focus is visible, targets are at least 48 px. Import the stylesheet once:
 * `import "@valxel/ui/web/styles.css"`.
 */
import { type InputHTMLAttributes, type ReactNode } from "react";
export declare function Page({ title, header, wide, children, }: {
    title: string;
    header?: ReactNode;
    wide?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Heading({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Button({ children, kind, busy, type, disabled, onClick, }: {
    children: ReactNode;
    kind?: "primary" | "secondary";
    busy?: boolean;
    type?: "button" | "submit";
    disabled?: boolean;
    onClick?: () => void;
}): import("react").JSX.Element;
export declare function TextField({ label, error, hint, ...input }: Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
    label: string;
    error?: string;
    hint?: string;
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
export interface Column<T> {
    header: string;
    cell: (row: T) => ReactNode;
}
/** A table with a caption and column headers, so screen readers announce what each cell is. */
export declare function Table<T>({ caption, columns, rows, rowKey, empty, }: {
    caption: string;
    columns: Column<T>[];
    rows: T[];
    rowKey: (row: T) => string;
    empty?: ReactNode;
}): import("react").JSX.Element;
