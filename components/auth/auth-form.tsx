"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { apiClient } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type AuthMode = "login" | "register" | "forgot" | "reset";

type AuthFormProps = {
  mode: AuthMode;
  redirectTo?: string;
  resetToken?: string;
  initialMessage?: string;
};

type AuthResponse = {
  success: boolean;
  message?: string;
  data?: { role: string };
};

const fieldClass =
  "h-11 rounded-none border-[#e6ddd1] bg-[#fffdf9] text-sm focus-visible:border-[#e85d22] focus-visible:ring-[#e85d22]/20";

export function AuthForm({
  mode,
  redirectTo = "/",
  resetToken = "",
  initialMessage = "",
}: AuthFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const redirectQuery =
    redirectTo === "/" ? "" : `?next=${encodeURIComponent(redirectTo)}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload: Record<string, string> = {};
    for (const [key, value] of formData.entries()) {
      if (typeof value === "string" && value.trim()) {
        payload[key] = value;
      }
    }

    try {
      if (mode === "login" || mode === "register") {
        const response = await apiClient<AuthResponse>(
          `/api/auth/${mode}`,
          { method: "POST", body: JSON.stringify(payload) },
        );
        setMessage(response.message ?? "You are signed in.");
        router.replace(redirectTo);
        router.refresh();
        return;
      }

      const response = await apiClient<AuthResponse>(
        `/api/auth/${mode === "forgot" ? "forgot-password" : "reset-password"}`,
        {
          method: "POST",
          body: JSON.stringify(
            mode === "reset" ? { ...payload, token: resetToken } : payload,
          ),
        },
      );
      setMessage(
        response.message ??
          (mode === "forgot"
            ? "If an account exists, reset instructions have been sent."
            : "Your password has been reset."),
      );

      if (mode === "reset") {
        const params = new URLSearchParams({ passwordReset: "success" });
        if (redirectTo !== "/") {
          params.set("next", redirectTo);
        }
        router.replace(`/login?${params.toString()}`);
        router.refresh();
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const heading = {
    login: "Welcome back",
    register: "Create your account",
    forgot: "Reset your password",
    reset: "Choose a new password",
  }[mode];

  return (
    <div>
      <h2 className="font-serif text-2xl font-medium text-[#211b17]">
        {heading}
      </h2>
      <p className="mt-2 text-sm leading-6 text-[#756a60]">
        {mode === "login" && "Sign in to continue to your account."}
        {mode === "register" && "Join SHOPPFD to keep your orders and favourites together."}
        {mode === "forgot" && "Enter your email and we’ll send a secure reset link if an account exists."}
        {mode === "reset" && "Your new password must be at least 8 characters."}
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {mode === "register" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-medium text-[#51483f]">
              First name
              <Input className={fieldClass} name="firstName" autoComplete="given-name" required minLength={2} maxLength={50} />
            </label>
            <label className="space-y-1.5 text-xs font-medium text-[#51483f]">
              Last name
              <Input className={fieldClass} name="lastName" autoComplete="family-name" required minLength={2} maxLength={50} />
            </label>
          </div>
        )}

        {(mode === "login" || mode === "register") && (
          <label className="block space-y-1.5 text-xs font-medium text-[#51483f]">
            Email address
            <Input className={fieldClass} name="email" type="email" autoComplete="email" required maxLength={255} />
          </label>
        )}

        {mode === "register" && (
          <label className="block space-y-1.5 text-xs font-medium text-[#51483f]">
            Phone number <span className="font-normal text-[#9a8f85]">(optional)</span>
            <Input className={fieldClass} name="phone" type="tel" autoComplete="tel" />
          </label>
        )}

        {mode === "forgot" && (
          <label className="block space-y-1.5 text-xs font-medium text-[#51483f]">
            Email address
            <Input className={fieldClass} name="email" type="email" autoComplete="email" required maxLength={255} />
          </label>
        )}

        {(mode === "login" || mode === "register" || mode === "reset") && (
          <label className="block space-y-1.5 text-xs font-medium text-[#51483f]">
            {mode === "reset" ? "New password" : "Password"}
            <Input
              className={fieldClass}
              name={mode === "reset" ? "newPassword" : "password"}
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              minLength={mode === "login" ? 1 : 8}
              maxLength={128}
            />
          </label>
        )}

        {mode === "login" && (
          <div className="flex justify-end">
            <Link href={`/forgot-password${redirectQuery}`} className="text-xs font-medium text-[#e85d22] hover:underline">
              Forgot password?
            </Link>
          </div>
        )}

        {error && (
          <p role="alert" className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {message && (
          <p role="status" className="rounded border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            {message}
          </p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting || (mode === "reset" && !resetToken)}
          className="h-11 w-full rounded-none bg-[#e85d22] text-sm font-semibold text-white hover:bg-[#cf4e1b]"
        >
          {isSubmitting
            ? "Please wait…"
            : {
                login: "Sign in",
                register: "Create account",
                forgot: "Send reset link",
                reset: "Reset password",
              }[mode]}
        </Button>

        {mode === "reset" && !resetToken && (
          <p className="text-sm text-red-700">This reset link is missing its token. Request another link.</p>
        )}
      </form>

      <div className="mt-5 border-t border-[#e6ddd1] pt-4 text-center text-sm text-[#756a60]">
        {mode === "login" && (
          <>New to SHOPPFD? <Link href={`/register${redirectQuery}`} className="font-semibold text-[#e85d22] hover:underline">Create an account</Link></>
        )}
        {mode === "register" && (
          <>Already have an account? <Link href={`/login${redirectQuery}`} className="font-semibold text-[#e85d22] hover:underline">Sign in</Link></>
        )}
        {(mode === "forgot" || mode === "reset") && (
          <Link href={`/login${redirectQuery}`} className="font-semibold text-[#e85d22] hover:underline">Back to sign in</Link>
        )}
      </div>
    </div>
  );
}
