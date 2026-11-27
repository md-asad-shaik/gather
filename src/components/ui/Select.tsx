import { cn } from "@/lib/cn";
import { forwardRef, type SelectHTMLAttributes } from "react";

type Props = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
};

export const Select = forwardRef<HTMLSelectElement, Props>(function Select(
  { className, label, error, options, placeholder, id, ...props },
  ref,
) {
  const selectId = id ?? props.name;
  return (
    <label className="block space-y-1.5">
      {label ? (
        <span className="text-sm font-medium text-ink">{label}</span>
      ) : null}
      <select
        ref={ref}
        id={selectId}
        className={cn(
          "h-11 w-full appearance-none rounded-xl border border-line bg-surface px-3 text-sm text-ink transition-colors duration-150 focus:border-accent focus:outline-none",
          error && "border-danger",
          className,
        )}
        {...props}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  );
});
