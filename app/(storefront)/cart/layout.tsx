import type { Metadata } from "next";
import type { ReactNode } from "react";

/**
 * =========================================================
 * CART PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "Your Cart",

  description:
    "Review the bags in your SHOPPFD cart, check your order summary, and proceed to checkout.",

  robots: {
    index: false,
    follow: true,
  },
};

export default function CartLayout({ children }: { children: ReactNode }) {
  return children;
}