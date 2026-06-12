"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Dialog({ open, onOpenChange, children }) {
  useEffect(() => {
    if (open) {
      document.body.classList.add("dialog-open");
      return () => document.body.classList.remove("dialog-open");
    }
  }, [open]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && open) onOpenChange(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[#2B3674]/45 backdrop-blur-[3px]"
        onClick={() => onOpenChange(false)}
        aria-label="Close"
      />
      <div
        className="relative z-10 flex w-full max-h-[92vh] justify-center"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}

export function DialogContent({ className, children, showClose }) {
  return (
    <div className={cn("dialog-panel mx-auto flex w-full flex-col overflow-hidden rounded-xl border border-[#E0E5F2] bg-white shadow-2xl", className)}>
      {showClose && (
        <button
          type="button"
          onClick={() => {}}
          className="sr-only"
          aria-hidden
        />
      )}
      {children}
    </div>
  );
}

export function DialogHeader({ className, children, onClose }) {
  return (
    <div className={cn("relative shrink-0 px-5 py-4", className)}>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#A3AED0] transition hover:bg-[#F4F7FE] hover:text-[#4318FF]"
          aria-label="Close dialog"
        >
          <X className="size-5" />
        </button>
      )}
      {children}
    </div>
  );
}

export function DialogTitle({ className, children }) {
  return <h2 className={cn("pr-8 font-[family-name:var(--font-poppins)] text-lg font-semibold text-[#2B3674]", className)}>{children}</h2>;
}

export function DialogDescription({ className, children }) {
  return <p className={cn("mt-1 text-sm text-[#707EAE]", className)}>{children}</p>;
}

export function DialogFooter({ className, children }) {
  return (
    <div className={cn("flex w-full flex-wrap items-center justify-between gap-3", className)}>
      {children}
    </div>
  );
}
