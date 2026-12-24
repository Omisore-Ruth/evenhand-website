import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  return children ? <p id={id} className="mt-1.5 font-bold text-error">{children}</p> : null;
}

export function TextField({ label, field, error, ...input }: { label: string; field: UseFormRegisterReturn; error?: string } & React.ComponentProps<"input">) {
  return (
    <div>
      <Label htmlFor={field.name} className="mb-2">{label}</Label>
      <Input id={field.name} aria-invalid={Boolean(error)} aria-describedby={error ? `${field.name}-error` : undefined} {...input} {...field} />
      <FieldError id={`${field.name}-error`}>{error}</FieldError>
    </div>
  );
}

// Native radio buttons and checkboxes, so the form still works before the page's script loads.
export function Choices({ legend, options, field, error, multiple = false }: { legend: string; multiple?: boolean; options: Record<string, string>; field: UseFormRegisterReturn; error?: string }) {
  return (
    <fieldset aria-describedby={error ? `${field.name}-error` : undefined}>
      <legend className="mb-2 text-lg leading-snug font-bold">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {Object.entries(options).map(([value, label]) => (
          <label key={value} className="flex min-h-13 cursor-pointer items-center gap-3 rounded-full border-2 border-ink/60 px-4 transition-colors duration-200 hover:border-plum has-checked:border-plum has-checked:bg-plum has-checked:text-white">
            <input type={multiple ? "checkbox" : "radio"} value={value} className="size-5 accent-marigold" {...field} />
            {label}
          </label>
        ))}
      </div>
      <FieldError id={`${field.name}-error`}>{error}</FieldError>
    </fieldset>
  );
}
