import type { Metadata } from "next";

import { ShopPage } from "@/components/(storefront)/shop/shop-page";

/**
 * =========================================================
 * SHOP PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "Shop",

  description:
    "Shop the full SHOPPFD collection. Browse handbags, tote bags, backpacks, and more, all in one place with delivery you can trust.",

  keywords: [
    "Shop bags",
    "buy bags online",
    "handbags",
    "tote bags",
    "backpacks",
    "fashion bags",
    "SHOPPFD collection",
  ],

  alternates: {
    canonical: "/shop",
  },

  openGraph: {
    title: "Shop",
    description:
      "Browse the full SHOPPFD collection of stylish, quality bags for every occasion.",
    type: "website",
  },
};

export default function ShopRoute() {
  return <ShopPage />;
}