import z from "zod";

export const formValidation = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  subtitle: z.string().min(1, { message: "Subtitle is required" }),
});

export type FormValidationType = z.infer<typeof formValidation>;
