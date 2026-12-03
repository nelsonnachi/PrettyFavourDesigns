import type { Metadata } from "next";

import {
  CustomerCarePage,
  FrequentlyAskedQuestions,
} from "@/components/(storefront)/help/customer-care-page";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common SHOPPFD questions about orders, delivery, returns and support.",
  alternates: {
    canonical: "/faq",
  },
};

const questions = [
  {
    question: "How much does delivery cost?",
    answer:
      "Delivery is not included in the checkout total. After you place your order, SHOPPFD will contact you to confirm the delivery fee based on your location.",
  },
  {
    question: "How long will delivery take?",
    answer:
      "Delivery timing depends on your location. A delivery estimate is confirmed with you when our team discusses the delivery arrangements; a fixed timeframe is not currently shown at checkout.",
  },
  {
    question: "Where does SHOPPFD deliver?",
    answer:
      "SHOPPFD is based in Nigeria. Delivery availability and arrangements are confirmed based on the address you provide. Contact us if you would like to check an area before ordering.",
  },
  {
    question: "Can I change my delivery address after ordering?",
    answer:
      "Contact support as soon as possible with your order number and corrected address. We will check whether the order details can still be updated.",
  },
  {
    question: "What should I do if my item is damaged or incorrect?",
    answer:
      "Contact support with your order number and a description of the issue. Photos of the item and packaging can help us review your request. Please keep the item and packaging until you hear back.",
  },
  {
    question: "How do I request a return or exchange?",
    answer:
      "Contact support before sending an item back. Our team will review your request and confirm whether an option is available, along with the next steps and any delivery arrangements or costs.",
  },
  {
    question: "How can I contact SHOPPFD?",
    answer:
      "Use the Contact Support link on this page to send us a message. You can also email hello@shoppfd.com or WhatsApp +234 817 8468 956. Include your order number for order-related questions.",
  },
];

export default function FAQPage() {
  return (
    <CustomerCarePage
      title="Frequently Asked Questions"
      intro="Quick answers to common questions about ordering, delivery and getting help with your SHOPPFD purchase."
    >
      <FrequentlyAskedQuestions items={questions} />
    </CustomerCarePage>
  );
}
