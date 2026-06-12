"use client";

import { CheckCircle2, X, XCircle } from "lucide-react";
import { useToastStore } from "@/store/toast-store";

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[100] flex w-full max-w-sm flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lg backdrop-blur-sm ${
            t.type === "error"
              ? "border-[#EE5D50]/20 bg-white text-[#EE5D50]"
              : "border-[#05CD99]/20 bg-white text-[#2B3674]"
          }`}
        >
          {t.type === "error" ? (
            <XCircle className="mt-0.5 size-5 shrink-0 text-[#EE5D50]" />
          ) : (
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#05CD99]" />
          )}
          <p className="flex-1 text-sm font-medium">{t.message}</p>
          <button type="button" onClick={() => dismiss(t.id)} className="text-[#A3AED0] hover:text-[#2B3674]">
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
