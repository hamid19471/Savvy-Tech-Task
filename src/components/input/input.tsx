import type { FC } from "react";
import type { InputProps } from "./input.types";
import { InputStyle } from "./input.style";

export const Input: FC<InputProps> = ({
  variant = "primary",
  size = "md",
  className,
  label,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2 text-sm font-medium">
      {label && <label>{label}</label>}
      <input
        type="text"
        className={InputStyle({ variant, size, class: className })}
        {...props}
      />
    </div>
  );
};
