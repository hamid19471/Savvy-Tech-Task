import type { FC } from "react";
import type { ButtonProps } from "./button.types";
import { buttonStyle } from "./button.style";

export const Button: FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className,
  isDisabled = false,
  isLoading = false,
  ...props
}) => {
  return (
    <button
      disabled={isDisabled}
      className={buttonStyle({ variant, size, class: className })}
      {...props}
    >
      {isLoading ? "loading..." : children}
    </button>
  );
};
