"use client";

import { useActionState, type ComponentProps, type ReactNode } from "react";
import type { FormState } from "@/app/actions/auth";
import { buttonClass } from "@/components/ui/Button";

export const inputClass = "mt-1 block min-h-11 w-full rounded-xl border border-blush bg-white px-4 text-sm";

export function Field({ label, ...props }: { label: string } & ComponentProps<"input">) {
  return (
    <label className="block text-left text-sm">
      {label}
      <input {...props} className={inputClass} />
    </label>
  );
}

type Action = (state: FormState, form: FormData) => Promise<FormState>;

type Fields = Omit<ComponentProps<typeof Field>, "label"> & { label: string; name: string };

/** A form with labelled inputs, a submit button and the server's reply. */
export function ActionForm({ action, fields, submit, children }: { action: Action; fields: Fields[]; submit: string; children?: ReactNode }) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <form action={formAction} className="space-y-4">
      {fields.map((f) => (
        <Field key={f.name} {...f} defaultValue={state.values?.[f.name] ?? f.defaultValue} />
      ))}
      {children}
      {state.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
      {state.message && <p role="status" className="text-sm text-mocha-deep">{state.message}</p>}
      <button type="submit" disabled={pending} className={buttonClass("solid", "w-full")}>
        {pending ? "Please wait…" : submit}
      </button>
    </form>
  );
}
