
import { AdminPaymentMethod } from "@/lib/query/payments/payment-types";
import {
  Banknote,
  CreditCard,
  Landmark,
} from "lucide-react";

interface PaymentMethodBadgeProps {
  method: AdminPaymentMethod;
}

export function PaymentMethodBadge({
  method,
}: PaymentMethodBadgeProps) {
  const isPaystack = method === "paystack";
  const isBankTransfer = method === "bank_transfer";

  const Icon = isPaystack
    ? CreditCard
    : isBankTransfer
      ? Landmark
      : Banknote;

  const label = isPaystack
    ? "Paystack"
    : isBankTransfer
      ? "Bank Transfer"
      : "Cash on delivery";

  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </span>
  );
}
