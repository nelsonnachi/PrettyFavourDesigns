
"use client";

import Link from "next/link";
import { useState } from "react";

import {
  ArrowRight,
  Check,
  Clock3,
  Copy,
  Landmark,
  MapPin,
  MessageCircle,
  Package,
  ShoppingBag,
} from "lucide-react";

import { useCustomerOrder } from "@/lib/query/orders/order-queries";

type CheckoutSuccessPageProps = {
  orderId: string;
};

function formatNaira(value: string | number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(Number(value));
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-NG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function CheckoutSuccessPage({
  orderId,
}: CheckoutSuccessPageProps) {
  const {
    data,
    isLoading,
    isError,
  } = useCustomerOrder(orderId);

  const [copiedValue, setCopiedValue] = useState("");

  async function copyToClipboard(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(label);
    } catch {
      setCopiedValue("");
    }
  }

  // ==========================================================
  // INVALID ORDER
  // ==========================================================

  if (!orderId) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto flex min-h-screen max-w-2xl items-center justify-center px-5 py-16">
          <div className="w-full rounded-3xl border border-border bg-card p-8 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <Package className="h-7 w-7" />
            </div>

            <h1 className="mt-6 text-2xl font-semibold">
              Order not found
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              We could not find the order you are looking for.
              Please check your orders or return to the shop.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/orders"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                View my orders
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/shop"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ==========================================================
  // LOADING
  // ==========================================================

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="animate-pulse">
            <div className="mx-auto h-16 w-16 rounded-full bg-muted" />

            <div className="mx-auto mt-6 h-8 w-64 rounded bg-muted" />

            <div className="mx-auto mt-3 h-5 w-80 max-w-full rounded bg-muted" />

            <div className="mt-10 rounded-3xl border border-border bg-card p-6 sm:p-8">
              <div className="h-6 w-40 rounded bg-muted" />

              <div className="mt-6 space-y-5">
                <div className="h-20 rounded-2xl bg-muted" />
                <div className="h-20 rounded-2xl bg-muted" />
                <div className="h-20 rounded-2xl bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // ==========================================================
  // ERROR
  // ==========================================================

  if (isError || !data?.data) {
    return (
      <main className="min-h-screen bg-background">
        <div className="mx-auto flex min-h-screen max-w-2xl items-center justify-center px-5 py-16">
          <div className="w-full rounded-3xl border border-border bg-card p-8 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <Package className="h-7 w-7" />
            </div>

            <h1 className="mt-6 text-2xl font-semibold">
              We couldn't load your order
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              Your order may still have been placed. You can
              check your orders to see its current status.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/orders"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                View my orders
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/shop"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-medium transition-colors hover:bg-secondary"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const { order, items, payment } = data.data;

  const isCashOnDelivery =
    order.paymentMethod === "cash_on_delivery";

  const isBankTransfer =
    order.paymentMethod === "bank_transfer";

  const isPaymentPaid =
    order.paymentStatus === "paid";

  // ==========================================================
  // WHATSAPP PAYMENT MESSAGE
  // ==========================================================

  const whatsappNumber = "2349121513122";

  const amountToPay = payment?.amount ?? order.total;

  const whatsappMessage = [
    "Hello SHOPPFD, I have made a bank transfer for my order.",
    "",
    `Order number: ${order.orderNumber}`,
    `Payment reference: ${payment?.reference ?? "Unavailable"}`,
    `Amount transferred: ${formatNaira(amountToPay)}`,
    "",
    "I have attached my payment receipt for verification.",
    "Kindly confirm my payment so my order can be processed.",
    "",
    "Thank you.",
  ].join("\n");

  const whatsappUrl =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // ==========================================================
  // SUCCESS
  // ==========================================================

  return (
    <main className="min-h-screen bg-background">
      {/* ================================================== */}
      {/* HEADER */}
      {/* ================================================== */}

      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="text-2xl font-semibold tracking-tight text-foreground"
          >
            SHOPPFD
          </Link>

          <div className="flex items-center gap-2 text-muted-foreground">
            <ShoppingBag className="h-4 w-4" />

            <span className="hidden text-sm sm:inline">
              Order details
            </span>
          </div>
        </div>
      </header>

      {/* ================================================== */}
      {/* CONTENT */}
      {/* ================================================== */}

      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
        {/* ================================================== */}
        {/* SUCCESS MESSAGE */}
        {/* ================================================== */}

        <section className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-accent/10 text-accent">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
              <Check className="h-6 w-6" strokeWidth={2.5} />
            </span>
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Order placed
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Thank you for your order.
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            Your order has been received successfully.
            {isBankTransfer && !isPaymentPaid
              ? " Complete your bank transfer using the details below. We will verify your payment before processing your order."
              : " You can follow its progress from your orders page."}
          </p>

          <div className="mt-5 inline-flex items-center rounded-full bg-secondary px-4 py-2 text-sm font-medium">
            Order #{order.orderNumber}
          </div>
        </section>

        {/* ================================================== */}
        {/* AMOUNT TO PAY - DISPLAYED FIRST */}
        {/* ================================================== */}

        {isBankTransfer && (
          <section className="mt-10 rounded-3xl border border-accent/20 bg-accent/5 p-7 text-center sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {isPaymentPaid ? "Amount paid" : "Total amount to pay"}
            </p>

            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              {formatNaira(amountToPay)}
            </h2>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium">
              {isPaymentPaid ? (
                <>
                  <Check className="h-4 w-4 text-accent" />
                  Payment confirmed
                </>
              ) : (
                <>
                  <Clock3 className="h-4 w-4 text-accent" />
                  Awaiting payment
                </>
              )}
            </div>

            {!isPaymentPaid && (
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Please transfer this exact amount to the bank account below.
              </p>
            )}
          </section>
        )}

        {/* ================================================== */}
        {/* BANK TRANSFER INSTRUCTIONS */}
        {/* ================================================== */}

        {isBankTransfer && (
          <section className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Landmark className="h-5 w-5" />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Bank transfer details
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Transfer the exact amount displayed above to the store's
                  bank account. Your order will be processed
                  after we verify that the payment has been received.
                </p>
              </div>
            </div>

            {isPaymentPaid ? (
              <div className="mt-6 rounded-2xl border border-border bg-secondary/50 p-5">
                <div className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-accent" />

                  <p className="font-semibold">
                    Payment confirmed
                  </p>
                </div>

                <p className="mt-2 text-sm text-muted-foreground">
                  Your payment has been confirmed. You can
                  follow your order's progress from your orders page.
                </p>
              </div>
            ) : (
              <>
                {payment?.bankName &&
                payment.accountName &&
                payment.accountNumber ? (
                  <div className="mt-7 space-y-4">
                    <div className="rounded-2xl bg-secondary/60 p-5">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Bank name
                      </p>

                      <p className="mt-2 text-lg font-semibold">
                        {payment.bankName}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-secondary/60 p-5">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Account name
                      </p>

                      <p className="mt-2 font-semibold">
                        {payment.accountName}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-secondary/60 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Account number
                          </p>

                          <p className="mt-2 text-xl font-semibold tracking-wider">
                            {payment.accountNumber}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(
                              payment.accountNumber!,
                              "account",
                            )
                          }
                          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-secondary"
                        >
                          {copiedValue === "account" ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}

                          {copiedValue === "account"
                            ? "Copied"
                            : "Copy"}
                        </button>
                      </div>
                    </div>

                    {payment.reference && (
                      <div className="rounded-2xl bg-secondary/60 p-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                              Payment reference
                            </p>

                            <p className="mt-2 break-all font-semibold">
                              {payment.reference}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              copyToClipboard(
                                payment.reference!,
                                "reference",
                              )
                            }
                            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-background px-4 text-sm font-medium transition-colors hover:bg-secondary"
                          >
                            {copiedValue === "reference" ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}

                            {copiedValue === "reference"
                              ? "Copied"
                              : "Copy"}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* ====================================== */}
                    {/* WHATSAPP RECEIPT BUTTON */}
                    {/* ====================================== */}

                    {payment.reference && (
                      <div className="rounded-2xl border border-border p-5">
                        <h3 className="font-semibold">
                          Send your payment receipt
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-muted-foreground">
                          After making your transfer, send your receipt
                          to SHOPPFD on WhatsApp. Your order number,
                          payment reference and amount will already
                          be included in the message.
                        </p>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          <MessageCircle className="h-5 w-5" />
                          Send receipt via WhatsApp
                        </a>

                        <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
                          Remember to attach your transfer receipt
                          in WhatsApp before sending the message.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-6 rounded-2xl border border-border bg-secondary/50 p-5">
                    <p className="font-medium">
                      Bank details are currently unavailable.
                    </p>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Please contact the store before making
                      a transfer. Your order has been placed,
                      but do not send payment to an unverified
                      account.
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border p-5">
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />

                  <div>
                    <p className="font-semibold">
                      Awaiting payment confirmation
                    </p>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      After making your transfer, allow the
                      store to verify the payment. Your order
                      will move into processing once payment
                      has been confirmed.
                    </p>
                  </div>
                </div>
              </>
            )}
          </section>
        )}

        {/* ================================================== */}
        {/* COD PAYMENT NOTICE */}
        {/* ================================================== */}

        {isCashOnDelivery && (
          <section className="mt-10 rounded-3xl border border-accent/20 bg-accent/5 p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                <Clock3 className="h-5 w-5" />
              </div>

              <div>
                <h2 className="font-semibold">
                  Cash on delivery
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  You will pay{" "}
                  <span className="font-semibold text-foreground">
                    {formatNaira(order.total)}
                  </span>{" "}
                  when your order is delivered to you.
                </p>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Your payment is currently pending because
                  payment will be collected at delivery.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ================================================== */}
        {/* ORDER DETAILS */}
        {/* ================================================== */}

        <section className="mt-8 rounded-3xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Order details
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Placed {formatDate(order.createdAt)}
              </p>
            </div>

            <span className="inline-flex w-fit rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold capitalize">
              {order.status.replace("_", " ")}
            </span>
          </div>

          {/* ITEMS */}

          <div className="divide-y divide-border">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 py-5"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                  {item.productImageUrl ? (
                    <img
                      src={item.productImageUrl}
                      alt={item.productName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Package className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-medium">
                    {item.productName}
                  </p>

                  {item.colorName && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      Color: {item.colorName}
                    </p>
                  )}

                  <p className="mt-1 text-xs text-muted-foreground">
                    Qty: {item.quantity}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-medium">
                    {formatNaira(item.totalPrice)}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatNaira(item.unitPrice)} each
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TOTALS */}

          <div className="border-t border-border pt-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Subtotal
              </span>

              <span className="font-medium">
                {formatNaira(order.subtotal)}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Shipping
              </span>

              <span className="font-medium">
                {Number(order.shippingFee) === 0
                  ? "Free"
                  : formatNaira(order.shippingFee)}
              </span>
            </div>

            {Number(order.discount) > 0 && (
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Discount
                </span>

                <span className="font-medium">
                  -{formatNaira(order.discount)}
                </span>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
              <span className="font-semibold">
                Total
              </span>

              <span className="text-xl font-semibold">
                {formatNaira(order.total)}
              </span>
            </div>
          </div>
        </section>

        {/* ================================================== */}
        {/* NEXT STEPS */}
        {/* ================================================== */}

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-6">
            <MapPin className="h-5 w-5 text-accent" />

            <h2 className="mt-4 font-semibold">
              Delivery
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Your order will be delivered to the shipping
              address provided during checkout.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <Package className="h-5 w-5 text-accent" />

            <h2 className="mt-4 font-semibold">
              Order tracking
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              You can view your order status and details at
              any time from your orders page.
            </p>
          </div>
        </section>

        {/* ================================================== */}
        {/* ACTIONS */}
        {/* ================================================== */}

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href={`/orders/${order.id}`}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            View order
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            href="/shop"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border px-7 text-sm font-medium transition-colors hover:bg-secondary"
          >
            <ShoppingBag className="h-4 w-4" />
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
