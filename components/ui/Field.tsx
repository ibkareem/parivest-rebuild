import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

type FieldBase = { label: string; error?: string; hint?: string; id: string };

type InputProps = FieldBase & Omit<InputHTMLAttributes<HTMLInputElement>, "id">;
type TextareaProps = FieldBase & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">;
type SelectProps = FieldBase & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> & { children: ReactNode };

function FieldMessage({ id, hint, error }: Pick<FieldBase, "id" | "hint" | "error">) {
  return <>{error ? <span className="field-error" id={`${id}-error`}>{error}</span> : hint ? <span className="field-hint" id={`${id}-hint`}>{hint}</span> : null}</>;
}

export function Input({ label, error, hint, id, className = "", ...props }: InputProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>{label}</label>
      <input id={id} className={`field-control ${className}`.trim()} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function Textarea({ label, error, hint, id, className = "", ...props }: TextareaProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>{label}</label>
      <textarea id={id} className={`field-control field-textarea ${className}`.trim()} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function Select({ label, error, hint, id, className = "", children, ...props }: SelectProps) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>{label}</label>
      <select id={id} className={`field-control ${className}`.trim()} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props}>{children}</select>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function Checkbox({ id, label, error, ...props }: FieldBase & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "type">) {
  return (
    <div className="field-group">
      <label className="checkbox-label" htmlFor={id}><input id={id} type="checkbox" aria-invalid={Boolean(error)} {...props} /><span>{label}</span></label>
      {error ? <span className="field-error">{error}</span> : null}
    </div>
  );
}

export function Radio({ id, name, label, ...props }: { id: string; name: string; label: string } & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "name" | "type">) {
  return <label className="checkbox-label" htmlFor={id}><input id={id} name={name} type="radio" {...props} /><span>{label}</span></label>;
}
