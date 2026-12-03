
import { NextRequest } from "next/server";

import { db } from "@/db/drizzle";

import { handleApiError } from "@/lib/APIs/api-errors";
import { requireAdmin } from "@/lib/APIs/auth";

import { completeSuccessfulPayment } from "@/lib/APIs/payments/complete-payment";

import { adminPaymentIdSchema } from "@/lib/validations/admin-payment";

export const runtime = "nodejs";

// ============================================================
// GET ADMIN PAYMENT DETAIL
// ============================================================

export async function GET(
  _req: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    // --------------------------------------------------------
    // ADMIN AUTH
    // --------------------------------------------------------

    await requireAdmin();

    // --------------------------------------------------------
    // PARAMS
    // --------------------------------------------------------

    const { id } = await params;

    const parsed = adminPaymentIdSchema.safeParse({
      id,
    });

    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          message: "Invalid payment ID",
          errors: parsed.error.flatten(),
        },
        {
          status: 400,
        },
      );
    }

    // --------------------------------------------------------
    // FETCH PAYMENT
    // --------------------------------------------------------

    const payment = await db.query.payments.findFirst({
      where: {
        id: parsed.data.id,
      },

      columns: {
        id: true,
        orderId: true,
        provider: true,
        reference: true,
        amount: true,
        currency: true,
        status: true,
        bankAccountId: true,
        bankName: true,
        accountName: true,
        accountNumber: true,
        gatewayResponse: true,
        paidAt: true,
        createdAt: true,
        updatedAt: true,
      },

      with: {
        order: {
          columns: {
            id: true,
            orderNumber: true,
            checkoutIdempotencyKey: true,
            userId: true,
            status: true,
            paymentStatus: true,
            paymentMethod: true,
            subtotal: true,
            shippingFee: true,
            discount: true,
            total: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
          },

          with: {
            user: {
              columns: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
              },
            },

            items: {
              columns: {
                id: true,
                orderId: true,
                productId: true,
                variantId: true,
                productName: true,
                productSku: true,
                variantSku: true,
                colorName: true,
                productImageUrl: true,
                quantity: true,
                unitPrice: true,
                totalPrice: true,
                createdAt: true,
              },
            },

            shippingAddress: true,
          },
        },

        refunds: true,
      },
    });

    // --------------------------------------------------------
    // NOT FOUND
    // --------------------------------------------------------

    if (!payment) {
      return Response.json(
        {
          success: false,
          message: "Payment not found",
        },
        {
          status: 404,
        },
      );
    }

    // --------------------------------------------------------
    // RESPONSE
    // --------------------------------------------------------

    return Response.json({
      success: true,
      data: payment
        ? {
            ...payment,
            order: payment.order
              ? {
                  ...payment.order,
                  user: payment.order.user
                    ? { ...payment.order.user, imageUrl: null }
                    : null,
                }
              : null,
        }
        : payment,
    });
  } catch (error) {
    return handleApiError(error);
  }
}

// ============================================================
// CONFIRM BANK TRANSFER PAYMENT - ADMIN
// ============================================================

export async function PATCH(
  _req: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    // --------------------------------------------------------
    // 1. ADMIN AUTH
    // --------------------------------------------------------

    await requireAdmin();

    // --------------------------------------------------------
    // 2. VALIDATE PAYMENT ID
    // --------------------------------------------------------

    const { id } = await params;

    const parsed = adminPaymentIdSchema.safeParse({
      id,
    });

    if (!parsed.success) {
      return Response.json(
        {
          success: false,
          message: "Invalid payment ID",
          errors: parsed.error.flatten(),
        },
        {
          status: 400,
        },
      );
    }

    // --------------------------------------------------------
    // 3. FIND PAYMENT
    // --------------------------------------------------------

    const payment = await db.query.payments.findFirst({
      where: {
        id: parsed.data.id,
      },

      columns: {
        reference: true,
        provider: true,
      },
    });

    if (!payment) {
      return Response.json(
        {
          success: false,
          message: "Payment not found",
        },
        {
          status: 404,
        },
      );
    }

    // --------------------------------------------------------
    // 4. ONLY BANK TRANSFERS CAN BE CONFIRMED HERE
    // --------------------------------------------------------

    if (payment.provider !== "bank_transfer") {
      return Response.json(
        {
          success: false,
          message:
            "Only bank transfer payments can be manually confirmed",
        },
        {
          status: 400,
        },
      );
    }

    // --------------------------------------------------------
    // 5. COMPLETE PAYMENT
    // --------------------------------------------------------

    const result = await completeSuccessfulPayment({
      reference: payment.reference,
      expectedProvider: "bank_transfer",
      gatewayResponse: "Bank transfer manually confirmed by admin",
      paidAt: new Date(),
    });

    // --------------------------------------------------------
    // 6. RESPONSE
    // --------------------------------------------------------

    return Response.json({
      success: true,

      message: result.alreadyCompleted
        ? "This payment was already confirmed"
        : "Bank transfer payment confirmed successfully",

      data: result,
    });
  } catch (error) {
    return handleApiError(error);
  }
}
