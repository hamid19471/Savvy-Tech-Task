import { tv } from "tailwind-variants";

export const InputStyle = tv({
  base: "w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2",
  variants: {
    variant: {
      primary: "border-blue-500 text-blue-800 focus:border-blue-500",
      secondary: "border-gray-300 text-gray-800 focus:border-gray-300",
      danger: "border-red-500 text-red-800 focus:border-red-500",
      warning: "border-yellow-500 text-yellow-800 focus:border-yellow-500",
      success: "border-green-500 text-green-800 focus:border-green-500",
      info: "border-blue-500 text-blue-800 focus:border-blue-500",
    },
    size: {
      sm: "p-2 text-sm",
      md: "p-2 text-base",
      lg: "p-2 text-lg",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});
