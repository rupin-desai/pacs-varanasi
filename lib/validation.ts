import { z } from "zod";

import { SPECIALITY_OPTIONS, STATE_OPTIONS } from "@/lib/options";

// Accepts the ways doctors actually type an Indian mobile number
// (+91 98765 43210, 098765-43210, 9876543210) and normalises to 10 digits.
export function normalizeMobile(value: string) {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);

  return digits;
}

export const registrationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(120, "Name is too long"),
  email: z.email("Enter a valid email id").trim().max(160, "Email is too long"),
  mobile: z
    .string()
    .transform(normalizeMobile)
    .refine((v) => /^[6-9]\d{9}$/.test(v), "Enter a valid 10-digit mobile number"),
  speciality: z.enum(SPECIALITY_OPTIONS, "Select your speciality"),
  state: z.enum(STATE_OPTIONS, "Select your state"),
  city: z.string().trim().max(80, "City is too long").default(""),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

export function formatZodError(error: z.ZodError) {
  return error.issues.map((issue) => issue.message).join(" ");
}
