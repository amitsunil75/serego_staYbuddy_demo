import { cn } from "@/lib/utils";

export function FormLabel({ children, required, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#2B3674]">
      {children}
      {required && <span className="text-[#EE5D50]"> *</span>}
    </label>
  );
}

export function FormInput({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  error,
  helperText,
  readOnly,
  maxLength,
  inputMode,
}) {
  return (
    <div className={error ? "has-error" : ""}>
      {label && <FormLabel htmlFor={id || name} required={required}>{label}</FormLabel>}
      <input
        id={id || name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        readOnly={readOnly}
        maxLength={maxLength}
        inputMode={inputMode}
        className={cn(
          "input-field",
          error && "border-[#EE5D50]/40 bg-[#EE5D50]/5 focus:border-[#EE5D50] focus:ring-[#EE5D50]/20",
          readOnly && "cursor-not-allowed opacity-70"
        )}
      />
      {error && <p className="mt-1.5 text-xs text-[#EE5D50]">{error}</p>}
      {!error && helperText && <p className="mt-1.5 text-xs text-[#A3AED0]">{helperText}</p>}
    </div>
  );
}

export function FormSelect({ id, name, label, value, onChange, options, required, error, placeholder = "Select…" }) {
  return (
    <div>
      {label && <FormLabel htmlFor={id || name} required={required}>{label}</FormLabel>}
      <select
        id={id || name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={cn(
          "input-field appearance-none bg-[#F4F7FE]",
          error && "border-[#EE5D50]/40 bg-[#EE5D50]/5"
        )}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-xs text-[#EE5D50]">{error}</p>}
    </div>
  );
}

export function FormTextarea({ id, name, label, value, onChange, required, error, rows = 3, placeholder }) {
  return (
    <div>
      {label && <FormLabel htmlFor={id || name} required={required}>{label}</FormLabel>}
      <textarea
        id={id || name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder={placeholder}
        className={cn("input-field min-h-[88px] resize-y", error && "border-[#EE5D50]/40 bg-[#EE5D50]/5")}
      />
      {error && <p className="mt-1.5 text-xs text-[#EE5D50]">{error}</p>}
    </div>
  );
}

export function FormRow({ children, cols = 2 }) {
  return (
    <div className={cn("grid gap-4", cols === 1 ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2")}>
      {children}
    </div>
  );
}
