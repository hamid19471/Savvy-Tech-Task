import { forwardRef } from "react";
import { InputStyle } from "./input.style";
import type { InputProps } from "./input.types";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, variant = "primary", size = "md", className, error, ...props },
    ref
  ) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label className="font-medium text-sm text-gray-700">{label}</label>
        )}
        <input
          ref={ref}
          className={InputStyle({
            variant,
            size,
            hasError: Boolean(error),
            class: className,
          })}
          {...props}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
