import type { ButtonHTMLAttributes } from "react";
import type { BaseComponentType } from "../../types/base-component.type";
import type { VariantType } from "../../types/variant.type";
import type { SizeType } from "../../types/size.type";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  BaseComponentType & {
    variant?: VariantType;
    size?: SizeType;
    fullWidth?: boolean;
  };
