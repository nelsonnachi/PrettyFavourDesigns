"use client";

import { useState, type ReactNode } from "react";

import { AdminSidebar } from "@/components/admin/layout/AdminSidebar";
import { AdminHeader } from "@/components/admin/layout/AdminHeader";
import { AdminMobileNav } from "@/components/admin/layout/AdminMobileNav";
import type { AuthUser } from "@/lib/auth/auth-user";

interface AdminLayoutClientProps {
  children: ReactNode;
  user: AuthUser;
}

export function AdminLayoutClient({
  children,
  user,
}: AdminLayoutClientProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AdminSidebar user={user} />

      <AdminMobileNav
        user={user}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="lg:pl-64">
        <AdminHeader
          user={user}
          onMenuClick={() => setMobileNavOpen(true)}
        />

        <main className="px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1600px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}