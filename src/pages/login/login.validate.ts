import { z } from "zod";

export const loginValidate = z.object({
  username: z
    .string()
    .regex(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, {
      message: "Email is not valid",
    })
    .min(1, { message: "Username is required" }),

  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters" })
    .regex(/[a-z]/, {
      message: "Password must be at least one lowercase letter",
    })
    .regex(/[A-Z]/, {
      message: "Password must be at least one uppercase letter",
    })
    .regex(/[0-9]/, { message: "Password must be at least one number" })
    .regex(/[!@#$%^&*]/, {
      message: "Password must be at least one special character (!@#$%^&*)",
    }),
});

export type LoginValidateType = z.infer<typeof loginValidate>;
