import type { Metadata } from "next";

import { CustomerCarePage } from "@/components/(storefront)/help/customer-care-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how SHOPPFD collects, uses and protects information when you shop or contact us.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <CustomerCarePage
      eyebrow="Your information"
      title="Privacy Policy"
      intro="We respect your privacy. This policy explains what information SHOPPFD uses to provide our store and how you can contact us about it."
      sections={[
        {
          title: "Information we collect",
          paragraphs: [
            "Depending on how you use the store, we may collect your name, email address, phone number, delivery and billing details, account details, order and payment status, and messages you send to our support team.",
            "If you subscribe to our newsletter, we collect your email address and subscription status. We also use essential cookies and similar technologies needed for sign-in, your shopping cart and site preferences.",
          ],
        },
        {
          title: "How we use your information",
          paragraphs: [
            "We use information to manage your account, accept and fulfil orders, arrange delivery, communicate about purchases, respond to enquiries, provide requested newsletter updates, and keep the store secure and operating properly.",
            "Payments made through Paystack are processed by that provider. We receive payment and transaction details needed to confirm and manage your order; payment providers handle payment information under their own privacy terms.",
          ],
        },
        {
          title: "When information is shared",
          paragraphs: [
            "We share only the information needed with service providers who help operate the store, process payments, deliver orders, or send communications. We may also disclose information when required by law or when necessary to protect our customers, the store, or our legal rights.",
          ],
        },
        {
          title: "Storage, security and your choices",
          paragraphs: [
            "We keep information for as long as needed to provide our services, manage orders and support, and meet applicable legal or accounting requirements. We use reasonable safeguards to protect it, but no online service can guarantee absolute security.",
            "You can update account details where account tools are available, unsubscribe from marketing emails using the unsubscribe option, or contact us to request access to or correction or deletion of your information. Some records may need to be retained to complete an order or meet legal obligations.",
          ],
        },
        {
          title: "Contact us",
          paragraphs: [
            "For questions or requests about your personal information, contact SHOPPFD through our Contact page. Please include enough detail for us to identify your request, but do not send your password or full payment card details.",
          ],
        },
      ]}
    />
  );
}
