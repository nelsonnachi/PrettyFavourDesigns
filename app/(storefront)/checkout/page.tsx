import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { CheckoutPage } from "@/components/(storefront)/checkout/checkout-page";
import { getOptionalUser } from "@/lib/APIs/auth";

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
  const user = await getOptionalUser();
  if (!user) {
    redirect("/login?next=%2Fcheckout");
  }

  return <CheckoutPage />;
}