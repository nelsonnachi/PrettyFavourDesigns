import type { Metadata } from "next";
import type { ReactNode } from "react";

/**
 * =========================================================
 * ORDERS METADATA
 * =========================================================
 * Applies to /orders and every nested route (e.g. /orders/[id]).
 */

export const metadata: Metadata = {
  title: "My Orders",

  description:
    "View your SHOPPFD orders, payment status, and delivery progress.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function OrdersLayout({ children }: { children: ReactNode }) {
  return children;
}