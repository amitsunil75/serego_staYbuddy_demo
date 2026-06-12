"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FormInput, FormSelect, FormTextarea, FormRow } from "@/components/forms/FormField";
import { Button } from "@/components/ui/primitives";
import { useToastStore } from "@/store/toast-store";

function buildInitial(fields, initialValues = {}) {
  return Object.fromEntries(
    fields.map((f) => [f.name, initialValues[f.name] ?? f.defaultValue ?? ""])
  );
}

function validateFields(fields, values) {
  const errors = {};
  for (const f of fields) {
    if (f.required && !String(values[f.name] ?? "").trim()) {
      errors[f.name] = `${f.label} is required`;
    }
    if (f.type === "number" && values[f.name] && Number.isNaN(Number(values[f.name]))) {
      errors[f.name] = "Enter a valid number";
    }
    if (f.validate) {
      const msg = f.validate(values[f.name], values);
      if (msg) errors[f.name] = msg;
    }
  }
  return errors;
}

export function FormDialog({
  open,
  onOpenChange,
  title,
  description,
  fields = [],
  submitLabel = "Save",
  successMessage,
  initialValues,
  onSubmit,
}) {
  const toast = useToastStore((s) => s.show);
  const [values, setValues] = useState(() => buildInitial(fields, initialValues));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (open) {
      setValues(buildInitial(fields, initialValues));
      setErrors({});
    }
  }, [open, fields, initialValues]);

  if (!open) return null;

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validateFields(fields, values);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit?.(values);
      toast(successMessage || `${submitLabel} completed successfully`);
      onOpenChange(false);
    } catch (err) {
      toast(err.message || "Something went wrong", "error");
    } finally {
      setSubmitting(false);
    }
  }

  const rows = [];
  let buffer = [];
  for (const field of fields) {
    if (field.colSpan === 2) {
      if (buffer.length) { rows.push(buffer); buffer = []; }
      rows.push([field]);
    } else {
      buffer.push(field);
      if (buffer.length === 2) { rows.push(buffer); buffer = []; }
    }
  }
  if (buffer.length) rows.push(buffer);

  function renderField(field) {
    const common = {
      name: field.name,
      label: field.label,
      value: values[field.name] ?? "",
      onChange: (e) => setField(field.name, e.target.value),
      required: field.required,
      error: errors[field.name],
      placeholder: field.placeholder,
      helperText: field.helperText,
    };

    if (field.type === "select") {
      return <FormSelect key={field.name} {...common} options={field.options || []} />;
    }
    if (field.type === "textarea") {
      return <FormTextarea key={field.name} {...common} rows={field.rows || 3} />;
    }
    return (
      <FormInput
        key={field.name}
        {...common}
        type={field.type || "text"}
        readOnly={field.readOnly}
        maxLength={field.maxLength}
        inputMode={field.inputMode}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-[#2B3674]/40 backdrop-blur-[2px]"
        onClick={() => onOpenChange(false)}
        aria-label="Close dialog"
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-[#4318FF]/10 bg-white shadow-2xl">
        <div className="border-b border-[#4318FF]/8 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-[#2B3674]">{title}</h2>
              {description && <p className="mt-1 text-sm text-[#707EAE]">{description}</p>}
            </div>
            <button type="button" onClick={() => onOpenChange(false)} className="rounded-lg p-2 text-[#A3AED0] hover:bg-[#F4F7FE] hover:text-[#4318FF]">
              <X className="size-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[min(70vh,560px)] overflow-y-auto px-6 py-5">
          <div className="space-y-4">
            {rows.map((row, i) => (
              <FormRow key={i} cols={row.length === 1 && row[0].colSpan === 2 ? 1 : row.length}>
                {row.map(renderField)}
              </FormRow>
            ))}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#4318FF]/8 pt-5 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={submitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Saving…" : submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
