import { redirect } from "next/navigation";
import type { Metadata } from "next";

import { AccountSettingsForm } from "@/components/account/account-settings-form";
import { LogoutButton } from "@/components/auth/logout-button";
import { requireUser } from "@/lib/APIs/auth";
import { ApiError } from "@/lib/APIs/api-errors";
import type { AuthUser } from "@/lib/auth/auth-user";
import Link from "next/link";

export const metadata: Metadata = { title: "My account" };

export default async function AccountPage() {
  let user: AuthUser;

  try {
    user = await requireUser();
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 401) {
      redirect("/login?next=%2Faccount");
    }
    throw error;
  }

  return (
    <main className="min-w-0 bg-[#faf7f1]">
      <section className="mx-auto w-full max-w-[1100px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mb-7 flex flex-col gap-5 border-b border-[#e6ddd1] pb-6 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e85d22] sm:tracking-[0.25em]">
              My account
            </p>
            <h1 className="mt-2 break-words font-serif text-3xl leading-tight text-[#211b17] sm:text-4xl">
              Hello, {user.firstName}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-[#756a60]">
              Manage your profile and sign-in details.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:justify-end">
            <Link
              href="/orders"
              className="inline-flex min-h-10 items-center rounded-full px-3 text-sm font-medium text-[#e85d22] transition-colors hover:bg-[#eee6da] hover:underline"
            >
              My orders
            </Link>
            <LogoutButton className="min-h-10 rounded-full px-3 text-[#756a60]" />
          </div>
        </div>
        <AccountSettingsForm user={user} />
      </section>
    </main>
  );
}
