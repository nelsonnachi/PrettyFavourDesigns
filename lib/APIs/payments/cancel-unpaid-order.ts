import { eq } from "drizzle-orm";

import { db } from "@/db/drizzle";
import { orders } from "@/db/schema";
import { ApiError } from "@/lib/APIs/api-errors";
import { completeSuccessfulPayment } from "@/lib/APIs/payments/complete-payment";
import { releaseFailedPaymentReservation } from "@/lib/APIs/payments/release-payment";
import { verifyPaystackTransaction } from "@/lib/payments/paystack";

type CancelUnpaidOrderInput = {
  orderId: string;
};

export async function cancelUnpaidOrder({
  orderId,
}: CancelUnpaidOrderInput) {
  const order = await db.query.orders.findFirst({
    where: {
      id: orderId,
    },
  });

  if (!order) {
    throw new ApiError("Order not found", 404);
  }

  const payment = await db.query.payments.findFirst({
    where: {
      orderId,
    },
  });

  if (!payment) {
    throw new ApiError("Payment not found for this order", 404);
  }

  if (payment.status === "paid") {
    throw new ApiError(
      "Paid orders cannot be cancelled through this endpoint. Please contact support.",
      400,
    );
  }

  if (payment.status === "failed") {
    await db
      .update(orders)
      .set({
        status: "cancelled",
        updatedAt: new Date(),
      })
      .where(eq(orders.id, orderId));

    return {
      ...order,
      status: "cancelled" as const,
    };
  }

  if (payment.status !== "pending") {
    throw new ApiError(
      `This order cannot be cancelled while its payment is "${payment.status}"`,
      409,
    );
  }

  if (payment.provider === "cash_on_delivery") {
    const result = await releaseFailedPaymentReservation({
      reference: payment.reference,
      gatewayResponse: "Order cancelled",
    });

    return result.order;
  }

  if (payment.provider !== "paystack") {
    throw new ApiError("Unsupported payment method for cancellation", 400);
  }

  const transaction = await verifyPaystackTransaction(payment.reference);

  if (transaction.reference !== payment.reference) {
    throw new ApiError("Payment reference mismatch", 400);
  }

  if (transaction.currency !== payment.currency) {
    throw new ApiError("Payment currency mismatch", 400);
  }

  const expectedAmountInKobo = Math.round(Number(payment.amount) * 100);

  if (transaction.amount !== expectedAmountInKobo) {
    throw new ApiError("Payment amount mismatch", 400);
  }

  if (transaction.status === "success") {
    await completeSuccessfulPayment({
      reference: payment.reference,
      gatewayResponse: transaction.gateway_response ?? null,
      paidAt: transaction.paid_at
        ? new Date(transaction.paid_at)
        : new Date(),
    });

    throw new ApiError(
      "Payment has completed. The order cannot be cancelled automatically; please contact support.",
      409,
    );
  }

  if (
    transaction.status !== "failed" &&
    transaction.status !== "abandoned" &&
    transaction.status !== "reversed"
  ) {
    throw new ApiError(
      "Paystack is still processing this payment. Try cancelling again after payment verification.",
      409,
    );
  }

  const result = await releaseFailedPaymentReservation({
    reference: payment.reference,
    gatewayResponse:
      transaction.gateway_response ?? "Order cancelled after unsuccessful payment",
  });

  return result.order;
}
