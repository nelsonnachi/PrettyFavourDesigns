import { redirect } from "next/navigation";

import { AdminLayoutClient } from "@/components/admin/layout/AdminLayoutClient";
import { requireAdmin } from "@/lib/APIs/auth";
import { ApiError } from "@/lib/APIs/api-errors";
import type { AuthUser } from "@/lib/auth/auth-user";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default async function AdminLayout({ children }: AdminLayoutProps) {
  let user: AuthUser;

  try {
    user = await requireAdmin();
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.statusCode === 401) redirect("/login?next=%2Fadmin");
      if (error.statusCode === 403) redirect("/");
    }

    throw error;
  }

  return <AdminLayoutClient user={user}>{children}</AdminLayoutClient>;
}