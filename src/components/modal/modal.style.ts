import { tv } from "tailwind-variants";

export const modalOverlay = tv({
  base: "fixed inset-0 bg-black/50 flex items-center justify-center z-50",
});

export const modalContent = tv({
  base: "bg-white rounded-lg shadow-lg p-6 max-w-lg w-full relative animate-fadeIn",
});
