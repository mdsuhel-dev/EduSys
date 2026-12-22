import { z } from "zod";

const ALLOWED_DOMAINS = ["gmail.com", "outlook.com"];

export const authSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "email is too big")
    .email("Invalid email address")
    .refine(
      (email) => {
        const domain = email.split("@")[1];
        return ALLOWED_DOMAINS.includes(domain);
      },
      { message: "Only @gmail.com and @outlook.com emails are allowed" }
    ),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(16, "Password must not exceed 16 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one symbol"),
});


// Extend authSchema for Signup with confirmPassword matching
export const signupSchema = authSchema
  .extend({
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // Attaches the error directly to confirmPassword
  });
