import type { Metadata } from "next";

import { AuthForm } from "@/components/auth/auth-form";
import { getSafeRedirectPath } from "@/lib/auth/redirect-url";

export const metadata: Metadata = { title: "Reset password" };

type ResetPasswordPageProps = {
  searchParams: Promise<{
    token?: string;
    next?: string;
    redirect_url?: string;
  }>;
};

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirectPath(params.next ?? params.redirect_url);

  return (
    <AuthForm
      mode="reset"
      resetToken={params.token ?? ""}
      redirectTo={redirectTo}
    />
  );
}
