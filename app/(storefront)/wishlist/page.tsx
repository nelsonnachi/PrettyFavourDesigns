import type { Metadata } from "next";

import { WishlistPage } from "@/components/(storefront)/wishlist/wishlist-page";

/**
 * =========================================================
 * WISHLIST PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "Your Wishlist",

  description:
    "View the bags you have saved to your SHOPPFD wishlist and come back to them whenever you are ready to buy.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function WishlistRoute() {
  return <WishlistPage />;
}