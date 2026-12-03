"use client";

import Link from "next/link";
import { LayoutDashboard, UserRound } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import type { AuthUser } from "@/lib/auth/auth-user";

interface AccountButtonProps {
  user: AuthUser | null;
}

export function AccountButton({ user }: AccountButtonProps) {
  if (!user) {
    return (
      <Link
        href="/login"
        aria-label="Sign in"
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#211b17] transition-colors hover:bg-[#eee6da] hover:text-[#e85d22]"
      >
        <UserRound className="size-[17px]" strokeWidth={1.6} />
      </Link>
    );
  }

  const initials = `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();
  const isAdmin = user.role === "admin" || user.role === "super_admin";

  return (
    <details className="group relative">
      <summary
        aria-label="Account menu"
        className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-[#eee6da] text-xs font-semibold text-[#211b17] marker:hidden hover:text-[#e85d22]"
      >
        {initials}
      </summary>
      <div className="absolute right-0 top-11 z-50 w-56 rounded-xl border border-[#e6ddd1] bg-[#fffdf9] p-2 shadow-xl">
        <div className="border-b border-[#e6ddd1] px-3 py-2">
          <p className="truncate text-sm font-semibold text-[#211b17]">
            {user.firstName} {user.lastName}
          </p>
          <p className="truncate text-xs text-[#756a60]">{user.email}</p>
        </div>
        {isAdmin && (
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[#51483f] hover:bg-[#f5efe6]"
          >
            <LayoutDashboard className="size-4" />
            Admin dashboard
          </Link>
        )}
        <Link
          href="/account"
          className="block rounded-lg px-3 py-2.5 text-sm text-[#51483f] hover:bg-[#f5efe6]"
        >
          My account
        </Link>
        <Link
          href="/orders"
          className="block rounded-lg px-3 py-2.5 text-sm text-[#51483f] hover:bg-[#f5efe6]"
        >
          My orders
        </Link>
        <LogoutButton className="h-9 w-full justify-start px-3 text-sm text-[#51483f] hover:bg-[#f5efe6]" />
      </div>
    </details>
  );
}
