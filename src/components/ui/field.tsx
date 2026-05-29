import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-200">{label}</span>
      {children}
      {error ? <span className="block text-sm text-red-300">{error}</span> : null}
    </label>
  );
}

export function Input({ className, ...props }: ComponentPropsWithoutRef<"input">) {
  return (
    <input
      className={cn(
        "focus-ring w-full rounded-md border border-line bg-slate-950/70 px-3 py-2.5 text-sm text-white placeholder:text-slate-500",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: ComponentPropsWithoutRef<"textarea">) {
  return (
    <textarea
      className={cn(
        "focus-ring min-h-32 w-full rounded-md border border-line bg-slate-950/70 px-3 py-2.5 text-sm text-white placeholder:text-slate-500",
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: ComponentPropsWithoutRef<"select">) {
  return (
    <select
      className={cn("focus-ring w-full rounded-md border border-line bg-slate-950/70 px-3 py-2.5 text-sm text-white", className)}
      {...props}
    />
  );
}
