
import { z } from "zod";

import {
  emailSchema,
  phoneSchema,
} from "../common/common.schema";

// Password validation
export const passwordSchema = z
  .string()
  .min(8, "Password must contain at least 8 characters")
  .max(128, "Password cannot exceed 128 characters");

// Customer registration validation
export const registerSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "First name must contain at least 2 characters")
    .max(50, "First name cannot exceed 50 characters"),

  lastName: z
    .string()
    .trim()
    .min(2, "Last name must contain at least 2 characters")
    .max(50, "Last name cannot exceed 50 characters"),

  email: emailSchema,

  phone: phoneSchema.optional(),

  password: passwordSchema,
});

// Customer login validation
export const loginSchema = z.object({
  email: emailSchema,

  password: z
    .string()
    .min(1, "Password is required")
    .max(128, "Password is too long"),
});

// Request a password reset
export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

// Reset password using a reset token
export const resetPasswordSchema = z.object({
  token: z
    .string()
    .min(1, "Reset token is required")
    .max(512, "Invalid reset token"),

  newPassword: passwordSchema,
});

// Change password for a logged-in user
export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, "Current password is required")
    .max(128, "Current password is too long"),

  newPassword: passwordSchema,
});

// Verify customer email using a verification token
export const verifyEmailSchema = z.object({
  token: z
    .string()
    .min(1, "Verification token is required")
    .max(512, "Invalid verification token"),
});

// Request or resend an email verification link
export const resendVerificationSchema = z.object({
  email: emailSchema,
});

// Generate TypeScript types from our schemas
export type RegisterInput = z.infer<
  typeof registerSchema
>;

export type LoginInput = z.infer<
  typeof loginSchema
>;

export type ForgotPasswordInput = z.infer<
  typeof forgotPasswordSchema
>;

export type ResetPasswordInput = z.infer<
  typeof resetPasswordSchema
>;

export type ChangePasswordInput = z.infer<
  typeof changePasswordSchema
>;

export type VerifyEmailInput = z.infer<
  typeof verifyEmailSchema
>;

export type ResendVerificationInput = z.infer<
  typeof resendVerificationSchema
>;
