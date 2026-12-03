
import "server-only";

import {
  createHash,
  randomBytes,
} from "node:crypto";

import {
  and,
  eq,
  gt,
  isNull,
  sql,
} from "drizzle-orm";

import { db } from "@/db/drizzle";

import {
  users,
  authTokens,
  sessions,
} from "@/db/schema/users";

import { ApiError as AppError } from "@/lib/APIs/api-errors";

import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} from "@/lib/validations/auth/auth.schema";

import {
  hashPassword,
  verifyPassword,
} from "@/lib/auth/password";

import {
  createSession,
  deleteSession,
} from "@/lib/auth/session";

import { getCurrentUser } from "@/lib/auth/current-user";

import { sendEmail } from "@/lib/email/mailer";

import {
  createPasswordResetEmail,
} from "@/lib/email/templates/password-reset";

// Password reset links expire after 30 minutes
const PASSWORD_RESET_DURATION = 30 * 60 * 1000;

// Register a new customer
export async function registerCustomer(input: unknown) {
  // Validate the registration information
  const data = registerSchema.parse(input);

  // Normalize email addresses before checking the database
  const email = data.email.toLowerCase();

  // Check whether the email is already registered
  const [existingUser] = await db
    .select({
      id: users.id,
    })
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);

  if (existingUser) {
    throw new AppError(
      "An account with this email already exists",
      409,
    );
  }

  // Hash the customer's password
  const passwordHash = await hashPassword(data.password);

  // Create the customer account
  const [newUser] = await db
    .insert(users)
    .values({
      firstName: data.firstName,
      lastName: data.lastName,
      email,
      password: passwordHash,
      phone: data.phone ?? null,
      role: "customer",
      status: "active",
    })
    .returning({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      phone: users.phone,
      role: users.role,
      status: users.status,
      emailVerified: users.emailVerified,
      createdAt: users.createdAt,
    });

  // Log the customer in immediately after registration
  await createSession(newUser.id);

  return newUser;
}

// Log in an existing customer
export async function loginCustomer(input: unknown) {
  // Validate login information
  const data = loginSchema.parse(input);

  // Normalize the email address
  const email = data.email.toLowerCase();

  // Find the account using its email address
  const [user] = await db
    .select()
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);

  // Use the same error for unknown emails and incorrect passwords
  if (!user) {
    throw new AppError(
      "Invalid email or password",
      401,
    );
  }

  // Verify the supplied password
  const isPasswordValid = await verifyPassword(
    data.password,
    user.password,
  );

  if (!isPasswordValid) {
    throw new AppError(
      "Invalid email or password",
      401,
    );
  }

  // Prevent inactive or suspended accounts from logging in
  if (user.status !== "active") {
    throw new AppError(
      "Your account is not active. Please contact the store administrator.",
      403,
    );
  }

  // Create a login session
  await createSession(user.id);

  // Return safe user information without the password hash
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
    emailVerified: user.emailVerified,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

// Log out the current customer
export async function logoutCustomer(): Promise<void> {
  await deleteSession();
}

// Request a password reset
export async function forgotPassword(
  input: unknown,
): Promise<void> {
  // Validate the submitted email address
  const data = forgotPasswordSchema.parse(input);

  // Normalize the email address
  const email = data.email.toLowerCase();

  // Find the customer account
  const [user] = await db
    .select({
      id: users.id,
      firstName: users.firstName,
      email: users.email,
    })
    .from(users)
    .where(sql`lower(${users.email}) = ${email}`)
    .limit(1);

  // Do not reveal whether an email address has an account
  if (!user) {
    return;
  }

  // Generate a secure random reset token
  const token = randomBytes(32).toString("hex");

  // Hash the token before storing it
  const tokenHash = createHash("sha256")
    .update(token)
    .digest("hex");

  const now = new Date();

  // Set the token expiration to 30 minutes
  const expiresAt = new Date(
    now.getTime() + PASSWORD_RESET_DURATION,
  );

  // Invalidate previous unused password reset tokens
  await db
    .update(authTokens)
    .set({
      usedAt: now,
    })
    .where(
      and(
        eq(authTokens.userId, user.id),
        eq(authTokens.type, "password_reset"),
        isNull(authTokens.usedAt),
      ),
    );

  // Save the new hashed token
  await db
    .insert(authTokens)
    .values({
      userId: user.id,
      tokenHash,
      type: "password_reset",
      expiresAt,
    });

  // Get the application URL
  const appUrl =
    process.env.APP_URL ?? process.env.NEXT_PUBLIC_APP_URL;

  if (!appUrl) {
    // Remove the unused token if configuration is missing
    await db
      .delete(authTokens)
      .where(eq(authTokens.tokenHash, tokenHash));

    throw new Error("APP_URL is not configured");
  }

  // Build the password reset URL
  const resetUrl = new URL(
    "/reset-password",
    appUrl,
  );

  resetUrl.searchParams.set("token", token);

  // Generate the password reset email
  const emailContent = createPasswordResetEmail({
    firstName: user.firstName,
    resetUrl: resetUrl.toString(),
  });

  try {
    await sendEmail({
      to: user.email,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text,
    });
  } catch (error) {
    // Delete the token if email delivery fails
    await db
      .delete(authTokens)
      .where(eq(authTokens.tokenHash, tokenHash));

    console.error(
      "[PASSWORD RESET EMAIL ERROR]",
      error,
    );

    throw new AppError(
      "Unable to send the password reset email. Please try again later.",
      503,
    );
  }
}

// Reset a customer's password
export async function resetPassword(input: unknown) {
  // Validate the reset token and new password
  const data = resetPasswordSchema.parse(input);

  // Hash the submitted token
  const tokenHash = createHash("sha256")
    .update(data.token)
    .digest("hex");

  const now = new Date();

  // Hash the new password
  const passwordHash = await hashPassword(data.newPassword);

  // Complete the password reset in one database transaction
  await db.transaction(async (tx) => {
    // Find a valid and unused reset token
    const [tokenRecord] = await tx
      .select({
        id: authTokens.id,
        userId: authTokens.userId,
      })
      .from(authTokens)
      .where(
        and(
          eq(authTokens.tokenHash, tokenHash),
          eq(authTokens.type, "password_reset"),
          isNull(authTokens.usedAt),
          gt(authTokens.expiresAt, now),
        ),
      )
      .limit(1);

    if (!tokenRecord) {
      throw new AppError(
        "This password reset link is invalid or has expired",
        400,
      );
    }

    // Mark the reset token as used
    const [usedToken] = await tx
      .update(authTokens)
      .set({
        usedAt: now,
      })
      .where(
        and(
          eq(authTokens.id, tokenRecord.id),
          isNull(authTokens.usedAt),
          gt(authTokens.expiresAt, now),
        ),
      )
      .returning({
        id: authTokens.id,
      });

    if (!usedToken) {
      throw new AppError(
        "This password reset link has already been used",
        400,
      );
    }

    // Update the customer's password
    await tx
      .update(users)
      .set({
        password: passwordHash,
        updatedAt: now,
      })
      .where(eq(users.id, tokenRecord.userId));

    // Invalidate all existing login sessions
    await tx
      .delete(sessions)
      .where(eq(sessions.userId, tokenRecord.userId));
  });

  return {
    message: "Your password has been reset successfully",
  };
}

// Change the password of a logged-in customer
export async function changePassword(input: unknown) {
  // Validate the current and new passwords
  const data = changePasswordSchema.parse(input);

  // Get the currently authenticated customer
  const user = await getCurrentUser();

  if (!user) {
    throw new AppError(
      "You must be logged in to change your password",
      401,
    );
  }

  // Retrieve the stored password hash
  const [existingUser] = await db
    .select({
      id: users.id,
      password: users.password,
    })
    .from(users)
    .where(eq(users.id, user.id))
    .limit(1);

  if (!existingUser) {
    throw new AppError(
      "User account not found",
      404,
    );
  }

  // Check whether the current password is correct
  const isPasswordValid = await verifyPassword(
    data.currentPassword,
    existingUser.password,
  );

  if (!isPasswordValid) {
    throw new AppError(
      "Your current password is incorrect",
      400,
    );
  }

  // Prevent the customer from reusing the same password
  if (data.currentPassword === data.newPassword) {
    throw new AppError(
      "Your new password must be different from your current password",
      400,
    );
  }

  // Hash the new password
  const passwordHash = await hashPassword(
    data.newPassword,
  );

  const now = new Date();

  // Update the password and invalidate existing sessions together
  await db.transaction(async (tx) => {
    await tx
      .update(users)
      .set({
        password: passwordHash,
        updatedAt: now,
      })
      .where(eq(users.id, user.id));

    await tx
      .delete(sessions)
      .where(eq(sessions.userId, user.id));
  });

  // Create a fresh session for the current customer
  await createSession(user.id);

  return {
    message: "Your password has been changed successfully",
  };
}
 