
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  AlertTriangle,
  X,
} from "lucide-react";

import {
  useAdminPayment,
  useConfirmBankTransferPayment,
} from "@/lib/query/payments/payment-queries";

import { PaymentSummary } from "./payment-summary";
import { PaymentCustomer } from "./payment-customer";
import { PaymentOrderItems } from "./payment-order-items";
import { PaymentOrderSummary } from "./payment-order-summary";
import { PaymentRefunds } from "./payment-refunds";

interface PaymentDetailsPageProps {
  id: string;
}

export function PaymentDetailsPage({
  id,
}: PaymentDetailsPageProps) {
  const [isConfirmModalOpen, setIsConfirmModalOpen] =
    useState(false);

  const paymentQuery = useAdminPayment(id);

  const confirmMutation =
    useConfirmBankTransferPayment(id);

  // ==========================================================
  // LOADING
  // ==========================================================

  if (paymentQuery.isLoading) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin" />

          <p className="text-sm">
            Loading payment...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================================
  // ERROR
  // ==========================================================

  if (
    paymentQuery.isError ||
    !paymentQuery.data?.data
  ) {
    return (
      <div className="flex min-h-[500px] flex-col items-center justify-center px-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
          <CreditCard className="h-5 w-5 text-destructive" />
        </div>

        <h1 className="mt-4 text-lg font-semibold">
          Payment not found
        </h1>

        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          We couldn't load this payment. It may
          have been removed or you may not have
          permission to view it.
        </p>

        <Link
          href="/admin/payments"
          className="mt-5 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to payments
        </Link>
      </div>
    );
  }

  const payment = paymentQuery.data.data;

  const isBankTransfer =
    payment.provider === "bank_transfer" &&
    payment.order?.paymentMethod === "bank_transfer";

  const canConfirmBankTransfer =
    isBankTransfer &&
    payment.status === "pending";

  // ==========================================================
  // OPEN CONFIRMATION MODAL
  // ==========================================================

  function handleOpenConfirmation() {
    confirmMutation.reset();
    setIsConfirmModalOpen(true);
  }

  // ==========================================================
  // CONFIRM PAYMENT
  // ==========================================================

  function handleConfirmPayment() {
    confirmMutation.mutate(undefined, {
      onSuccess: () => {
        setIsConfirmModalOpen(false);
      },
    });
  }

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <Link
            href="/admin/payments"
            className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to payments
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                Payment details
              </h1>

              <p className="mt-1 text-sm text-muted-foreground">
                {payment.reference}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              {paymentQuery.isFetching && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Updating...
                </div>
              )}

              {canConfirmBankTransfer && (
                <button
                  type="button"
                  onClick={handleOpenConfirmation}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Banknote className="h-4 w-4" />
                  Confirm bank transfer
                </button>
              )}

              {isBankTransfer &&
                payment.status === "paid" && (
                  <div className="inline-flex items-center gap-2 rounded-lg bg-green-500/10 px-3 py-2 text-sm font-medium text-green-700 dark:text-green-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Bank transfer confirmed
                  </div>
                )}
            </div>
          </div>
        </div>

        {/* Confirmation feedback */}
        {confirmMutation.isSuccess && (
          <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-4 text-sm text-green-700 dark:text-green-400">
            {confirmMutation.data.message}
          </div>
        )}

        {confirmMutation.isError && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {confirmMutation.error.message}
          </div>
        )}

        {/* Payment summary */}
        <PaymentSummary payment={payment} />

        {/* Customer */}
        <PaymentCustomer
          customer={payment.order?.user ?? null}
        />

        {/* Order */}
        {payment.order && (
          <>
            <PaymentOrderItems
              items={payment.order.items}
            />

            <PaymentOrderSummary
              order={payment.order}
            />
          </>
        )}

        {/* Refunds */}
        <PaymentRefunds
          refunds={payment.refunds}
        />
      </div>

      {/* ================================================== */}
      {/* BANK TRANSFER CONFIRMATION MODAL */}
      {/* ================================================== */}

      {isConfirmModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-payment-title"
            aria-describedby="confirm-payment-description"
            className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-2xl"
          >
            {/* Modal header */}
            <div className="flex items-start justify-between">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                <Banknote className="size-6 text-primary" />
              </div>

              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                disabled={confirmMutation.isPending}
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted disabled:opacity-50"
                aria-label="Close dialog"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Modal content */}
            <h2
              id="confirm-payment-title"
              className="mt-5 text-lg font-semibold"
            >
              Confirm bank transfer?
            </h2>

            <p
              id="confirm-payment-description"
              className="mt-2 text-sm leading-6 text-muted-foreground"
            >
              Only confirm this payment after verifying
              that the customer's money has actually
              arrived in your bank account.
            </p>

            {/* Payment information */}
            <div className="mt-4 space-y-3 rounded-xl border bg-muted/40 p-4">
              {payment.order?.orderNumber && (
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-muted-foreground">
                    Order number
                  </span>

                  <span className="font-medium">
                    {payment.order.orderNumber}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-muted-foreground">
                  Payment reference
                </span>

                <span className="max-w-[180px] truncate font-medium">
                  {payment.reference}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 border-t pt-3">
                <span className="text-sm text-muted-foreground">
                  Amount received
                </span>

                <span className="text-lg font-semibold">
                  {payment.currency}{" "}
                  {Number(payment.amount).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Important warning */}
            <div className="mt-4 flex gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />

              <p className="text-sm leading-6 text-muted-foreground">
                Do not confirm based only on a receipt,
                screenshot, WhatsApp message or customer
                notification. Verify the actual bank
                transaction first.
              </p>
            </div>

            {/* Mutation error */}
            {confirmMutation.isError && (
              <p className="mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {confirmMutation.error.message}
              </p>
            )}

            {/* Modal actions */}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                disabled={confirmMutation.isPending}
                className="inline-flex h-10 items-center justify-center rounded-xl border px-4 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmPayment}
                disabled={confirmMutation.isPending}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {confirmMutation.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Confirming...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="size-4" />
                    Confirm payment
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
