"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { Button } from "@/components/ui/button";

type LogoutButtonProps = {
  className?: string;
  label?: string;
};

export function LogoutButton({
  className,
  label = "Sign out",
}: LogoutButtonProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function logout() {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        const errorMessage =
          typeof body?.error === "string"
            ? body.error
            : "Unable to sign out. Please try again.";
        throw new Error(errorMessage);
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Unable to sign out. Please try again.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <span>
      <Button
        type="button"
        variant="ghost"
        disabled={isSubmitting}
        onClick={logout}
        className={className}
      >
        <LogOut aria-hidden="true" />
        {isSubmitting ? "Signing out…" : label}
      </Button>
      {error && <span role="alert" className="mt-1 block text-xs text-red-700">{error}</span>}
    </span>
  );
}
