import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
/**
 * Web components (React). Accessible by default: every control has a visible label tied to it,
 * errors are announced, focus is visible, targets are at least 48 px. Import the stylesheet once:
 * `import "@valxel/ui/web/styles.css"`.
 */
import { useId } from "react";
export function Page({ title, header, wide, children, }) {
    return (_jsxs("div", { className: "vx-page", children: [header ? _jsx("header", { className: "vx-page-header", children: header }) : null, _jsxs("main", { className: wide ? "vx-page-main vx-wide" : "vx-page-main", children: [_jsx("h1", { className: "vx-title", children: title }), children] })] }));
}
export function Heading({ children }) {
    return _jsx("h2", { className: "vx-heading", children: children });
}
export function Button({ children, kind = "primary", busy, type = "button", disabled, onClick, }) {
    return (_jsx("button", { className: "vx-button", "data-kind": kind, type: type, disabled: disabled ?? busy, "aria-busy": busy ? true : undefined, onClick: onClick, children: children }));
}
export function TextField({ label, error, hint, ...input }) {
    const id = useId();
    const described = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
    return (_jsxs("div", { className: "vx-field", children: [_jsx("label", { className: "vx-label", htmlFor: id, children: label }), hint ? (_jsx("span", { id: `${id}-hint`, className: "vx-muted", children: hint })) : null, _jsx("input", { id: id, className: "vx-input", "aria-invalid": error ? true : undefined, "aria-describedby": described || undefined, ...input }), error ? (_jsx("span", { id: `${id}-error`, className: "vx-error", role: "alert", children: error })) : null] }));
}
export function Notice({ tone, children }) {
    return (_jsx("div", { className: "vx-notice", "data-tone": tone, role: tone === "danger" ? "alert" : "status", children: children }));
}
export function Card({ children }) {
    return _jsx("section", { className: "vx-card", children: children });
}
/** Nothing to show yet: say what would be here, and the one action that fills it. */
export function EmptyState({ title, children, action, }) {
    return (_jsxs("div", { className: "vx-state", role: "status", children: [_jsx("h2", { className: "vx-heading", children: title }), children ? _jsx("p", { className: "vx-muted", children: children }) : null, action] }));
}
/** Something failed: what happened in plain words, and a way to try again. Never raw errors. */
export function ErrorState({ title = "Something went wrong", children, onRetry, }) {
    return (_jsxs("div", { className: "vx-state", role: "alert", children: [_jsx("h2", { className: "vx-heading", children: title }), children ? _jsx("p", { className: "vx-muted", children: children }) : null, onRetry ? (_jsx(Button, { kind: "secondary", onClick: onRetry, children: "Try again" })) : null] }));
}
/** A table with a caption and column headers, so screen readers announce what each cell is. */
export function Table({ caption, columns, rows, rowKey, empty, }) {
    if (rows.length === 0 && empty)
        return _jsx(_Fragment, { children: empty });
    return (_jsxs("table", { className: "vx-table", children: [_jsx("caption", { children: caption }), _jsx("thead", { children: _jsx("tr", { children: columns.map((c) => (_jsx("th", { scope: "col", children: c.header }, c.header))) }) }), _jsx("tbody", { children: rows.map((row) => (_jsx("tr", { children: columns.map((c) => (_jsx("td", { children: c.cell(row) }, c.header))) }, rowKey(row)))) })] }));
}
