/**
 * Web components (React). Accessible by default: every control has a visible label tied to it,
 * errors are announced, focus is visible, targets are at least 48 px. Import the stylesheet once:
 * `import "@valxel/ui/web/styles.css"`.
 */
import { useId, type InputHTMLAttributes, type ReactNode } from "react";

export function Page({
  title,
  header,
  wide,
  children,
}: {
  title: string;
  header?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="vx-page">
      {header ? <header className="vx-page-header">{header}</header> : null}
      <main className={wide ? "vx-page-main vx-wide" : "vx-page-main"}>
        <h1 className="vx-title">{title}</h1>
        {children}
      </main>
    </div>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return <h2 className="vx-heading">{children}</h2>;
}

export function Button({
  children,
  kind = "primary",
  busy,
  type = "button",
  disabled,
  onClick,
}: {
  children: ReactNode;
  kind?: "primary" | "secondary";
  busy?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className="vx-button"
      data-kind={kind}
      type={type}
      disabled={disabled ?? busy}
      aria-busy={busy ? true : undefined}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function TextField({
  label,
  error,
  hint,
  ...input
}: Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & { label: string; error?: string; hint?: string }) {
  const id = useId();
  const described = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <div className="vx-field">
      <label className="vx-label" htmlFor={id}>
        {label}
      </label>
      {hint ? (
        <span id={`${id}-hint`} className="vx-muted">
          {hint}
        </span>
      ) : null}
      <input
        id={id}
        className="vx-input"
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        {...input}
      />
      {error ? (
        <span id={`${id}-error`} className="vx-error" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function Notice({ tone, children }: { tone: "warning" | "danger"; children: ReactNode }) {
  return (
    <div className="vx-notice" data-tone={tone} role={tone === "danger" ? "alert" : "status"}>
      {children}
    </div>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return <section className="vx-card">{children}</section>;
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
    <div className="vx-state" role="status">
      <h2 className="vx-heading">{title}</h2>
      {children ? <p className="vx-muted">{children}</p> : null}
      {action}
    </div>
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
    <div className="vx-state" role="alert">
      <h2 className="vx-heading">{title}</h2>
      {children ? <p className="vx-muted">{children}</p> : null}
      {onRetry ? (
        <Button kind="secondary" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}

export interface Column<T> {
  header: string;
  cell: (row: T) => ReactNode;
}

/** A table with a caption and column headers, so screen readers announce what each cell is. */
export function Table<T>({
  caption,
  columns,
  rows,
  rowKey,
  empty,
}: {
  caption: string;
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  empty?: ReactNode;
}) {
  if (rows.length === 0 && empty) return <>{empty}</>;
  return (
    <table className="vx-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c.header} scope="col">
              {c.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={rowKey(row)}>
            {columns.map((c) => (
              <td key={c.header}>{c.cell(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
