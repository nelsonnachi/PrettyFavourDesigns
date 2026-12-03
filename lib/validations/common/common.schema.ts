
import { z } from "zod";

// Validate UUID database IDs
export const uuidSchema = z.uuid({
  error: "Invalid ID",
});

// Validate email addresses
export const emailSchema = z
  .string()
  .trim()
  .email("Enter a valid email address")
  .max(254, "Email address is too long");

// Validate phone numbers
export const phoneSchema = z
  .string()
  .trim()
  .min(7, "Phone number is too short")
  .max(20, "Phone number is too long");

// Validate URL-friendly slugs
export const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required")
  .max(220, "Slug cannot exceed 220 characters")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers and hyphens only",
  );

// Validate search input
export const searchSchema = z
  .string()
  .trim()
  .max(100, "Search cannot exceed 100 characters");

// Validate pagination
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

// Generate a TypeScript type from the pagination schema
export type PaginationInput = z.infer<
  typeof paginationSchema
>;
