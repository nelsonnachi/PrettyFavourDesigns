// lib/APIs/cart.ts

import { cookies } from "next/headers";
import { and, eq } from "drizzle-orm";

import { db } from "@/db/drizzle";
import { carts, cartItems } from "@/db/schema/carts";
import { requireUser } from "@/lib/APIs/auth";
import { ApiError } from "@/lib/APIs/api-errors";

// ============================================================
// CONSTANTS
// ============================================================

export const GUEST_CART_COOKIE = "shoppfd_guest_cart";

export const GUEST_CART_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

// ============================================================
// GET OR CREATE CART
// ============================================================
//
// This helper handles both:
//
// 1. Logged-in users
// 2. Guest users
//
// Logged-in user:
//     cart.userId = database user ID
//
// Guest:
//     cart.sessionId = cookie value
//
// ============================================================

export async function getOrCreateCart() {
  const cookieStore = await cookies();

  // ----------------------------------------------------------
  // Check if the user is logged in
  // ----------------------------------------------------------

  const user = await getOptionalCartUser();

  // ==========================================================
  // LOGGED-IN USER
  // ==========================================================

  if (user) {
    const guestSessionId = cookieStore.get(
      GUEST_CART_COOKIE,
    )?.value;

    // Find existing user cart
    let userCart = await db.query.carts.findFirst({
      where: {
        userId: user.id,
      },
    });

    if (!userCart) {
      const [createdCart] = await db
        .insert(carts)
        .values({
          userId: user.id,
        })
        .onConflictDoNothing({
          target: carts.userId,
        })
        .returning();

      userCart =
        createdCart ??
        (await db.query.carts.findFirst({
          where: {
            userId: user.id,
          },
        }));
    }

    if (!userCart) {
      throw new ApiError("Failed to create cart", 500);
    }

    if (guestSessionId) {
      await mergeGuestCart(userCart.id, guestSessionId);
      cookieStore.delete(GUEST_CART_COOKIE);
    }

    return {
      cart: userCart,
      user,
      isGuest: false,
      sessionId: null,
    };
  }

  // ==========================================================
  // GUEST USER
  // ==========================================================

  let sessionId = cookieStore.get(
    GUEST_CART_COOKIE,
  )?.value;

  // ----------------------------------------------------------
  // Existing guest cart
  // ----------------------------------------------------------

  if (sessionId) {
    const existingCart =
      await db.query.carts.findFirst({
        where: {
          sessionId,
        },
      });

    if (existingCart) {
      return {
        cart: existingCart,
        user: null,
        isGuest: true,
        sessionId,
      };
    }
  }

  // ----------------------------------------------------------
  // Create a new guest session ID
  // ----------------------------------------------------------

  sessionId = crypto.randomUUID();

  const result = await db
    .insert(carts)
    .values({
      sessionId,
    })
    .returning();

  const newCart = result[0];

  if (!newCart) {
    throw new ApiError(
      "Failed to create guest cart",
      500,
    );
  }

  // ----------------------------------------------------------
  // Save guest cart session in cookie
  // ----------------------------------------------------------

  cookieStore.set(
    GUEST_CART_COOKIE,
    sessionId,
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: GUEST_CART_MAX_AGE,
    },
  );

  return {
    cart: newCart,
    user: null,
    isGuest: true,
    sessionId,
  };
}

async function mergeGuestCart(
  userCartId: string,
  guestSessionId: string,
) {
  await db.transaction(async (tx) => {
    const [userCart] = await tx
      .select({ id: carts.id })
      .from(carts)
      .where(eq(carts.id, userCartId))
      .for("update");

    if (!userCart) {
      throw new ApiError("Cart not found", 404);
    }

    const [guestCart] = await tx
      .select({ id: carts.id })
      .from(carts)
      .where(eq(carts.sessionId, guestSessionId))
      .for("update");

    if (!guestCart || guestCart.id === userCart.id) {
      return;
    }

    const guestItems = await tx
      .select()
      .from(cartItems)
      .where(eq(cartItems.cartId, guestCart.id))
      .for("update");

    for (const guestItem of guestItems) {
      const [userItem] = await tx
        .select({
          id: cartItems.id,
          quantity: cartItems.quantity,
        })
        .from(cartItems)
        .where(
          and(
            eq(cartItems.cartId, userCart.id),
            eq(cartItems.variantId, guestItem.variantId),
          ),
        )
        .for("update");

      if (userItem) {
        await tx
          .update(cartItems)
          .set({
            quantity: userItem.quantity + guestItem.quantity,
            updatedAt: new Date(),
          })
          .where(eq(cartItems.id, userItem.id));

        await tx
          .delete(cartItems)
          .where(eq(cartItems.id, guestItem.id));
      } else {
        await tx
          .update(cartItems)
          .set({
            cartId: userCart.id,
            updatedAt: new Date(),
          })
          .where(eq(cartItems.id, guestItem.id));
      }
    }

    await tx
      .delete(carts)
      .where(eq(carts.id, guestCart.id));

    await tx
      .update(carts)
      .set({ updatedAt: new Date() })
      .where(eq(carts.id, userCart.id));
  });
}

// ============================================================
// OPTIONAL CART USER
// ============================================================
//
// We intentionally do NOT use requireUser() here because
// guests are allowed to have carts.
//
// ============================================================

async function getOptionalCartUser() {
  try {
    return await requireUser();
  } catch (error) {
    if (
      error instanceof ApiError &&
      error.statusCode === 401
    ) {
      return null;
    }

    throw error;
  }
}