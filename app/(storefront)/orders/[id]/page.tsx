import type { Metadata } from "next";

import OrderDetails from "./order-details";

/**
 * =========================================================
 * ORDER DETAILS PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "Order Details",

  description:
    "View the items, payment status, and delivery progress of your SHOPPFD order.",
};

// ============================================================
// PAGE
// ============================================================

export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <OrderDetails orderId={id} />;
}