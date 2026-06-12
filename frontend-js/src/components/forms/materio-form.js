"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";
import { materioTheme } from "@/lib/materio-theme";
import { Button } from "@/components/ui/primitives";

const labelFloating = cn(
  "pointer-events-none absolute left-3.5 z-10 origin-[0] bg-white px-1 text-[rgb(46_38_61/0.7)] transition-all duration-200",
  "top-2 text-xs",
  "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm",
  "peer-focus:top-2 peer-focus:-translate-y-0 peer-focus:text-xs peer-focus:text-[#8C57FF]",
  "peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:-translate-y-0 peer-[:not(:placeholder-shown)]:text-xs"
);

export function MaterioForm({ className, children, onSubmit, ...props }) {
  return (
    <form className={cn("grid gap-5", className)} onSubmit={onSubmit ?? ((e) => e.preventDefault())} {...props}>
      {children}
    </form>
  );
}

export function MaterioFormRow({ className, children, cols = 1 }) {
  return (
    <div className={cn(cols === 2 ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "col-span-full", className)}>
      {children}
    </div>
  );
}

export function MaterioFormField({ label, helperText, required, className, children, htmlFor, filled }) {
  return (
    <div className={cn("relative", filled && "materio-has-value", className)}>
      {children}
      <label htmlFor={htmlFor} className={labelFloating}>
        {label}{required && <span className="text-[#EE5D50]"> *</span>}
      </label>
      {helperText && <p className="mt-1.5 text-xs text-[#707EAE]">{helperText}</p>}
    </div>
  );
}

export const MaterioInput = forwardRef(function MaterioInput({ className, type, ...props }, ref) {
  const isDateOrTime = type === "date" || type === "time" || type === "datetime-local";
  return (
    <input
      ref={ref}
      type={type}
      data-slot="materio-input"
      className={cn(
        "materio-form-input peer placeholder:text-transparent",
        isDateOrTime && "pt-5",
        className
      )}
      placeholder=" "
      {...props}
    />
  );
});

export const MaterioTextarea = forwardRef(function MaterioTextarea({ className, rows = 4, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      data-slot="materio-textarea"
      rows={rows}
      className={cn("materio-form-input min-h-[7rem] resize-y pt-6 peer placeholder:text-transparent", className)}
      placeholder=" "
      {...props}
    />
  );
});

export function MaterioSelectField({ label, value, onValueChange, placeholder, options, required, helperText, className, disabled }) {
  const id = `materio-select-${label.replace(/\W/g, "-").toLowerCase()}`;
  const controlledValue = value ?? "";
  const hasValue = Boolean(controlledValue);

  return (
    <div className={cn("relative", hasValue && "materio-has-value", className)}>
      <label
        htmlFor={id}
        className={cn(
          "materio-select-label pointer-events-none absolute left-3.5 z-10 bg-white px-1 text-[rgb(46_38_61/0.7)] transition-all duration-200",
          hasValue ? "top-2 text-xs" : "top-1/2 -translate-y-1/2 text-sm"
        )}
      >
        {label}{required && <span className="text-[#EE5D50]"> *</span>}
      </label>
      <select
        id={id}
        value={controlledValue}
        disabled={disabled}
        onChange={(e) => onValueChange?.(e.target.value)}
        className="materio-form-select"
      >
        <option value="" disabled hidden>
          {placeholder || "Select…"}
        </option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {helperText && <p className="mt-1.5 text-xs text-[#707EAE]">{helperText}</p>}
    </div>
  );
}

export function MaterioSubmitButton({ className, children, fullWidth, disabled, ...props }) {
  return (
    <Button
      type="submit"
      disabled={disabled}
      className={cn(
        "h-10 min-w-[100px] rounded-lg bg-[#8C57FF] px-6 text-sm font-semibold text-white hover:bg-[#7E4EE6]",
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </Button>
  );
}

export { materioTheme };
