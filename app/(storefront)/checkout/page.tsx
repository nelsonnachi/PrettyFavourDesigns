import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";

import { CheckoutPage } from "@/components/(storefront)/checkout/checkout-page";

/**
 * =========================================================
 * CHECKOUT PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "Checkout",

  description:
    "Complete your SHOPPFD order securely. Confirm your delivery details and payment to finish your purchase.",

  robots: {
    index: false,
    follow: false,
  },
};

export default async function CheckoutRoute() {
  // ==========================================================
  // REQUIRE SIGNED-IN USER
  // ==========================================================
  //
  // If the visitor is not signed in, Clerk redirects them
  // to the sign-in page.
  //
  // After successful authentication, Clerk can return the
  // user to the checkout page they originally requested.
  //
  // ==========================================================

  await auth.protect();

  return <CheckoutPage />;
}