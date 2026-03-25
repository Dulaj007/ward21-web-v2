import { useId } from "react";

/** A labelled input with its error message. */
export default function Field({ label, error, long = false, ...input }) {
  const id = useId();
  const Tag = long ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-sign text-lg leading-none text-bone/80">
        {label}
      </label>
      <Tag
        id={id}
        rows={long ? 4 : undefined}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-warn">
          {error}
        </p>
      )}
    </div>
  );
}
