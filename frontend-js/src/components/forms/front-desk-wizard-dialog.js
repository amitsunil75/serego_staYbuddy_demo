"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/primitives";
import { MaterioForm, MaterioSubmitButton } from "@/components/forms/materio-form";
import { MaterioFormStepper } from "@/components/forms/materio-form-stepper";
import { useToastStore } from "@/store/toast-store";

export function FrontDeskWizardDialog({
  open,
  onOpenChange,
  title,
  description,
  steps,
  initialValues,
  submitLabel = "Save",
  onSubmit,
}) {
  const [values, setValues] = useState(() => ({ ...(initialValues ?? {}) }));
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const stepConfigs = steps.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description,
    fieldNames: [],
  }));

  const active = steps.find((s) => s.id === currentStep) ?? steps[0];
  const isLast = currentStep >= steps.length;

  useEffect(() => {
    if (open) {
      setValues({ ...(initialValues ?? {}) });
      setCurrentStep(1);
    }
  }, [open, initialValues]);

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function validateStep() {
    const err = active?.validate?.(values);
    if (err) {
      useToastStore.getState().show(err, "error");
      return false;
    }
    return true;
  }

  function handleNext() {
    if (!validateStep()) return;
    setCurrentStep((s) => Math.min(s + 1, steps.length));
  }

  function handleBack() {
    setCurrentStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isLast) {
      for (const step of steps) {
        const err = step.validate?.(values);
        if (err) {
          useToastStore.getState().show(`${step.title}: ${err}`, "error");
          setCurrentStep(step.id);
          return;
        }
      }
    } else if (!validateStep()) {
      return;
    }
    if (!isLast) {
      handleNext();
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit?.(values);
      onOpenChange(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[min(92vh,720px)] max-w-3xl flex-col gap-0 p-0">
        <DialogHeader className="shrink-0 border-b border-[#E0E5F2] bg-[#FAFBFF]" onClose={() => onOpenChange(false)}>
          <DialogTitle>{title}</DialogTitle>
          {(description || active?.description) && (
            <DialogDescription>{active?.description ?? description}</DialogDescription>
          )}
        </DialogHeader>

        <div className="wizard-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-3 [scrollbar-gutter:stable]">
          {steps.length > 1 && (
            <MaterioFormStepper steps={stepConfigs} currentStep={currentStep} className="mb-3" />
          )}

          <MaterioForm onSubmit={handleSubmit} className="gap-3">
            {active?.render({ values, setField })}

            <DialogFooter className="sticky bottom-0 mt-4 border-t border-[#E0E5F2] bg-white/95 px-0 py-4 backdrop-blur-sm">
              <Button
                type="button"
                variant="outline"
                className="rounded-lg border-[#E0E5F2]"
                onClick={() => onOpenChange(false)}
              >
                Close
              </Button>
              <div className="flex flex-wrap gap-2">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    className="rounded-lg border-[#E0E5F2]"
                    onClick={handleBack}
                  >
                    Back
                  </Button>
                )}
                {!isLast ? (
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
