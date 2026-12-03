import type { Metadata } from "next";

import { AuthForm } from "@/components/auth/auth-form";
import { getSafeRedirectPath } from "@/lib/auth/redirect-url";

export const metadata: Metadata = { title: "Create an account" };

type RegisterPageProps = {
  searchParams: Promise<{
    next?: string;
    redirect_url?: string;
  }>;
};

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const params = await searchParams;
  const redirectTo = getSafeRedirectPath(params.next ?? params.redirect_url);

  return <AuthForm mode="register" redirectTo={redirectTo} />;
}
