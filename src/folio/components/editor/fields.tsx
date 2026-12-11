import { useId, type ReactNode } from "react";

const inputClass =
  "w-full rounded-md border border-line bg-paper/75 px-2.5 py-2 text-[0.8125rem] text-ink placeholder:text-ink-muted/55 transition-all duration-150 hover:border-ink/35 hover:bg-surface focus:border-ink focus:bg-surface focus:ring-2 focus:ring-accent/15 focus:outline-none";

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "url";
  autoComplete?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1 block text-[0.72rem] font-medium text-ink-muted"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete ?? "off"}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  placeholder,
  help,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  help?: ReactNode;
  className?: string;
}) {
  const id = useId();
  const helpId = `${id}-help`;
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1 block text-[0.72rem] font-medium text-ink-muted"
      >
        {label}
      </label>
      <textarea
        id={id}
        value={value}
        placeholder={placeholder}
        aria-describedby={help ? helpId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputClass} min-h-26 resize-y leading-relaxed [field-sizing:content]`}
      />
      {help && (
        <p id={helpId} className="mt-1.5 text-xs text-ink-muted">
          {help}
        </p>
      )}
    </div>
  );
}

export function IconButton({
  label,
  onClick,
  disabled,
  children,
  tone = "default",
  className = "",
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
  tone?: "default" | "danger";
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors duration-150 disabled:opacity-30 ${
        tone === "danger"
          ? "hover:bg-accent-soft hover:text-accent"
          : "hover:bg-paper-deep hover:text-ink"
      } ${className}`}
    >
      {children}
    </button>
  );
}

/** A row of mutually exclusive options, built on native radio inputs. */
export function Segmented<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
}) {
  const groupName = `${name}-${useId()}`;
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-medium text-ink-muted">
        {legend}
      </legend>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-md border border-line bg-paper-deep p-1">
        {options.map((option) => (
          <label
            key={option.id}
            className="relative flex h-8 items-center justify-center rounded-[4px] px-1.5 text-center text-xs font-medium text-ink-muted transition-colors duration-150 has-checked:bg-surface has-checked:text-ink has-checked:ring-1 has-checked:ring-line-strong has-focus-visible:outline-2 has-focus-visible:outline-accent hover:text-ink"
          >
            <input
              type="radio"
              name={groupName}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** A multi-row radio grid for sets with more than 4 choices. */
export function OptionGrid<T extends string>({
  legend,
  name,
  value,
  options,
  columns = 3,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { id: T; label: string }[];
  columns?: 2 | 3 | 4;
  onChange: (value: T) => void;
}) {
  const groupName = `${name}-${useId()}`;
  const gridCols =
    columns === 4
      ? "grid-cols-4"
      : columns === 2
        ? "grid-cols-2"
        : "grid-cols-3";
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-medium text-ink-muted">
        {legend}
      </legend>
      <div
        className={`grid ${gridCols} gap-1 rounded-md border border-line bg-paper-deep p-1`}
      >
        {options.map((option) => (
          <label
            key={option.id}
            className="relative flex h-8 items-center justify-center rounded-[4px] px-2 text-center text-xs font-medium text-ink-muted transition-colors duration-150 has-checked:bg-surface has-checked:text-ink has-checked:ring-1 has-checked:ring-line-strong has-focus-visible:outline-2 has-focus-visible:outline-accent hover:text-ink"
          >
            <input
              type="radio"
              name={groupName}
              value={option.id}
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Tactile Swiss-Studio slider with monospaced value readout and - / + steppers. */
export function SliderField({
  label,
  value,
  min,
  max,
  step,
  unit = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const decimals = step < 0.1 ? 2 : step < 1 ? 1 : 0;
  const clamp = (n: number) => {
    const rounded = Number(n.toFixed(decimals));
    return Math.min(max, Math.max(min, rounded));
  };
  const formatted = `${Number(value.toFixed(decimals))}${unit ? ` ${unit}` : ""}`;

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-medium text-ink-muted">
          {label}
        </label>
        <output
          htmlFor={id}
          className="rounded-[4px] border border-line bg-paper px-1.5 py-0.5 font-mono text-[0.72rem] font-medium text-ink tabular-nums"
        >
          {formatted}
        </output>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(clamp(value - step))}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-35"
        >
          −
        </button>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(clamp(Number(e.target.value)))}
          className="h-1 w-full cursor-pointer appearance-none rounded-none bg-line-strong accent-ink"
        />
        <button
          type="button"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(clamp(value + step))}
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-[4px] border border-line bg-surface font-mono text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-35"
        >
          +
        </button>
      </div>
    </div>
  );
}

/** Accessible toggle switch for boolean design options. */
export function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-xs font-medium text-ink-muted">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-md border transition-colors duration-150 ${
          checked ? "border-ink bg-ink" : "border-line-strong bg-paper-deep"
        }`}
      >
        <span
          className={`inline-block size-4 rounded-[3px] bg-surface transition-transform duration-150 ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
