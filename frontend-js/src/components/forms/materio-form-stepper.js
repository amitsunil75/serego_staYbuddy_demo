"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function MaterioFormStepper({ steps, currentStep, className }) {
  if (steps.length <= 1) return null;

  return (
    <div className={cn("mb-4 rounded-xl bg-[#F4F7FE] p-3", className)}>
      <div className="flex items-center justify-between gap-1">
        {steps.map((step, index) => {
          const isComplete = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isLast = index === steps.length - 1;

          return (
            <div key={step.id} className="flex min-w-0 flex-1 items-center">
              <div className="flex min-w-0 flex-col items-center gap-1">
                <div className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                  isComplete && "border-[#8C57FF]/50 bg-[#8C57FF]/15 text-[#8C57FF]",
                  isActive && "border-[#8C57FF] bg-[#8C57FF] text-white",
                  !isComplete && !isActive && "border-[rgb(46_38_61/0.22)] bg-white text-[rgb(46_38_61/0.5)]"
                )}>
                  {isComplete ? <Check className="size-3.5" /> : step.id}
                </div>
                <span className={cn("hidden max-w-[5.5rem] truncate text-center text-[10px] leading-tight sm:block", isActive ? "font-medium text-[#8C57FF]" : "text-[rgb(46_38_61/0.6)]")}>
                  {step.title}
                </span>
              </div>
              {!isLast && (
                <div className={cn("mx-1 mb-4 h-0.5 flex-1 rounded-full sm:mb-5", step.id < currentStep ? "bg-[#8C57FF]/40" : "bg-[rgb(46_38_61/0.12)]")} />
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-2 text-center text-xs text-[rgb(46_38_61/0.7)] sm:hidden">
        {steps.find((s) => s.id === currentStep)?.title}
      </p>
    </div>
  );
}
