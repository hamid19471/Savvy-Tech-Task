import { tv } from "tailwind-variants";

export const InputStyle = tv({
  base: "w-full p-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 placeholder:text-gray-500 placeholder:text-sm placeholder:font-medium ring-0",
  variants: {
    variant: {
      primary: "border-blue-500 focus:border-blue-500 ring-blue-500",
      secondary: "border-gray-300 focus:border-gray-300 ring-gray-300",
      danger: "border-red-500 focus:border-red-500 ring-red-500",
      warning: "border-yellow-500 focus:border-yellow-500 ring-yellow-500",
      success: "border-green-500 focus:border-green-500 ring-green-500",
      info: "border-blue-500 focus:border-blue-500 ring-blue-500",
    },
    size: {
      sm: "p-2 text-sm",
      md: "p-2 text-base",
      lg: "p-2 text-lg",
    },
    hasError: {
      true: "border-red-500 text-red-800 focus:border-red-500",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
