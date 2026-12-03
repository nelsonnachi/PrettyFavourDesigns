import type { Metadata } from "next";

import { AuthForm } from "@/components/auth/auth-form";
import { getSafeRedirectPath } from "@/lib/auth/redirect-url";

export const metadata: Metadata = { title: "Sign in" };

type LoginPageProps = {
  searchParams: Promise<{
    next?: string;
    redirect_url?: string;
    passwordReset?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirectPath(params.next ?? params.redirect_url);

  return (
    <AuthForm
      mode="login"
      redirectTo={redirectTo}
      initialMessage={
        params.passwordReset === "success"
          ? "Your password has been reset. Sign in with your new password."
          : ""
      }
    />
  );
}
