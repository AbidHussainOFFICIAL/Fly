import { useId, type ReactNode } from "react";
import { IoAlertCircle } from "react-icons/io5";

interface FieldControlProps {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
}

interface FieldProps {
  label: string;
  error?: string;
  className?: string;
  /** Receives the props that tie the control to its label and error. */
  children: (control: FieldControlProps) => ReactNode;
}

export const fieldControlClasses =
  "block w-full border border-morning-blue/70 bg-phthalo-green-3 px-[18px] py-[15px] text-[1.6rem] text-white [color-scheme:dark] placeholder:text-morning-blue focus:border-satin-sheen-gold focus:outline-3 focus:outline-offset-2 focus:outline-satin-sheen-gold/70 aria-invalid:border-error aria-invalid:focus:border-error";

export function Field({ label, error, className, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-[8px] block text-[1.5rem] font-semibold text-white"
      >
        {label}
      </label>

      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}

      {/* The message row is always reserved, so an error never moves the page. */}
      <p
        id={errorId}
        role="alert"
        className="mt-[6px] flex min-h-[22px] items-start gap-[6px] text-fs-8 text-error"
      >
        {error && (
          <IoAlertCircle
            aria-hidden="true"
            className="mt-[2px] shrink-0 text-[16px]"
          />
        )}
        {error}
      </p>
    </div>
  );
}
