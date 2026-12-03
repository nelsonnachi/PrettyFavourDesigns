import { z } from "zod";

// ============================================================
// USER ROLE
// ============================================================

export const userRoleSchema = z.enum([
  "customer",
  "admin",
  "super_admin",
]);

export const userStatusSchema = z.enum([
  "active",
  "inactive",
  "suspended",
]);

// ============================================================
// CREATE USER
// ============================================================

export const createUserSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address"),

  firstName: z
    .string()
    .trim()
    .min(1, "First name cannot be empty")
    .max(100, "First name is too long")
    .optional(),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name cannot be empty")
    .max(100, "Last name is too long")
    .optional(),

  phone: z
    .string()
    .trim()
    .min(7, "Invalid phone number")
    .max(30, "Phone number is too long")
    .optional(),

  status: userStatusSchema.optional(),
  role: userRoleSchema.optional(),
});

// ============================================================
// UPDATE USER
// ============================================================

export const updateUserSchema =
  createUserSchema.partial();

// ============================================================
// UPDATE MY PROFILE
// ============================================================

export const updateMyProfileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name cannot be empty")
    .max(100, "First name is too long")
    .optional(),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name cannot be empty")
    .max(100, "Last name is too long")
    .optional(),

  phone: z
    .string()
    .trim()
    .min(7, "Invalid phone number")
    .max(30, "Phone number is too long")
    .nullable()
    .optional(),
});

// ============================================================
// ADMIN USER UPDATE
// ============================================================

export const updateAdminUserSchema = z.object({
  status: userStatusSchema.optional(),
  isBanned: z.boolean().optional(),
  role: userRoleSchema.optional(),
}).transform(({ isBanned, ...data }) => ({
  ...data,
  ...(data.status === undefined && isBanned !== undefined
    ? { status: isBanned ? "suspended" as const : "active" as const }
    : {}),
}));

// ============================================================
// ADMIN USERS QUERY
// ============================================================

export const adminUsersQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1),

  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(100)
    .default(10),

  search: z
    .string()
    .trim()
    .default(""),

  status: z
    .enum([
      "all",
      "active",
      "banned",
      "inactive",
      "suspended",
    ])
    .default("all"),

  role: z
    .enum([
      "all",
      "customer",
      "admin",
      "super_admin",
    ])
    .default("all"),

  sort: z
    .enum([
      "newest",
      "oldest",
      "name_asc",
      "name_desc",
    ])
    .default("newest"),
});

// ============================================================
// PARAMS
// ============================================================

export const userIdParamSchema = z.object({
  id: z.string().uuid("Invalid user ID"),
});