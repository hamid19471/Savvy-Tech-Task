import type { InputHTMLAttributes } from "react";
import type { BaseComponentType } from "../../types/base-component.type";
import type { VariantType } from "../../types/variant.type";
import type { SizeType } from "../../types/size.type";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> &
  BaseComponentType & {
    variant?: VariantType;
    size?: SizeType;
    fullWidth?: boolean;
    label?: string;
    error?: string;
  };
