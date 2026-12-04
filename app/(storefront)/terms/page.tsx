import type { Metadata } from "next";

import { CustomerCarePage } from "@/components/(storefront)/help/customer-care-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the terms for using the SHOPPFD website and placing an order.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <CustomerCarePage
      eyebrow="Shop with confidence"
      title="Terms & Conditions"
      intro="These terms apply when you visit or shop through the SHOPPFD website. By using the site, you agree to use it lawfully and provide accurate information when placing an order."
      sections={[
        {
          title: "Products and availability",
          paragraphs: [
            "We aim to display product descriptions, images and prices accurately. Colours and appearance may vary between screens, and products are subject to availability. If we discover a material listing error or cannot fulfil an order, we will contact you to discuss the next steps.",
          ],
        },
        {
          title: "Orders and payment",
          paragraphs: [
            "Please check your items and contact details before submitting an order. We may contact you to confirm order or delivery information. An order is subject to product availability and payment or other agreed payment arrangements.",
            "Delivery fees are not included in the checkout total and are confirmed with you based on your delivery location. Payment processing may be provided by a third party, such as Paystack, and is also subject to that provider's terms.",
          ],
        },
        {
          title: "Delivery, returns and exchanges",
          paragraphs: [
            "Delivery availability and estimated timing depend on the address and arrangements confirmed with you. Please see our Shipping & Delivery page for details.",
            "If you need help with an item or order, contact us before arranging a return or exchange. Any available options and next steps are handled in line with our Returns & Exchanges information and applicable law.",
          ],
        },
        {
          title: "Accounts and acceptable use",
          paragraphs: [
            "Keep your account details accurate and your sign-in credentials private. You are responsible for activity carried out through your account unless you promptly tell us about suspected unauthorised use.",
            "Do not misuse the website, interfere with its operation, attempt unauthorised access, or use its content in a way that infringes another person's rights or applicable law.",
          ],
        },
        {
          title: "Website content and limitations",
          paragraphs: [
            "The website and its content belong to SHOPPFD or its respective rights holders and may not be copied or used commercially without permission, except where applicable law allows.",
            "We work to keep the website available and information current, but do not guarantee uninterrupted access or that every page will always be error-free. Nothing in these terms excludes rights or responsibilities that cannot lawfully be excluded or limited.",
          ],
        },
        {
          title: "Changes and contact",
          paragraphs: [
            "We may update these terms when our services or requirements change. The current version will be available on this page. If you have a question about an order or these terms, contact SHOPPFD through our Contact page.",
          ],
        },
      ]}
    />
  );
}
