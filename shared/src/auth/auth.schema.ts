import { z } from 'zod';

const ALLOWED_EMAIL_DOMAINS = ['gmail.com', 'outlook.com'];

export const authCredentialsSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, 'Email is too long')
    .email('Invalid email address')
    .refine(
      (email) => ALLOWED_EMAIL_DOMAINS.includes(email.split('@')[1] ?? ''),
      { message: 'Only Gmail and Outlook email addresses are allowed' },
    ),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(16, 'Password must not exceed 16 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one symbol'),
});

export const signupSchema = authCredentialsSchema
  .extend({
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const verifyEmailSchema = z.object({
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'OTP must contain exactly 6 digits'),
});
