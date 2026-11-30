
import type {
  AdminPaymentDetailResponse,
  AdminPaymentFilters,
  AdminPaymentsResponse,
  ConfirmBankTransferResponse,
} from "./payment-types";

import {
  readApiError,
  readApiResponse,
} from "@/lib/api/error-message";

// ============================================================
// BASE URL
// ============================================================

const PAYMENTS_API = "/api/admin/payments";

// ============================================================
// GET ADMIN PAYMENTS
// ============================================================

export async function getAdminPayments(
  filters: AdminPaymentFilters = {},
): Promise<AdminPaymentsResponse> {
  const params = new URLSearchParams();

  if (filters.page !== undefined) {
    params.set("page", String(filters.page));
  }

  if (filters.limit !== undefined) {
    params.set("limit", String(filters.limit));
  }

  if (filters.search) {
    params.set("search", filters.search);
  }

  if (filters.status) {
    params.set("status", filters.status);
  }

  if (filters.provider) {
    params.set("provider", filters.provider);
  }

  if (filters.paymentMethod) {
    params.set("paymentMethod", filters.paymentMethod);
  }

  if (filters.sort) {
    params.set("sort", filters.sort);
  }

  if (filters.period !== undefined) {
    params.set("period", String(filters.period));
  }

  const queryString = params.toString();

  const url = queryString
    ? `${PAYMENTS_API}?${queryString}`
    : PAYMENTS_API;

  const response = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to fetch payments",
      ),
    );
  }

  return readApiResponse<AdminPaymentsResponse>(
    response,
    "The server returned an invalid payments response.",
  );
}

// ============================================================
// GET ADMIN PAYMENT DETAIL
// ============================================================

export async function getAdminPayment(
  id: string,
): Promise<AdminPaymentDetailResponse> {
  const response = await fetch(
    `${PAYMENTS_API}/${id}`,
    {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to fetch payment",
      ),
    );
  }

  return readApiResponse<AdminPaymentDetailResponse>(
    response,
    "The server returned an invalid payment response.",
  );
}

// ============================================================
// CONFIRM BANK TRANSFER PAYMENT
// ============================================================

export async function confirmBankTransferPayment(
  id: string,
): Promise<ConfirmBankTransferResponse> {
  const response = await fetch(
    `${PAYMENTS_API}/${id}`,
    {
      method: "PATCH",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      await readApiError(
        response,
        "Failed to confirm bank transfer payment",
      ),
    );
  }

  return readApiResponse<ConfirmBankTransferResponse>(
    response,
    "The server returned an invalid payment confirmation response.",
  );
}
