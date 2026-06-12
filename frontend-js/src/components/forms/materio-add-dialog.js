"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/primitives";
import {
  MaterioForm,
  MaterioFormField,
  MaterioFormRow,
  MaterioInput,
  MaterioSelectField,
  MaterioSubmitButton,
  MaterioTextarea,
} from "@/components/forms/materio-form";
import { MaterioFormStepper } from "@/components/forms/materio-form-stepper";
import {
  buildFormSteps,
  getStepFields,
  validateStepFields,
} from "@/components/forms/materio-form-steps";
import { useToastStore } from "@/store/toast-store";

function buildInitialValues(fields, initialValues) {
  return Object.fromEntries(
    fields.map((f) => [f.name, initialValues?.[f.name] ?? f.defaultValue ?? ""])
  );
}

function layoutFields(fields) {
  const rowPairs = [];
  let buffer = [];

  for (const field of fields) {
    if (field.colSpan === 2) {
      if (buffer.length) {
        rowPairs.push(buffer);
        buffer = [];
      }
      rowPairs.push([field]);
    } else {
      buffer.push(field);
      if (buffer.length === 2) {
        rowPairs.push(buffer);
        buffer = [];
      }
    }
  }
  if (buffer.length) rowPairs.push(buffer);

  return rowPairs;
}

export function MaterioFormDialog({
  open,
  onOpenChange,
  title,
  description,
  fields,
  stepLabels,
  submitLabel = "Submit",
  initialValues,
  onSubmit,
  onFieldChange,
}) {
  const steps = useMemo(
    () => buildFormSteps(fields, stepLabels),
    [fields, stepLabels]
  );
  const isMultiStep = steps.length > 1;

  const [values, setValues] = useState(() => buildInitialValues(fields, initialValues));
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const activeStep = steps.find((s) => s.id === currentStep) ?? steps[0];
  const visibleFields = activeStep ? getStepFields(fields, activeStep) : fields;
  const isLastStep = currentStep >= steps.length;

  useEffect(() => {
    if (open) {
      setValues(buildInitialValues(fields, initialValues));
      setCurrentStep(1);
    }
  }, [open, fields, initialValues]);

  function setField(name, value) {
    setValues((prev) => {
      let next = { ...prev, [name]: value };
      if (onFieldChange) {
        const patch = onFieldChange(name, value, next);
        if (patch) {
          for (const [key, val] of Object.entries(patch)) {
            if (val !== undefined) next[key] = val;
          }
        }
      }
      return next;
    });
  }

  function validateCurrentStep() {
    const missing = validateStepFields(visibleFields, values);
    if (missing.length > 0) {
      useToastStore.getState().show(`Please fill: ${missing.map((f) => f.label).join(", ")}`, "error");
      return false;
    }
    return true;
  }

  function handleNext() {
    if (!validateCurrentStep()) return;
    setCurrentStep((s) => Math.min(s + 1, steps.length));
  }

  function handleBack() {
    setCurrentStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    if (!isLastStep) {
      handleNext();
      return;
    }

    const missing = validateStepFields(fields, values);
    if (missing.length > 0) {
      useToastStore.getState().show(`Please fill: ${missing.map((f) => f.label).join(", ")}`, "error");
      return;
    }

    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(values);
      } else {
        useToastStore.getState().show(`${title} saved (demo)`, "success");
      }
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }

  function renderField(field) {
    const common = {
      required: field.required,
      helperText: field.helperText,
    };

    if (field.type === "select" && field.options) {
      return (
        <MaterioSelectField
          key={field.name}
          label={field.label}
          value={values[field.name]}
          onValueChange={(v) => v && setField(field.name, v)}
          placeholder={field.placeholder}
          options={field.options}
          {...common}
        />
      );
    }

    if (field.type === "textarea") {
      const val = values[field.name] ?? "";
      return (
        <MaterioFormField key={field.name} label={field.label} htmlFor={field.name} filled={Boolean(String(val).trim())} {...common}>
          <MaterioTextarea
            id={field.name}
            value={val}
            onChange={(e) => setField(field.name, e.target.value)}
            placeholder={field.placeholder}
          />
        </MaterioFormField>
      );
    }

    const val = values[field.name] ?? "";
    return (
      <MaterioFormField
        key={field.name}
        label={field.label}
        htmlFor={field.name}
        filled={Boolean(String(val).trim())}
        {...common}
      >
        <MaterioInput
          id={field.name}
          type={field.type ?? "text"}
          value={val}
          onChange={(e) => setField(field.name, e.target.value)}
          placeholder={field.placeholder}
        />
      </MaterioFormField>
    );
  }

  const rowPairs = layoutFields(visibleFields);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[min(88vh,680px)] max-w-md gap-0 p-0 sm:max-w-lg">
        <DialogHeader className="border-b border-[#E0E5F2] bg-[#FAFBFF]" onClose={() => onOpenChange(false)}>
          <DialogTitle>{title}</DialogTitle>
          {(description || activeStep?.description) && (
            <DialogDescription>
              {isMultiStep && activeStep?.description ? activeStep.description : description}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="wizard-scroll overflow-y-auto px-5 py-4">
          {isMultiStep && (
            <MaterioFormStepper steps={steps} currentStep={currentStep} />
          )}

          <MaterioForm onSubmit={handleSubmit} className="gap-4">
            {rowPairs.map((row, idx) =>
              row.length === 2 ? (
                <MaterioFormRow key={idx} cols={2}>
                  {row.map(renderField)}
                </MaterioFormRow>
              ) : (
                <div key={idx} className="col-span-full">
                  {row.map(renderField)}
                </div>
              )
            )}

            <DialogFooter className="mt-4 border-t border-[#E0E5F2] bg-[#FAFBFF] px-0 py-4">
              <Button
                type="button"
                variant="outline"
                className="rounded-lg border-[#E0E5F2] text-[#707EAE]"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>

              <div className="flex flex-wrap gap-2">
                {isMultiStep && currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-lg border-[#E0E5F2]"
                    onClick={handleBack}
                  >
                    Back
                  </Button>
                )}
                {isMultiStep && !isLastStep ? (
                  <Button
                    type="button"
                    className="rounded-lg"
                    onClick={handleNext}
                  >
                    Next
                  </Button>
                ) : (
                  <MaterioSubmitButton disabled={submitting}>
                    {submitting ? "Saving…" : submitLabel}
                  </MaterioSubmitButton>
                )}
              </div>
            </DialogFooter>
          </MaterioForm>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** @deprecated Use MaterioFormDialog */
export const MaterioAddDialog = MaterioFormDialog;

/** Build demo form fields from table column headers */
export function fieldsFromColumns(columns, overrides) {
  return columns
    .filter((c) => c.key !== "status" && !String(c.key).startsWith("_"))
    .map((col) => ({
      name: String(col.key),
      label: col.header.replace(/\s*\(.*?\)\s*/g, "").trim(),
      placeholder: `Enter ${col.header.toLowerCase()}`,
      required: ["name", "guest", "number", "type", "mobile"].includes(String(col.key)),
      ...(overrides?.[String(col.key)] ?? {}),
    }));
}
